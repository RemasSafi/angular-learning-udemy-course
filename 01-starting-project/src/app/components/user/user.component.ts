import { Component, EventEmitter, input, Input, output, signal } from '@angular/core';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  user = input.required<User>()
  onUserClicked = output<User>()
  selectedUserId = input<string | null>(null);

  onClickUser() {
    this.onUserClicked.emit(this.user())
  }
  get isUserActive()  { return this.selectedUserId() == this.user().id}
}
