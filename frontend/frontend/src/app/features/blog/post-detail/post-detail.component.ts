// ===== Cours 3 - Composants  |  Cours 6 - Signals  |  Cours 9 - HTTP Client =====
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { PostService } from '../../../core/services/post.service';
import { AuthService } from '../../../core/services/auth.service';
import { Post } from '../../../core/models/post.model';

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [RouterLink, DatePipe],
  template: `
    @if (loading()) {
      <div class="loading">Chargement…</div>
    } @else if (post()) {
      <article class="post-detail">
        <div class="post-detail-nav">
          <a routerLink="/" class="back-link">← Tous les articles</a>
          @if (auth.isAdmin()) {
            <a [routerLink]="['/admin/posts', post()!.id, 'edit']" class="btn btn-outline btn-sm">
              Modifier
            </a>
          }
        </div>

        <h1>{{ post()!.title }}</h1>

        <div class="post-meta">
          <span>✍️ {{ post()!.author }}</span>
          <span>{{ post()!.created_at | date : 'dd MMMM yyyy' }}</span>
          @if (!post()!.published) {
            <span class="badge badge-draft">Brouillon</span>
          }
        </div>

        <div class="post-content">{{ post()!.content }}</div>
      </article>
    } @else if (errorMsg()) {
      <div class="alert alert-error">{{ errorMsg() }}</div>
    }
  `,
})
export class PostDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private postService = inject(PostService);
  auth = inject(AuthService);

  post = signal<Post | null>(null);
  loading = signal(true);
  errorMsg = signal('');

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.postService.getById(id).subscribe({
      next: p => { this.post.set(p); this.loading.set(false); },
      error: err => {
        this.errorMsg.set(err.error?.message ?? 'Article introuvable');
        this.loading.set(false);
      },
    });
  }
}
