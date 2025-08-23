import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../../environments/environment';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrganizationService {

  readonly _httpClient = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  loadCargo(): Observable<any> {
    return this._httpClient.get<ApiResponse>(`${this.baseUrl}/api/cargos`);
  }

  loadDepartamento(): Observable<any> {
    return this._httpClient.get<ApiResponse>(`${this.baseUrl}/api/departamentos`);
  }

}
