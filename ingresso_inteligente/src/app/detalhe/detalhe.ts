import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-detalhe',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe, DatePipe],
  template: `
    <div style="border: 1px solid #ccc; padding: 20px; border-radius: 8px; max-width: 500px; background: white; font-family: sans-serif;">
      <h2>Detalhes do Ingresso</h2>
      <p><strong>ID do Ingresso buscado:</strong> {{ ingressoId() }}</p>
      
      <div style="background: #f3e5f5; border: 1px solid #ce93d8; padding: 15px; border-radius: 6px; margin: 15px 0;">
        <h3 style="color: purple; margin-top: 0;">Informações do Sistema</h3>
        <p><strong>Data do Evento:</strong> 28/03/2026</p>
        <p><strong>Status do Lote:</strong> Confirmado e Ativo</p>
      </div>

      <a routerLink="/home" style="color: purple; text-decoration: none; font-weight: bold;">← Voltar para o Dashboard</a>
    </div>
  `
})
export class DetalheComponent implements OnInit {
  private route = inject(ActivatedRoute);
  ingressoId = signal<string | null>(null);

  ngOnInit() {
    this.ingressoId.set(this.route.snapshot.paramMap.get('id'));
  }
}