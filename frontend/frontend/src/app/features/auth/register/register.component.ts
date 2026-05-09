// ===== Cours 8 - Forms : Reactive Forms avec validations =====
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-card">
        <h2>Inscription</h2>
        <p class="subtitle">Créez votre compte gratuitement</p>

        <form [formGroup]="form" (ngSubmit)="submit()">
          <div class="form-group">
            <label for="username">Nom d'utilisateur</label>
            <input
              id="username"
              type="text"
              formControlName="username"
              class="form-control"
              [class.is-invalid]="invalid('username')"
              placeholder="MonPseudo"
            />
            @if (invalid('username')) {
              <span class="error-msg">Minimum 3 caractères</span>
            }
          </div>

          <div class="form-group">
            <label for="email">Email</label>
            <input
              id="email"
              type="email"
              formControlName="email"
              class="form-control"
              [class.is-invalid]="invalid('email')"
              placeholder="vous@exemple.com"
            />
            @if (invalid('email')) {
              <span class="error-msg">Adresse email invalide</span>
            }
          </div>

          <div class="form-group">
            <label for="password">Mot de passe</label>
            <input
              id="password"
              type="password"
              formControlName="password"
              class="form-control"
              [class.is-invalid]="invalid('password')"
              placeholder="Minimum 6 caractères"
            />
            @if (invalid('password')) {
              <span class="error-msg">Minimum 6 caractères requis</span>
            }
          </div>

          @if (error()) {
            <div class="alert alert-error">{{ error() }}</div>
          }

          <button
            type="submit"
            class="btn btn-primary btn-full"
            [disabled]="form.invalid || loading()"
          >
            {{ loading() ? 'Inscription…' : "S'inscrire" }}
          </button>
        </form>

        <p class="auth-footer">
          Déjà un compte ? <a routerLink="/login">Se connecter</a>
        </p>
      </div>
    </div>
  `,
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  loading = signal(false);
  error = signal('');

  form = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  invalid(field: string) {
    const ctrl = this.form.get(field);
    return ctrl?.invalid && ctrl.touched;
  }

  submit() {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.error.set('');

    this.auth.register(this.form.getRawValue() as any).subscribe({
      next: () => this.router.navigate(['/']),
      error: err => {
        this.error.set(err.error?.message ?? "Erreur lors de l'inscription");
        this.loading.set(false);
      },
    });
  }
}
