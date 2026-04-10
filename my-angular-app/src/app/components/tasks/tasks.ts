import { Component, Input } from '@angular/core';
import { Task } from './task/task';
import { DUMMY_TASKS } from '../../data/dummy-tasks';
import { NewTask } from './new-task/new-task';

@Component({
  selector: 'app-tasks',
  imports: [Task, NewTask],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  @Input({required: true}) userId!: string;
  @Input({required: true}) name!: string;
  tasks = DUMMY_TASKS;
  isAddingTask = false;

  get selectedUserTasks(){
    return this.tasks.filter((task) => task.userId === this.userId)!
  }

  onCompleteTask(id:string) {
    this.tasks =  this.tasks.filter((task) => task.id !== id)
  }

  onStartAddingTask() {
    this.isAddingTask = true;
  }

  onCancelAddTask() {
    this.isAddingTask = false;
  }

  onAddTask(task: {title: string, summary: string, dueDate: Date}) {
    this.tasks.push({
      id: 't' + (this.tasks.length + 1),
      userId: this.userId,
      title: task.title,
      description: task.summary,
      dueDate: task.dueDate,
    })
    this.isAddingTask = false;
  }
}
