import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/auth/auth.service';
import {
  DisplayPreferencesService,
  TableDensity
} from '../../../core/preferences/display-preferences.service';
import { Subscription } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-display-preferences',
  imports: [CommonModule],
  templateUrl: './display-preferences.component.html',
  styleUrl: './display-preferences.component.scss'
})
export class DisplayPreferencesComponent implements OnInit, OnDestroy {

  selectedDensity: TableDensity = 'default';
  private sub = new Subscription();

  constructor(
    private auth: AuthService,
    private prefs: DisplayPreferencesService
  ) {}

  ngOnInit() {

    // When user logs in, load their preferences
    this.sub.add(
      this.auth.currentUser$.subscribe(user => {
        if (!user) return;
        this.prefs.load(user);
      })
    );

    // React to density changes
    this.sub.add(
      this.prefs.densityChanges$.subscribe(density => {
        this.selectedDensity = density;
      })
    );
  }

  changeDensity(density: TableDensity) {
    const user = this.auth.getCurrentUser();
    if (!user) return;

    // Save + broadcast change
    this.prefs.set(user, density);
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}
