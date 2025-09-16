import { Component, Input, Output, EventEmitter } from '@angular/core';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent {
  @Input() task: any = { title: '', description: '', status: 'pending' };
  @Output() taskSaved = new EventEmitter<void>();

  constructor(private taskService: TaskService) { }

  saveTask() {
    if (this.task._id) {
      this.taskService.updateTask(this.task._id, this.task).subscribe(() => this.taskSaved.emit());
    } else {
      this.taskService.createTask(this.task).subscribe(() => this.taskSaved.emit());
    }
  }
}
