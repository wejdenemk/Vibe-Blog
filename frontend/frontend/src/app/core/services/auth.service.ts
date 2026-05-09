// ===== Cours 5 - Services & DI  |  Cours 6 - Signals : signal, computed, effect =====
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { AuthResponse, LoginRequest, RegisterRequest, User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  private readonly API = 'http://localhost:3000/api/auth';

  // ── Signals ──────────────────────────────────────────────────────────────
  private _user  = signal<User | null>(this.loadUser());
  private _token = signal<string | null>(localStorage.getItem('token'));

  // Signals publics en lecture seule
  currentUser     = this._user.asReadonly();
  isAuthenticated = computed(() => this._user() !== null);
  isAdmin         = computed(() => this._user()?.role === 'admin');

  constructor() {
    // effect() : s'exécute automatiquement à chaque changement de _user()
    // Ici on synchronise l'utilisateur dans le localStorage
    effect(() => {
      const user = this._user();
      if (user) {
        localStorage.setItem('user', JSON.stringify(user));
      } else {
        localStorage.removeItem('user');
      }
    });
  }

  // ── Méthodes ─────────────────────────────────────────────────────────────
  login(credentials: LoginRequest) {
    return this.http.post<AuthResponse>(`${this.API}/login`, credentials).pipe(
      tap(res => this.saveSession(res))
    );
  }

  register(data: RegisterRequest) {
    return this.http.post<AuthResponse>(`${this.API}/register`, data).pipe(
      tap(res => this.saveSession(res))
    );
  }

  logout() {
    localStorage.removeItem('token');
    this._user.set(null);   // effect() va supprimer 'user' du localStorage automatiquement
    this._token.set(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return this._token();
  }

  private saveSession({ user, token }: AuthResponse) {
    localStorage.setItem('token', token);
    this._user.set(user);   // effect() va sauvegarder 'user' dans le localStorage
    this._token.set(token);
  }

  private loadUser(): User | null {
    const stored = localStorage.getItem('user');
    return stored ? (JSON.parse(stored) as User) : null;
  }
}
