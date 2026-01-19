import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/auth/auth.service';
import {
  LayoutPreferencesService,
  LayoutType
} from '../../../core/preferences/layout-preferences.service';

@Component({
  standalone: true,
  selector: 'app-layout-settings',
  imports: [CommonModule],
  templateUrl: './layout-settings.component.html',
  styleUrl: './layout-settings.component.scss'
})
export class LayoutSettingsComponent implements OnInit {

  layouts: LayoutType[] = [
    'grid-1',
    'grid-2',
    'grid-3',
    'horizontal-1',
    'horizontal-2',
    'vertical-1',
    'vertical-2',
    'three-column',
    'header-two-column',
    'sidebar-left',
    'sidebar-right',
    'header-12-6-6',
    'top-1-bottom-2-2'
  ];

  selected!: LayoutType;

  constructor(
    private auth: AuthService,
    private layoutPref: LayoutPreferencesService
  ) {}

  ngOnInit(): void {
    const user = this.auth.getCurrentUser();
    if (!user) return;

    this.selected = this.layoutPref.getLayout(user);
  }

  select(layout: LayoutType): void {
    const user = this.auth.getCurrentUser();
    if (!user) return;

    this.selected = layout;
    this.layoutPref.setLayout(user, layout);
  }
}
