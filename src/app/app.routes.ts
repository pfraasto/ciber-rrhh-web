import {Routes} from '@angular/router';
import {MainLayoutComponent} from './layout/components/main-layout/main-layout';
import {DashboardComponent} from './features/dashboard/dashboard';
import {AuthGuard} from './core/auth/guards/auth.guard';
import {EmpleadoComponent} from './features/employee/components/empleado/empleado.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      {path: '', pathMatch: 'full', redirectTo: 'dashboard'},
      {path: 'dashboard', component: DashboardComponent},
      {path: 'empleado', component: EmpleadoComponent},
    ]
  },
  {
    path: 'auth',
    loadChildren: () => import('./features/authentication/authentication.routes').then(m => m.AUTH_ROUTES)
  },
  {path: '**', redirectTo: ''}
];
