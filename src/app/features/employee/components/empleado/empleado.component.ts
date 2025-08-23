import {Component, computed, inject, OnInit, signal} from '@angular/core';
import {CommonModule} from '@angular/common';
import {EmployeeService} from '../../services/employee.service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-empleado',
  imports: [CommonModule],
  templateUrl: './empleado.component.html',
  styleUrl: './empleado.component.scss'
})
export class EmpleadoComponent implements OnInit {
  Math = Math;

  readonly service = inject(EmployeeService);
  readonly router = inject(Router);

  // Estado simplificado
  empleados = signal<Empleado[]>([]);
  loading = signal(false);
  paginacion = signal({
    actual: 0,
    tamanio: 10,
    totalElementos: 0,
    totalPaginas: 0
  });

  // Computed para páginas visibles
  paginasVisibles = computed(() => {
    const {actual, totalPaginas} = this.paginacion();
    const maxPaginas = 5;
    const inicio = Math.max(0, actual - Math.floor(maxPaginas / 2));
    const fin = Math.min(totalPaginas - 1, inicio + maxPaginas - 1);

    return Array.from({length: fin - inicio + 1}, (_, i) => inicio + i);
  });

  ngOnInit() {
    this.cargarEmpleados();
  }

  cargarEmpleados() {
    this.loading.set(true);
    const {actual, tamanio} = this.paginacion();

    this.service.loadEmployee(actual, tamanio).subscribe({
      next: ({data}) => {
        this.empleados.set(data.contenido);
        this.paginacion.set({
          actual: data.paginaActual,
          tamanio: data.tamanio,
          totalElementos: data.totalElementos,
          totalPaginas: data.totalPaginas
        });
      },
      error: (error) => console.error('Error al cargar empleados:', error),
      complete: () => this.loading.set(false)
    });
  }

  cambiarPagina(nuevaPagina: number) {
    const {totalPaginas} = this.paginacion();

    if (nuevaPagina >= 0 && nuevaPagina < totalPaginas && !this.loading()) {
      this.paginacion.update(p => ({...p, actual: nuevaPagina}));
      this.cargarEmpleados();
    }
  }

  // TrackBy functions
  trackByEmpleadoId = (_: number, empleado: Empleado) => empleado.empleadoId;
  trackByPagina = (_: number, pagina: number) => pagina;

  nuevoEmpleado(): void {
    this.router.navigate(['/empleado/nuevo']);
  }
}
