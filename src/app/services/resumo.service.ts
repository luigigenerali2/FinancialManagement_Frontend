import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ResumoFinanceiro } from '../models/resumo-financeiro.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ResumoService {
  private apiUrl = `${environment.apiUrl}/resumo`;

  constructor(private http: HttpClient) {}

  obterResumo(mes?: string): Observable<ResumoFinanceiro> {
    let params = new HttpParams();
    if (mes) params = params.set('mes', mes);
    
    return this.http.get<ResumoFinanceiro>(this.apiUrl, { params });
  }
}
