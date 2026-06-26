import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, map, catchError, of } from 'rxjs';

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

  buscarPalestrantes(): Observable<Palestrante[]> {
    return this.http.get<Palestrante[]>(this.apiUrl).pipe(
      tap((dados) => {
        console.log(`Auditoria: Quantidade de palestrantes recebidos da API: ${dados.length}`);
      }),
      map((dados) => {
        return dados.filter(p => p.empresa && p.empresa.trim().toLowerCase() === 'globo');
      }),
      catchError((erro) => {
        console.error('Rota de Escape: A API falhou ou está offline! Detalhes:', erro.message);
        return of([]);
      })
    );
  }
}