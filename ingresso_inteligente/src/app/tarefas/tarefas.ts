import { Component, OnInit, DestroyRef, inject, signal, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TarefaService, Tarefa } from '../tarefa';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-tarefas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './tarefas.html',
  styleUrl: './tarefas.css'
})
export class TarefasComponent implements OnInit {
  private fb = inject(FormBuilder);
  private tarefaService = inject(TarefaService);
  private destroyRef = inject(DestroyRef);

  tarefaForm!: FormGroup;
  tarefas!: Signal<readonly Tarefa[]>;

  constructor() {
    this.tarefaForm = this.fb.group({
      titulo: ['', [Validators.required]]
    });

    this.destroyRef.onDestroy(() => {
      console.log('Componente TarefasComponent foi destruído com sucesso!');
    });
  }

  ngOnInit() {
    this.tarefas = this.tarefaService.getTarefas();
  }

  onSubmit() {
    if (this.tarefaForm.valid) {
      const tituloNovaTarefa = this.tarefaForm.value.titulo;
      this.tarefaService.adicionarTarefa(tituloNovaTarefa);
      this.tarefaForm.reset();
    }
  }
}