import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  email = '';
  senha = '';
  mensagemErro = signal<string | null>(null);

  onSubmit() {
    this.mensagemErro.set(null);
    
    this.authService.login(this.email, this.senha).subscribe({
      next: () => {
        this.router.navigate(['/tarefas']);
      },
      error: (err) => {
        this.mensagemErro.set('Credenciais inválidas ou erro no servidor!');
        console.error(err);
      }
    });
  }
}