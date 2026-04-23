import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard'
    },
    {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/dashboard').then(
        (m) => m.Dashboard
      ),
    },
    {
    path: 'workflows',
    loadComponent: () =>
      import('./features/workflows/workflows').then(
        (m) => m.Workflows
      ),
    },
];
