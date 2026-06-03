import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard';
import { DetalheComponent } from './detalhe/detalhe';
import { NaoEncontradoComponent } from './nao-encontrado/nao-encontrado';
import { TarefasComponent } from './tarefas/tarefas';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: DashboardComponent },
  { path: 'ingresso/:id', component: DetalheComponent },
  { path: 'tarefas', component: TarefasComponent },
  { path: '**', component: NaoEncontradoComponent }
];