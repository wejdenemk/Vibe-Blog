// ===== Cours 3 - Composants  |  Cours 6 - Signals : computed()            =====
// ===== Cours 8 - Forms : [(ngModel)] template-driven (barre de recherche) =====
// ===== Communication parent → enfant via @Input / enfant → parent via @Output =====
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PostService } from '../../../core/services/post.service';
import { AuthService } from '../../../core/services/auth.service';
import { PostItemComponent } from '../post-item/post-item.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [RouterLink, FormsModule, PostItemComponent],
  template: `
    <div class="page-header">
      <h1>Articles</h1>
      @if (auth.isAdmin()) {
        <a routerLink="/admin/posts/new" class="btn btn-primary">+ Nouvel article</a>
      }
    </div>

    <!-- Template-driven form : [(ngModel)] lie directement la variable searchTerm -->
    <!-- FormsModule est requis pour utiliser ngModel -->
    <div class="search-bar">
      <input
        type="text"
        class="form-control"
        placeholder="🔍 Rechercher un article…"
        [(ngModel)]="searchTerm"
        (ngModelChange)="onSearch($event)"
      />
    </div>

    @if (posts.loading()) {
      <div class="loading">Chargement des articles…</div>
    } @else if (filteredPosts().length === 0) {
      <div class="empty-state">
        <p>Aucun article trouvé.</p>
      </div>
    } @else {
      <div class="posts-grid">
        <!--
          app-post-item : composant enfant
          [post]          → @Input()  : on lui passe les données
          [showActions]   → @Input()  : on contrôle l'affichage des boutons admin
          (editClicked)   → @Output() : l'enfant remonte l'id à modifier
          (deleteClicked) → @Output() : l'enfant remonte l'id à supprimer
        -->
        @for (post of filteredPosts(); track post.id) {
          <app-post-item
            [post]="post"
            [showActions]="auth.isAdmin()"
            (editClicked)="goToEdit($event)"
            (deleteClicked)="removePost($event)"
          />
        }
      </div>
    }
  `,
  styles: [`
    .search-bar { margin-bottom: 1.5rem; max-width: 420px; }
  `],
})
export class PostListComponent implements OnInit {
  posts  = inject(PostService);
  auth   = inject(AuthService);
  private router = inject(Router);

  // [(ngModel)] est lié à cette propriété (template-driven)
  searchTerm = '';

  // Signal interne mis à jour depuis ngModelChange
  private _search = signal('');

  // computed() : recalcul automatique quand posts.posts() ou _search() change
  filteredPosts = computed(() => {
    const term = this._search().toLowerCase().trim();
    if (!term) return this.posts.posts();
    return this.posts.posts().filter(
      p =>
        p.title.toLowerCase().includes(term) ||
        p.excerpt.toLowerCase().includes(term)
    );
  });

  ngOnInit() {
    this.posts.getAll().subscribe();
  }

  // Mise à jour du signal depuis l'événement ngModelChange
  onSearch(value: string) {
    this._search.set(value);
  }

  // Handlers des @Output() de PostItemComponent
  goToEdit(id: number) {
    this.router.navigate(['/admin/posts', id, 'edit']);
  }

  removePost(id: number) {
    if (!confirm('Supprimer cet article définitivement ?')) return;
    this.posts.delete(id).subscribe();
  }
}
