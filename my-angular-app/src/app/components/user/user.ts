import { Component } from '@angular/core';
import { DUMMY_USERS } from '../../data/dummy-users';

const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);
@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
// In angular all the properties that are available in the html template are called as data binding
// It is the core feature of angular that is used to bind the data to the html template and the data is updated in the html template when the data is changed in the component.
// If we use the private keyword then the property is not available in the html template but it is available in the component.
// If we use the public keyword then the property is available in the html template and the data is updated in the html template when the data is changed in the component.
export class User {
  selectedUser = DUMMY_USERS[randomIndex]

  get ImagePath() {
    return 'assets/images/' + this.selectedUser.avatar;
  }
  // angular uses it chamge detection mechanism to detect the changes in the component and the data is updated in the html template when the data is changed in the component.
  onSelectUser() {
    console.log('User selected: ', this.selectedUser.name);
    const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);
    this.selectedUser = DUMMY_USERS[randomIndex]
  }
}
