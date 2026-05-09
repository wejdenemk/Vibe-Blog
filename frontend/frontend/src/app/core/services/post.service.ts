// ===== Cours 5 - Services & DI  |  Cours 6 - Signals  |  Cours 9 - HTTP Client =====
import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Post, PostFormData } from '../models/post.model';

@Injectable({ providedIn: 'root' })
export class PostService {
  private http = inject(HttpClient);

  private readonly API = 'http://localhost:3000/api/posts';

  // Signals d'état global partagé entre composants
  posts = signal<Post[]>([]);
  loading = signal(false);

  getAll() {
    this.loading.set(true);
    return this.http.get<Post[]>(this.API).pipe(
      tap({
        next: posts => { this.posts.set(posts); this.loading.set(false); },
        error: () => this.loading.set(false)
      })
    );
  }

  getById(id: number) {
    return this.http.get<Post>(`${this.API}/${id}`);
  }

  create(data: PostFormData) {
    return this.http.post<Post>(this.API, data).pipe(
      tap(post => this.posts.update(list => [post, ...list]))
    );
  }

  update(id: number, data: Partial<PostFormData>) {
    return this.http.put<Post>(`${this.API}/${id}`, data).pipe(
      tap(updated => this.posts.update(list => list.map(p => (p.id === id ? updated : p))))
    );
  }

  delete(id: number) {
    return this.http.delete(`${this.API}/${id}`).pipe(
      tap(() => this.posts.update(list => list.filter(p => p.id !== id)))
    );
  }
}
