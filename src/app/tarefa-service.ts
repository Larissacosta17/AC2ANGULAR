import { Injectable } from '@angular/core';

export interface tarefa{
  nome: String;
  tempo: Number;
  tipo: String;
  concluida: boolean;

}

@Injectable({
  providedIn: 'root'
})
export class TarefaService {


  private tarefas: string[] = [];


  //metodo adicionar

  addTarefa(tarefa: string) {
      this.tarefas.push(tarefa);
    }
  
  //metodo de listar

  listar(): string[] {
    return this.tarefas;
  }



}
