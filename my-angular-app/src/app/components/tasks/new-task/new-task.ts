import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.css',
})
export class NewTask {
  @Output() cancel = new EventEmitter<void>()
  @Output() add = new EventEmitter<{title: string, summary: string, dueDate: Date}>()
  enteredTitle = ''
  enteredSummary = ''
  enteredDueDate = ''

  onTitleChange(event: Event) {
    this.enteredTitle = (event.target as HTMLInputElement).value
  }
  
  onCancel() {
    this.cancel.emit()
  }
  onSubmit() {
    console.log(this.enteredTitle, this.enteredSummary, this.enteredDueDate)
    this.add.emit({title: this.enteredTitle, summary: this.enteredSummary, dueDate: new Date(this.enteredDueDate)})
  }
}
