import { Component, input } from '@angular/core';
import { TaskComponent } from "../task/task.component";
import { User } from '../../models/user.model';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [TaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {
  
  user = input.required<User>()
}
