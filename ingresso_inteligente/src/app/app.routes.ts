import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard';
import { DetalheComponent } from './detalhe/detalhe';
import { NaoEncontradoComponent } from './nao-encontrado/nao-encontrado';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: DashboardComponent },
  { path: 'ingresso/:id', component: DetalheComponent },
  { path: '**', component: NaoEncontradoComponent }
];