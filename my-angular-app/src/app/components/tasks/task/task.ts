import { Component,Input,Output,output,EventEmitter, inject } from '@angular/core';
import { TaskType } from '../../../models/tasks.model';
import { Card } from '../../../shared/card/card';
import { DatePipe } from '@angular/common';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-task',
  imports: [Card, DatePipe],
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
