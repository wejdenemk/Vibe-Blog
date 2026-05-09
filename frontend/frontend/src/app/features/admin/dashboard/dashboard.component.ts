// ===== Cours 6 - Signals : computed()  |  Cours 3 - Composants =====
import { Component, OnInit, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { PostService } from '../../../core/services/post.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, DatePipe],
  template: `
    <div class="admin-header">
      <h1>Tableau de bord</h1>
      <a routerLink="/admin/posts/new" class="btn btn-primary">+ Nouvel article</a>
    </div>

    <!-- Statistiques via computed signals -->
    <div class="stats-row">
      <div class="stat-card">
        <p class="stat-label">Total</p>
        <p class="stat-value">{{ total() }}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Publiés</p>
        <p class="stat-value">{{ published() }}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Brouillons</p>
        <p class="stat-value">{{ drafts() }}</p>
      </div>
    </div>

    <p class="section-title">Gestion des articles</p>

    @if (posts.loading()) {
      <div class="loading">Chargement…</div>
    } @else {
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Titre</th>
              <th>Auteur</th>
              <th>Statut</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (post of posts.posts(); track post.id) {
              <tr>
                <td>{{ post.title }}</td>
                <td>{{ post.author }}</td>
                <td>
                  <span [class]="post.published ? 'badge badge-published' : 'badge badge-draft'">
                    {{ post.published ? 'Publié' : 'Brouillon' }}
                  </span>
                </td>
                <td>{{ post.created_at | date : 'dd/MM/yyyy' }}</td>
                <td>
                  <div class="table-actions">
                    <a [routerLink]="['/posts', post.id]" class="btn btn-ghost btn-sm">Voir</a>
                    <a [routerLink]="['/admin/posts', post.id, 'edit']" class="btn btn-outline btn-sm">
                      Modifier
                    </a>
                    <button class="btn btn-danger btn-sm" (click)="remove(post.id)">
                      Supprimer
                    </button>
                  </div>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    }
  `,
})
export class DashboardComponent implements OnInit {
  posts = inject(PostService);

  // computed() : recalcul automatique quand posts.posts() change
  total = computed(() => this.posts.posts().length);
  published = computed(() => this.posts.posts().filter(p => p.published).length);
  drafts = computed(() => this.posts.posts().filter(p => !p.published).length);

  ngOnInit() {
    this.posts.getAll().subscribe();
  }

  remove(id: number) {
    if (!confirm('Supprimer cet article définitivement ?')) return;
    this.posts.delete(id).subscribe();
  }
}
