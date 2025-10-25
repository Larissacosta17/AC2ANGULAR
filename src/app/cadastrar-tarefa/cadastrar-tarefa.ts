import { Component } from '@angular/core';
import { TarefaService } from '../tarefa-service';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cadastrar-tarefa',
  imports: [FormsModule, RouterLink],
  templateUrl: './cadastrar-tarefa.html',
  styleUrl: './cadastrar-tarefa.css',
})
export class CadastrarTarefa {

tarefas: string = '';


  constructor(private tarefaService: TarefaService) {
  }

  adicionar() {
    this.tarefaService.addTarefa(this.tarefas);
    this.tarefas = '';
  }
}

