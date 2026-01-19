import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

import { AuthService } from '../../../core/auth/auth.service';
import {
  LayoutPreferencesService
} from '../../../core/preferences/layout-preferences.service';
import {
  UserDetailsService,
  UserDetails
} from '../../../core/data/user-details.service';

/**
 * MUST be the single source of truth for layouts
 * (same union used in layout-settings + service)
 */
export type LayoutType =
  | 'grid-1'
  | 'grid-2'
  | 'grid-3'
  | 'horizontal-1'
  | 'horizontal-2'
  | 'vertical-1'
  | 'vertical-2'
  | 'three-column'
  | 'header-two-column'
  | 'sidebar-left'
  | 'sidebar-right'
  | 'header-12-6-6'
  | 'top-1-bottom-4'
  | 'top-1-bottom-2-2'
  | 'top-4-bottom-1';

@Component({
  standalone: true,
  selector: 'app-details-page',
  imports: [CommonModule],
  templateUrl: './details-page.component.html',
  styleUrl: './details-page.component.scss'
})
export class DetailsPageComponent implements OnInit, OnDestroy {

  layout: LayoutType = 'grid-1';
  details!: UserDetails;

  private layoutSub?: Subscription;

  constructor(
    private auth: AuthService,
    private layoutPref: LayoutPreferencesService,
    private userDetailsService: UserDetailsService
  ) {}

  ngOnInit(): void {
    const user = this.auth.getCurrentUser();
    if (!user) return;

    /* Load user-specific details */
    this.details = this.userDetailsService.getDetails(user);

    /* React to layout changes */
    this.layoutSub = this.layoutPref
      .layout$(user)
      .subscribe((layout: LayoutType) => {
        this.layout = layout;
      });
  }

  ngOnDestroy(): void {
    this.layoutSub?.unsubscribe();
  }

  /* ================= DRAG SUPPORT ================= */

  onDragStart(event: DragEvent): void {
    const target = event.target as HTMLElement;
    target.classList.add('dragging');
  }

  onDragEnd(event: DragEvent): void {
    const target = event.target as HTMLElement;
    target.classList.remove('dragging');
  }
}
