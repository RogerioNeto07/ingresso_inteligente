import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, tap, catchError, of } from 'rxjs';

export interface Palestrante {
  id: number;
  nome: string;
  cargo: string;
  empresa: string;
  foto: string;
  bio: string;
  temaPalestra: string;
  trilha: string;
  nivel: string;
  dia: number;
  horario: string;
}

@Injectable({
  providedIn: 'root'
})
export class PalestranteService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3001/api/palestrantes';

  buscarPalestrantes(termo: string = ''): Observable<Palestrante[]> {
    let params = new HttpParams();
    
    if (termo.trim()) {
      params = params.set('campo', 'nome').set('valor', termo.trim());
    }

    return this.http.get<Palestrante[]>(this.apiUrl, { params }).pipe(
      tap((dados) => {
        console.log(`Recebidos: ${dados.length}`);
      }),
      catchError((erro) => {
        console.error('Rota de Escape: Erro na busca. Detalhes:', erro.message);
        return of([]);
      })
    );
  }
}