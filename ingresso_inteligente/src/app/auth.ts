import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3001/api/auth/login';

  #token = signal<string | null>(typeof window !== 'undefined' ? localStorage.getItem('token') : null);

  estaAutenticado = computed(() => !!this.#token());

  login(email: string, senha: string): Observable<{ token: string }> {
    return this.http.post<{ token: string }>(this.apiUrl, { email, senha }).pipe(
      tap(resposta => {
        if (resposta && resposta.token) {
          localStorage.setItem('token', resposta.token);
          this.#token.set(resposta.token);
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    this.#token.set(null);
  }
}