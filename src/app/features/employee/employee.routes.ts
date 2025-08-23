import {Routes} from '@angular/router';
import {EmpleadoComponent} from './components/empleado/empleado.component';
import {RegistrarComponent} from './components/registrar/registrar.component';

export const EmployeeRoutes: Routes = [
  {
    path: '',
    component: EmpleadoComponent,
  },
  {
    path: 'nuevo',
    component: RegistrarComponent
  }
];

