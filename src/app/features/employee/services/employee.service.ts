import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from '../../../../environments/environment';

@Injectable({providedIn: 'root'})
export class EmployeeService {

  readonly _httpClient = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  loadEmployee(paginaActual: number, tamanio: number): Observable<ApiResponse> {
    return this._httpClient.get<ApiResponse>(`${this.baseUrl}/api/empleados?pagina=${paginaActual}&tamanio=${tamanio}`);
  }

  saveEmployee(empleado: any): Observable<any> {
    return this._httpClient.post<any>(`${this.baseUrl}/api/empleados`, empleado);
  }
}
