import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PalestranteService, Palestrante } from '../palestrante';

@Component({
  selector: 'app-palestrantes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './palestrantes.html',
  styleUrl: './palestrantes.css'
})
export class PalestrantesComponent implements OnInit {
  private palestranteService = inject(PalestranteService);
  palestrantes: Palestrante[] = [];

  ngOnInit() {
    this.palestranteService.buscarPalestrantes().subscribe({
      next: (dados) => {
        this.palestrantes = dados;
      },
      error: (err) => {
        console.error('Erro ao buscar palestrantes:', err);
      }
    });
  }
}