import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, switchMap } from 'rxjs';

@Component({
  selector: 'app-todo-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.html',
  styles: [],
})

export class TodoPage {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/todos';
  private refresh$ = new BehaviorSubject<void>(undefined);

  todoList$: Observable<any[]> = this.refresh$.pipe(
    switchMap(() => this.http.get<any[]>(this.apiUrl)),
  );

  newTaskTitle: string = '';

  addTask() {
    if (this.newTaskTitle.trim()) {
      this.http.post(this.apiUrl, { task: this.newTaskTitle, completed: false }).subscribe(() => {
        this.newTaskTitle = '';
        this.refresh$.next();
      });
    }
  }

  deleteTask(id: number) {
    this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' }).subscribe(() => {
      this.refresh$.next();
    });
  }
}
