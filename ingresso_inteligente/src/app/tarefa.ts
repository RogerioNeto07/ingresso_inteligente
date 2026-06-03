import { Injectable, signal } from '@angular/core';

export interface Tarefa {
  id: number;
  titulo: string;
  concluida: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TarefaService {
  private listaTarefas = signal<Tarefa[]>([
    { id: 1, titulo: 'Confirmar buffet da Angular Conf', concluida: false },
    { id: 2, titulo: 'Imprimir crachás dos palestrantes', concluida: true }
  ]);

  getTarefas() {
    return this.listaTarefas.asReadonly();
  }

  adicionarTarefa(titulo: string) {
    const novaTarefa: Tarefa = {
      id: Date.now(),
      titulo: titulo,
      concluida: false
    };
    this.listaTarefas.update(tarefas => [...tarefas, novaTarefa]);
  }
}