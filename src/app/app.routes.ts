import { Routes } from '@angular/router';
import { ListarTarefa } from './listar-tarefa/listar-tarefa';
import { CadastrarTarefa } from './cadastrar-tarefa/cadastrar-tarefa';

export const routes: Routes = [
 {path: 'listar', component: ListarTarefa},
 {path: 'cadastrar', component: CadastrarTarefa},
];
