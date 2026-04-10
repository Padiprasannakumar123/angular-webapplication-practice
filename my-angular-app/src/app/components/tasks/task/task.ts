import { Component,Input,Output,EventEmitter, inject } from '@angular/core';
import { TaskType } from '../../../models/tasks.model';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-task',
  standalone: false,
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  @Input({required:true}) task!: TaskType;
  @Output() complete = new EventEmitter<string>()
  private tasksService = inject(TasksService)

  onCompleteTask() {
    this.tasksService.completeTask(this.task.id!)
  }
}
