// ===== Cours 3 - Composants : @Input / @Output / EventEmitter =====
// ===== Cours 4 - Directives : [ngClass]                        =====
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe, NgClass } from '@angular/common';
import { Post } from '../../../core/models/post.model';
import { HighlightDirective } from '../../../shared/directives/highlight.directive';
import { TruncatePipe } from '../../../shared/pipes/truncate.pipe';
import { StatusPipe } from '../../../shared/pipes/status.pipe';

@Component({
  selector: 'app-post-item',
  standalone: true,
  imports: [RouterLink, DatePipe, NgClass, HighlightDirective, TruncatePipe, StatusPipe],
  template: `
    <!-- [ngClass] : applique des classes CSS conditionnellement -->
    <article
      class="post-card"
      [appHighlight]="'#eef2ff'"
      [ngClass]="{
        'post-card--draft':    !post.published,
        'post-card--published': post.published
      }"
    >
      <div class="post-meta">
        <span>✍️ {{ post.author }}</span>
        <span>{{ post.created_at | date : 'dd MMM yyyy' }}</span>

        <!-- StatusPipe : transforme 0/1 en "Brouillon"/"Publié" -->
        <span
          [ngClass]="post.published ? 'badge badge-published' : 'badge badge-draft'"
        >
          {{ post.published | status }}
        </span>
      </div>

      <h2 class="post-title">
        <a [routerLink]="['/posts', post.id]">{{ post.title }}</a>
      </h2>

      <!-- TruncatePipe : coupe le texte à 120 caractères -->
      <p class="post-excerpt">{{ post.excerpt | truncate : 120 }}</p>

      <div class="post-footer">
        <a [routerLink]="['/posts', post.id]" class="btn btn-outline btn-sm">Lire →</a>

        <!-- @if + @Output : les actions admin n'apparaissent que si showActions = true -->
        @if (showActions) {
          <!-- @Output() : l'enfant émet un événement que le parent intercepte -->
          <button class="btn btn-ghost btn-sm" (click)="editClicked.emit(post.id)">
            Modifier
          </button>
          <button class="btn btn-danger btn-sm" (click)="deleteClicked.emit(post.id)">
            Supprimer
          </button>
        }
      </div>
    </article>
  `,
  styles: [`
    .post-card--draft  { border-left: 3px solid #f59e0b; }
    .post-card--published { border-left: 3px solid #22c55e; }
  `],
})
export class PostItemComponent {
  // @Input() : le composant parent passe les données à l'enfant
  @Input({ required: true }) post!: Post;
  @Input() showActions = false;

  // @Output() : l'enfant remonte un événement au parent
  @Output() editClicked   = new EventEmitter<number>();
  @Output() deleteClicked = new EventEmitter<number>();
}
