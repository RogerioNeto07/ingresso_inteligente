import { Component, OnInit, inject, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PalestranteService, Palestrante } from './palestrante-service';

@Component({
  selector: 'app-palestrantes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './palestrantes.html',
  styleUrl: './palestrantes.css'
})
export class PalestrantesComponent implements OnInit {
  private palestranteService = inject(PalestranteService);
  private destroyRef = inject(DestroyRef);
  palestrantes: Palestrante[] = [];

  ngOnInit() {
    this.palestranteService.buscarPalestrantes()
      .pipe(
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe({
        next: (dados) => {
          this.palestrantes = dados;
        },
        error: (err) => {
          console.error('Este erro não deve aparecer porque o catchError já tratou!', err);
        }
      });
  }
}