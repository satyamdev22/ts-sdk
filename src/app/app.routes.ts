import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/posts',
    pathMatch: 'full'
  },
  {
    path: 'posts',
    loadComponent: () => import('./components/post-list/post-list.component').then(m => m.PostListComponent)
  },
  {
    path: 'posts/create',
    loadComponent: () => import('./components/post-form/post-form.component').then(m => m.PostFormComponent)
  },
  {
    path: 'posts/edit/:id',
    loadComponent: () => import('./components/post-form/post-form.component').then(m => m.PostFormComponent)
  }
];
