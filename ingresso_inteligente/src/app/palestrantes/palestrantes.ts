import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
import { PalestranteService } from '../palestrantes/palestrante-service';

@Component({
  selector: 'app-palestrantes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './palestrantes.html',
  styleUrl: './palestrantes.css'
})
export class PalestrantesComponent {
  private palestranteService = inject(PalestranteService);

  termoBusca = signal<string>('');

  palestrantes = toSignal(
    toObservable(this.termoBusca).pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap((termo) => this.palestranteService.buscarPalestrantes(termo))
    ),
    { initialValue: [] }
  );

  onDigitacao(event: Event) {
    const input = event.target as HTMLInputElement;
    this.termoBusca.set(input.value);
  }
}