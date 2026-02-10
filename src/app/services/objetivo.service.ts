import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Objetivo, ProjecaoObjetivo } from '../models/objetivo.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ObjetivoService {
  private apiUrl = `${environment.apiUrl}/objetivos`;

  constructor(private http: HttpClient) {}

  criar(objetivo: Objetivo): Observable<Objetivo> {
    return this.http.post<Objetivo>(this.apiUrl, objetivo);
  }

  atualizar(id: number, objetivo: Objetivo): Observable<Objetivo> {
    return this.http.put<Objetivo>(`${this.apiUrl}/${id}`, objetivo);
  }

  adicionarValor(id: number, valor: number): Observable<Objetivo> {
    return this.http.patch<Objetivo>(
      `${this.apiUrl}/${id}/adicionar-valor`,
      { valor }
    );
  }

  buscarPorId(id: number): Observable<Objetivo> {
    return this.http.get<Objetivo>(`${this.apiUrl}/${id}`);
  }

  listarTodos(apenasAtivos: boolean = false): Observable<Objetivo[]> {
    let params = new HttpParams().set('apenasAtivos', apenasAtivos.toString());
    return this.http.get<Objetivo[]>(this.apiUrl, { params });
  }

  calcularProjecao(id: number): Observable<ProjecaoObjetivo> {
    return this.http.get<ProjecaoObjetivo>(`${this.apiUrl}/${id}/projecao`);
  }

  deletar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
