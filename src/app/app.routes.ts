import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/feed/feed').then((m) => m.FeedComponent),
  },
  {
    path: 'categories',
    loadComponent: () => import('./pages/categories/categories').then((m) => m.CategoriesComponent),
  },
  {
    path: 'categories/:slug',
    loadComponent: () => import('./pages/category-feed/category-feed').then((m) => m.CategoryFeedComponent),
  },
  {
    path: 'leaderboard',
    loadComponent: () => import('./pages/leaderboard/leaderboard').then((m) => m.LeaderboardComponent),
  },
  {
    path: 'rateables/:id',
    loadComponent: () => import('./pages/detail/detail').then((m) => m.DetailComponent),
  },
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/login/login').then((m) => m.LoginComponent),
  },
  {
    path: 'register',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/register/register').then((m) => m.RegisterComponent),
  },
  {
    path: 'me',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/me/me').then((m) => m.MeComponent),
  },
  {
    path: 'settings',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/settings/settings').then((m) => m.SettingsComponent),
  },
  {
    path: 'my-posts',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/my-posts/my-posts').then((m) => m.MyPostsComponent),
  },
  {
    path: 'create',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/create-rateable/create-rateable').then((m) => m.CreateRateableComponent),
  },
  {
    path: 'edit/:id',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/create-rateable/create-rateable').then((m) => m.CreateRateableComponent),
  },
  { path: '**', redirectTo: '' },
];
