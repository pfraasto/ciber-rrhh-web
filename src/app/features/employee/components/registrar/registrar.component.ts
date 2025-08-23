import {Component, inject, signal} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {EmployeeService} from '../../services/employee.service';
import {OrganizationService} from '../../services/organization.service';

@Component({
  selector: 'app-registrar',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './registrar.component.html',
  styleUrl: './registrar.component.scss'
})
export class RegistrarComponent {
  readonly _empleadoService = inject(EmployeeService);
  readonly _organizacionService = inject(OrganizationService);

  empleadoForm: FormGroup;
  departamentos: any[] = [];
  cargos: any[] = [];
  mesajeError = signal("");

  constructor(
    readonly fb: FormBuilder,
    readonly router: Router
  ) {
    this.listarDepartamentos();
    this.listarCargos();
    this.empleadoForm = this.fb.group({
      nombres: ['', [Validators.required]],
      apellidos: ['', [Validators.required]],
      documento: ['', [Validators.required]],
      tipoDocumento: ['DNI'],
      fechaNacimiento: ['', [Validators.required]],
      genero: ['M'],
      estadoCivil: ['SOLTERO'],
      telefono: ['', [Validators.required]],
      emailPersonal: ['', [Validators.required, Validators.email]],
      emailCorporativo: ['', [Validators.required, Validators.email]],
      direccion: ['', [Validators.required]],
      fechaIngreso: ['', [Validators.required]],
      cargoId: [1],
      departamentoId: [1]
    });
  }

  listarDepartamentos(): void {
    this._organizacionService.loadDepartamento()
      .subscribe({
        next: ({data}) => this.departamentos = data,
        error: (error) => console.error('Error al cargar departamentos:', error),
        complete: () => console.log('Departamentos cargados')
      });
  }

  listarCargos(): void {
    this._organizacionService.loadCargo()
      .subscribe({
        next: ({data}) => this.cargos = data,
        error: (error) => console.error('Error al cargar cargos', error),
        complete: () => console.log('Cargos cargados')
      });
  }

  onSubmit() {
    if (this.empleadoForm.invalid) {
      return;
    }

    this._empleadoService.saveEmployee(this.empleadoForm.value)
      .subscribe({
        next: () => {
          this.router.navigate(['/empleado']);
        },
        error: (error) => {
          if (error.error.errorCode === 'error.empleado.documento.exist') {
            console.log(error.error)
            this.mesajeError.set(error.error.message);
          }
          console.error('Error al registrar empleado', error);
        },
        complete: () => console.log('Empleado registrado')
      });
  }

  onCancel(): void {
    this.router.navigate(['/empleado']);
  }
}
