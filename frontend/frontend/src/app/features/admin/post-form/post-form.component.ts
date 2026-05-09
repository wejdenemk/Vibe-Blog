// ===== Cours 8 - Forms : Reactive Forms + FormArray          =====
// ===== Cours 7 - Routing : canDeactivate (HasUnsavedChanges) =====
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PostService } from '../../../core/services/post.service';
import { HasUnsavedChanges } from '../../../core/guards/unsaved.guard';

@Component({
  selector: 'app-post-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="admin-header">
      <h1>{{ isEdit() ? "Modifier l'article" : 'Nouvel article' }}</h1>
      <a routerLink="/admin" class="btn btn-outline">← Retour</a>
    </div>

    <div class="form-card">
      <form [formGroup]="form" (ngSubmit)="submit()">

        <!-- Titre -->
        <div class="form-group">
          <label for="title">Titre *</label>
          <input
            id="title" type="text" formControlName="title"
            class="form-control" [class.is-invalid]="invalid('title')"
            placeholder="Titre de l'article"
          />
          @if (invalid('title')) {
            <span class="error-msg">Le titre est requis</span>
          }
        </div>

        <!-- Résumé -->
        <div class="form-group">
          <label for="excerpt">Résumé</label>
          <textarea id="excerpt" formControlName="excerpt" class="form-control" rows="2"
            placeholder="Courte description (facultatif)"></textarea>
        </div>

        <!-- Contenu -->
        <div class="form-group">
          <label for="content">Contenu *</label>
          <textarea
            id="content" formControlName="content"
            class="form-control" rows="12"
            [class.is-invalid]="invalid('content')"
            placeholder="Rédigez votre article ici…"
          ></textarea>
          @if (invalid('content')) {
            <span class="error-msg">Le contenu est requis</span>
          }
        </div>

        <!-- ===== FormArray : liste de tags dynamiques ===== -->
        <div class="form-group">
          <label>Tags</label>
          <div formArrayName="tags" class="tags-list">
            @for (ctrl of tags.controls; track $index) {
              <div class="tag-row">
                <!-- [formControlName]="$index" : lie ce champ à l'index dans le FormArray -->
                <input
                  [formControlName]="$index"
                  class="form-control"
                  placeholder="Tag (ex: Angular, TypeScript…)"
                />
                <button type="button" class="btn btn-danger btn-sm" (click)="removeTag($index)">
                  ×
                </button>
              </div>
            }
          </div>
          <button type="button" class="btn btn-ghost btn-sm" (click)="addTag()">
            + Ajouter un tag
          </button>
        </div>

        <!-- Publication -->
        <div class="form-group">
          <label class="form-check">
            <input type="checkbox" formControlName="published" />
            Publier immédiatement
          </label>
        </div>

        @if (error()) {
          <div class="alert alert-error">{{ error() }}</div>
        }
        @if (success()) {
          <div class="alert alert-success">{{ success() }}</div>
        }

        <div class="form-actions">
          <button type="submit" class="btn btn-primary" [disabled]="form.invalid || loading()">
            {{ loading() ? 'Enregistrement…' : (isEdit() ? 'Mettre à jour' : 'Créer') }}
          </button>
          <a routerLink="/admin" class="btn btn-ghost">Annuler</a>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .tags-list { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 0.5rem; }
    .tag-row   { display: flex; gap: 0.5rem; align-items: center; }
    .tag-row .form-control { flex: 1; }
  `],
})
export class PostFormComponent implements OnInit, HasUnsavedChanges {
  private fb          = inject(FormBuilder);
  private postService = inject(PostService);
  private route       = inject(ActivatedRoute);
  private router      = inject(Router);

  isEdit   = signal(false);
  loading  = signal(false);
  error    = signal('');
  success  = signal('');
  submitted = signal(false);
  private postId: number | null = null;

  form = this.fb.group({
    title:     ['', Validators.required],
    excerpt:   [''],
    content:   ['', Validators.required],
    published: [false],
    tags:      this.fb.array([]),  // FormArray : contrôles dynamiques
  });

  // Getter pour accéder facilement au FormArray
  get tags(): FormArray {
    return this.form.get('tags') as FormArray;
  }

  // Requis par HasUnsavedChanges → utilisé par unsavedGuard
  hasUnsavedChanges(): boolean {
    return this.form.dirty && !this.submitted();
  }

  invalid(field: string) {
    const ctrl = this.form.get(field);
    return ctrl?.invalid && ctrl.touched;
  }

  // Ajouter un contrôle vide au FormArray
  addTag() {
    this.tags.push(this.fb.control(''));
  }

  // Supprimer un contrôle par son index
  removeTag(index: number) {
    this.tags.removeAt(index);
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;

    this.isEdit.set(true);
    this.postId = Number(id);

    this.postService.getById(this.postId).subscribe({
      next: post =>
        this.form.patchValue({
          title:     post.title,
          excerpt:   post.excerpt,
          content:   post.content,
          published: !!post.published,
        }),
      error: () => this.router.navigate(['/admin']),
    });
  }

  submit() {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.error.set('');

    // On envoie seulement les champs que le backend connaît
    const { tags, ...rest } = this.form.getRawValue();
    const data = rest as any;

    const action = this.isEdit() && this.postId
      ? this.postService.update(this.postId, data)
      : this.postService.create(data);

    action.subscribe({
      next: () => {
        this.submitted.set(true); // désactive le guard canDeactivate
        this.success.set('Article enregistré !');
        setTimeout(() => this.router.navigate(['/admin']), 800);
      },
      error: err => {
        this.error.set(err.error?.message ?? "Erreur lors de l'enregistrement");
        this.loading.set(false);
      },
    });
  }
}
