import { Component, signal, computed, Input, input, Output, EventEmitter,output } from '@angular/core';
import { DUMMY_USERS } from '../../data/dummy-users';
import { UserType } from '../../models/user.model';
import { Card } from '../../shared/card/card';

const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);
@Component({
  selector: 'app-user',
  imports: [Card],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
// In angular all the properties that are available in the html template are called as data binding
// It is the core feature of angular that is used to bind the data to the html template and the data is updated in the html template when the data is changed in the component.
// If we use the private keyword then the property is not available in the html template but it is available in the component.
// If we use the public keyword then the property is available in the html template and the data is updated in the html template when the data is changed in the component.
export class User {
  // selectedUser = DUMMY_USERS[randomIndex]
  // signal to store the data in the component, introduces change detection and state management in the component.
  // Before there are no signals angular uses zone.js to detect the changes in the component and the data is updated in the html template when the data is changed in the component.
  // now with the help of signals angular uses change detection mechanism to detect the changes in the component and the data is updated in the html template when the data is changed in the component.
  // computed is used to compute the value of the property in the component. It always returns a signal.
  // selectedUser = signal(DUMMY_USERS[randomIndex])
  // imagePath = computed(() => 'assets/images/' + this.selectedUser().avatar)
  // angular uses it chamge detection mechanism to detect the changes in the component and the data is updated in the html template when the data is changed in the component.
  // @Input() is used to pass the data from the parent component to the child component.
  // @Input is a decorator that is used to define the input property in the component.
  // required: true is used to make the input property required.
  // if we use the ! then we are telling the typescript compiler that the input property is required and it will not be undefined. 
  // but it is not showed in the html template if we use the !. so we use the required: true to make the input property required and it will be showed in the html template.
  // @Input({required: true}) id!: string;
  // @Input({required: true}) avatar!: string;
  // @Input({required: true}) name!: string;
  @Input({required: true}) user!: UserType
  // But output decorator is there from the 1st version of angular itself. Most of the projects uses this.
  @Output() select = new EventEmitter();
  // we can use the output decorator to define the output property in the component.
  @Input({required: true}) selected!: boolean;
  // select = output<string>()

  // input is used to define the input property in the component.
  // input.required<string>() is used to make the input property required and it will be showed in the html template.
  // it is a signal input property.
  // avatar = input.required<string>();
  // name = input.required<string>();
  // imagePath = computed(() => 'assets/images/' + this.avatar);

  get ImagePath() {
    return 'assets/images/' + this.user.avatar;
  }

  onSelectUser() {
    this.select.emit(this.user.id)
  }
}
