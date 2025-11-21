import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { TodoDataService } from '../service/data/todo-data-service';
import { Router } from '@angular/router';


export class Todo {
  constructor(
    public id: number,
    public description: string,
    public done ?: boolean,
    public targetDate ?: Date
  ) {}
}

@Component({
  selector: 'app-list-todos',
  imports: [DatePipe],
  templateUrl: './list-todos.html',
  styleUrl: './list-todos.css',
})
export class ListTodos {
  todos: Todo[] = [];
  message: string = '';
  // todos = [
  //   new Todo(1, 'Learn Angular', false, new Date()),
  //   new Todo(2, 'Learn TypeScript', false, new Date()),
  //   new Todo(3, 'Learn JavaScript', false, new Date())
  // ]
  constructor(
    private service: TodoDataService,
    private router: Router
  ) { }

  ngOnInit(){
    this.refreshTodos();
  }

  refreshTodos(){
    this.service.retrieveAllTodos('in28minutes').subscribe(
      response => {
        console.log(response);
        this.todos = response;
      }
    )
  }


  deleteTodo(id: number){
    console.log("delete todo")
    this.service.deleteTodo('in28minutes', id).subscribe(
      response => {
        console.log(response);
        this.message = `Delete of todo ${id} Successful!`
        this.refreshTodos();
      }
    )
  }

  updateTodo(id: number){
    this.router.navigate(['todos', id]);
  }

  addTodo(){
    this.router.navigate(['todos', -1]);
  }
}
