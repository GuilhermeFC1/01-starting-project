import { Component, Input } from '@angular/core';
import { TaskComponent } from "./task/task.component";
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [TaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {
  @Input({ required: true }) userId!: string;
  @Input({ required: true }) name!: string;
  tasks = [
    {
      id: 't1',
      userId: 'u1',
      title: 'Mestre de Angular',
      summary: 'Aprenda a base ao avançado de angular & como aplica-las',
      dueDate: '2025-12-31',
    },
  {
    id: 't2',
    userId: 'u3',
    title: 'Construa seu primeiro protótipo',
    summary: 'Construa um primeiro protótipo de uma loja online',
    dueDate: '2025-10-31',
  },
  {
    id: 't3',
    userId: 'u3',
    title: 'Prepare um modelo de questões',
    summary:'Prepare e descreva um modelo de questão que vai ajudar com o manejamento dos projetos',
    dueDate: '2025-10-15',
  },
  ]

  get selectedUserTasks(){
    return this.tasks.filter((task) => task.userId === this.userId);
  }

}
