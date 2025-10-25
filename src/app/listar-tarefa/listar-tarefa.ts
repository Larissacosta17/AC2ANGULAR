import { Component } from '@angular/core';
import { TarefaService } from '../tarefa-service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-listar-tarefa',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './listar-tarefa.html',
  styleUrl: './listar-tarefa.css',
})
export class ListarTarefa {

  ativo = true;

  tarefas: string[];

constructor (private tarefaService: TarefaService ){
  this.tarefas = this.tarefaService.listar();
}


//metodo de remover
 removerTarefa(index: number) {
    this.tarefas.splice(index, 1);
  }


//alerta


enviar() {alert(`Não há nenhuma tarefa no momento`);}

}

