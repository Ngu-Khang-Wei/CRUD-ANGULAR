import { RouteConfigLoadEnd, Routes } from '@angular/router';

// Components
import { Welcome } from './welcome/welcome';
import { Login } from './login/login';
import { Error } from './error/error';
import { ListTodos} from './list-todos/list-todos';
import { Logout } from './logout/logout';
import { RouteGuardService } from './service/route-guard-service';
import { Todo } from './todo/todo';



// Routes
export const routes: Routes = [
  { path: '', component: Login },  // canActivate: [RouteGuardService] if needed
  { path: 'login', component: Login },
  { path: 'welcome/:name', component: Welcome, canActivate  : [RouteGuardService] },
  { path: 'todos', component: ListTodos, canActivate  : [RouteGuardService]},
  { path: 'logout', component: Logout,canActivate  : [RouteGuardService] },
  { path: 'todos/:id', component: Todo,canActivate  : [RouteGuardService] },
  { path: '**', component: Error }
];

