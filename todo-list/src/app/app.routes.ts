import { Routes } from '@angular/router';
import { TodoPage } from './pages/todo-page/todo';
import { AboutPage } from './pages/about/about'; // ถ้ามีหน้าอื่น

export const routes: Routes = [
  { path: '', component: TodoPage },
  { path: 'about', component: AboutPage },
];
