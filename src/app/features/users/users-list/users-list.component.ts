import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersTableComponent } from '../users-table/users-table.component';
import { AuthService } from '../../../core/auth/auth.service';
import { UsersDataService } from '../../../core/data/users-data.service';
import { Subscription } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-users-list',
  imports: [CommonModule, UsersTableComponent],
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.scss'
})
export class UsersListComponent implements OnInit, OnDestroy {

  userCount = 0;
  private sub = new Subscription();

  constructor( 
    public auth: AuthService,
    private usersData: UsersDataService
  ) {}

  ngOnInit() {
    this.sub.add(
      this.auth.currentUser$.subscribe(user => {
        if (!user) {
          this.userCount = 0;
          return;
        }

        this.userCount = this.usersData.getUsersCount(user);
      })
    );
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}
