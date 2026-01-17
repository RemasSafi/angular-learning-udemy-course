import { Component, signal } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { UserComponent } from './components/user/user.component';
import { DUMMY_USERS } from '../assets/dummy-users';
import { User } from './models/user.model';
import { TasksComponent } from "./components/tasks/tasks.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, UserComponent, TasksComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  users = DUMMY_USERS;
  selectedUser = signal<User | null>(null) ;

  onUserClicked(user:User){
    if(this.selectedUser() == user){
      this.selectedUser.set(null)
    }
    else{
      this.selectedUser.set(user)

    }
  }
  
}
