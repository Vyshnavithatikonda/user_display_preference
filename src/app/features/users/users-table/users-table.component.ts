import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersDataService } from '../../../core/data/users-data.service';
import { AuthService } from '../../../core/auth/auth.service';
import { DisplayPreferencesService } from '../../../core/preferences/display-preferences.service';
import { Subscription } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-users-table',
  imports: [CommonModule],
  templateUrl: './users-table.component.html',
  styleUrl: './users-table.component.scss'
})
export class UsersTableComponent implements OnInit, OnDestroy {

  users: any[] = [];
  tableClass = 'table-default';

  private subs = new Subscription();

  constructor(
    private dataService: UsersDataService,
    private auth: AuthService,
    private prefs: DisplayPreferencesService
  ) {}

  ngOnInit() {

    // React to logged-in user changes
    this.subs.add(
      this.auth.currentUser$.subscribe(user => {
        if (!user) {
          this.users = [];
          return;
        }

        // Load user-specific data
        this.users = this.dataService.getUsersFor(user);

        // Load user-specific preference into service
        this.prefs.load(user);
      })
    );

    // React to table density changes
    this.subs.add(
      this.prefs.densityChanges$.subscribe(density => {
        this.tableClass = `table-${density}`;
      })
    );
  }

  ngOnDestroy() {
    this.subs.unsubscribe();
  }
}
