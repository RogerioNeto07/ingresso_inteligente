import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard';
import { DetalheComponent } from './detalhe/detalhe';
import { NaoEncontradoComponent } from './nao-encontrado/nao-encontrado';
import { TarefasComponent } from './tarefas/tarefas';
import { PalestrantesComponent } from './palestrantes/palestrantes';
import { LoginComponent } from './login/login';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: DashboardComponent },
  { path: 'ingresso/:id', component: DetalheComponent },
  { path: 'palestrantes', component: PalestrantesComponent },
  { path: 'login', component: LoginComponent },
  
  { path: 'tarefas', component: TarefasComponent, canActivate: [authGuard] },
  
  { path: '**', component: NaoEncontradoComponent },
];