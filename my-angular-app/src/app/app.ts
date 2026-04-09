import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { User } from './components/user/user';
import { DUMMY_USERS } from './data/dummy-users';
import { Tasks } from './components/tasks/tasks';

@Component({
  selector: 'app-root',
  imports: [Header,User,Tasks],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  users = DUMMY_USERS;
  selecedUser = 'u1';

  get selectedUser() {
    return this.users.find((user) => user.id === this.selecedUser);
  }

  onSelectUser(id: string) {
    this.selecedUser = id;
  }
}
