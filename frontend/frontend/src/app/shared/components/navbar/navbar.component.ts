// ===== Cours 3 - Composants  |  Cours 7 - Routing : RouterLink =====
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <a routerLink="/" class="brand-name">📝 BlogApp</a>

      <div class="navbar-menu">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">
          Articles
        </a>

        @if (auth.isAuthenticated()) {
          @if (auth.isAdmin()) {
            <a routerLink="/admin" routerLinkActive="active">
              Admin
            </a>
          }
          <span class="user-badge">
            {{ auth.isAdmin() ? '👑' : '👤' }} {{ auth.currentUser()?.username }}
          </span>
          <button class="btn btn-ghost btn-sm" (click)="auth.logout()">Déconnexion</button>
        } @else {
          <a routerLink="/login" routerLinkActive="active">Connexion</a>
          <a routerLink="/register" routerLinkActive="active">Inscription</a>
        }
      </div>
    </nav>
  `,
})
export class NavbarComponent {
  auth = inject(AuthService);
}
