import { Component, inject } from '@angular/core';
import { Mockservice } from '../../services/mockservice';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  templateUrl: './user-dashboard.html',
  styleUrl: './user-dashboard.css',
})
export class UserDashboardComponent {
  private auth = inject(Mockservice);
  isAdmin = this.auth.isAdmin;
}
