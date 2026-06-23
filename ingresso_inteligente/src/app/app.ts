import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  styleUrl: './app.css',
  template: `
    <nav style="background: #333; padding: 15px; display: flex; gap: 15px;">
      <a routerLink="/home" style="color: white; text-decoration: none; font-weight: bold;">Dashboard</a>
      <a routerLink="/tarefas" style="color: white; text-decoration: none; font-weight: bold;">Gerenciar Tarefas</a>
      <a routerLink="/palestrantes" style="color: white; text-decoration: none; font-weight: bold;">Palestrantes</a>
    </nav>

    <div style="padding: 20px;">
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent {}