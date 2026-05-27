import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-nao-encontrado',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div style="text-align: center; padding: 50px; font-family: sans-serif;">
      <h1 style="font-size: 72px; color: #e91e63; margin-bottom: 10px;">404</h1>
      <h2 style="color: #333;">Página Não Encontrada!</h2>
      <p style="color: #666; margin-bottom: 20px;">O endereço digitado não corresponde a nenhuma tela do nosso sistema.</p>
      <a routerLink="/home" style="background: purple; color: white; padding: 10px 20px; border-radius: 20px; text-decoration: none; font-weight: bold;">
        Voltar para o Início
      </a>
    </div>
  `
})
export class NaoEncontradoComponent {}