import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then(m => m.Home),
    title: 'LUMINA — Главная',
  },
  {
    path: 'models',
    loadComponent: () => import('./features/models/models-list/models-list').then(m => m.ModelsList),
    title: 'LUMINA — Модели',
  },
  {
    path: 'models/:slug',
    loadComponent: () => import('./features/models/model-detail/model-detail').then(m => m.ModelDetail),
    title: 'LUMINA — Профиль',
  },
  {
    path: 'specialists',
    loadComponent: () => import('./features/specialists/specialists').then(m => m.Specialists),
    title: 'LUMINA — Специалисты',
  },
  {
    path: 'join',
    loadComponent: () => import('./features/auth/register/register').then(m => m.Register),
    title: 'LUMINA — Регистрация',
  },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then(m => m.Login),
    title: 'LUMINA — Войти',
  },
  {
    path: 'admin',
    loadComponent: () => import('./features/admin/admin').then(m => m.Admin),
    title: 'LUMINA — Панель управления',
  },
  { path: '**', redirectTo: '' },
];
