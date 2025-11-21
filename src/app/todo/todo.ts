import { Component } from '@angular/core';
import { TodoDataService } from '../service/data/todo-data-service';
import { Todo as TodoModel } from '../list-todos/list-todos';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from "@angular/forms";
import { DatePipe } from '@angular/common';
import { CommonModule } from '@angular/common';
import { USERNAME } from '../app.constants';


@Component({
  selector: 'app-todo',
  imports: [FormsModule, DatePipe, CommonModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo {

  id: number = 0;
  todo: TodoModel | undefined;

  constructor(
    private todoService : TodoDataService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit() {
    this.id = this.route.snapshot.params['id'];
    this.todo = new TodoModel(this.id, '', false, new Date());

    if (this.id != -1) {
    this.todoService.retrieveTodo (USERNAME, this.id).subscribe(
      data => {
        this.todo = data;
        // this.router.navigate(['todos', this.id]);
      }
    )
    }
  }


  saveTodo() {
    if (this.id == -1) {
      this.todoService.createTodo(USERNAME, this.todo!).subscribe(
        data => {
          console.log(data);
          this.router.navigate(['todos']);
        }
      )
    }else {
    this.todoService.updateTodo(USERNAME, this.id, this.todo!).subscribe(
      data => {
        console.log(data);
        this.router.navigate(['todos']);
      }
    )
    }
  }
}
