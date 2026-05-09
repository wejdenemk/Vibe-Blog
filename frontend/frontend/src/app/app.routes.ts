// ===== Cours 7 - Routing : lazy loading + canActivate + canDeactivate =====
import { Routes } from '@angular/router';
import { authGuard }    from './core/guards/auth.guard';
import { adminGuard }   from './core/guards/admin.guard';
import { unsavedGuard } from './core/guards/unsaved.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/blog/post-list/post-list.component').then(m => m.PostListComponent),
  },
  {
    path: 'posts/:id',
    loadComponent: () =>
      import('./features/blog/post-detail/post-detail.component').then(m => m.PostDetailComponent),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then(m => m.LoginComponent),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/register/register.component').then(m => m.RegisterComponent),
  },
  {
    path: 'admin',
    canActivate: [authGuard, adminGuard],  // bloque si non connecté ou non admin
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/admin/dashboard/dashboard.component').then(m => m.DashboardComponent),
      },
      {
        path: 'posts/new',
        canDeactivate: [unsavedGuard],     // alerte si on quitte sans sauvegarder
        loadComponent: () =>
          import('./features/admin/post-form/post-form.component').then(m => m.PostFormComponent),
      },
      {
        path: 'posts/:id/edit',
        canDeactivate: [unsavedGuard],     // alerte si on quitte sans sauvegarder
        loadComponent: () =>
          import('./features/admin/post-form/post-form.component').then(m => m.PostFormComponent),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
