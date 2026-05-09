// ===== Cours 8 - Forms : Reactive Forms  |  Cours 6 - Signals =====
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-card">
        <h2>Connexion</h2>
        <p class="subtitle">Accédez à votre espace</p>

        <form [formGroup]="form" (ngSubmit)="submit()">
          <!-- Email -->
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

          <!-- Mot de passe -->
          <div class="form-group">
            <label for="password">Mot de passe</label>
            <input
              id="password"
              type="password"
              formControlName="password"
              class="form-control"
              [class.is-invalid]="invalid('password')"
              placeholder="••••••••"
            />
            @if (invalid('password')) {
              <span class="error-msg">Minimum 6 caractères</span>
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
            {{ loading() ? 'Connexion…' : 'Se connecter' }}
          </button>
        </form>

        <p class="auth-footer">
          Pas encore de compte ? <a routerLink="/register">S'inscrire</a>
        </p>
      </div>
    </div>
  `,
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  loading = signal(false);
  error = signal('');

  form = this.fb.group({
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

    this.auth.login(this.form.getRawValue() as any).subscribe({
      next: () => this.router.navigate(['/']),
      error: err => {
        this.error.set(err.error?.message ?? 'Identifiants incorrects');
        this.loading.set(false);
      },
    });
  }
}
