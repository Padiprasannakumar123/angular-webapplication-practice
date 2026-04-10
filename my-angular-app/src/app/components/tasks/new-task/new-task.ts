import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormControl, FormsModule } from '@angular/forms';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.css',
})
export class NewTask {
  @Input({required: true}) userId!: string;
  @Output() cancel = new EventEmitter<void>()
  enteredTitle = ''
  enteredSummary = ''
  enteredDueDate = ''
  private tasksService = inject(TasksService)
  onCancel() {
    this.cancel.emit()
  }
  onSubmit() {
    // console.log(this.enteredTitle, this.enteredSummary, this.enteredDueDate)
    // this.add.emit({title: this.enteredTitle, summary: this.enteredSummary, dueDate: new Date(this.enteredDueDate)})
    this.tasksService.addTask({title:this.enteredTitle, description:this.enteredSummary, dueDate:new Date(this.enteredDueDate)}, this.userId)
    this.cancel.emit()
  }
}
