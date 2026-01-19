import { Component } from '@angular/core';
import { Router, NavigationEnd, RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layout/header/header.component';
import { SidebarComponent } from './layout/sidebar/sidebar.component';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [
    CommonModule,
    HeaderComponent,
    SidebarComponent,
    RouterOutlet
  ],
  template: `
    <app-header *ngIf="!isLoginPage"></app-header>

    <div class="layout" *ngIf="!isLoginPage">
      <app-sidebar></app-sidebar>
      <main class="content">
        <router-outlet></router-outlet>
      </main>
    </div>

    <!-- Login page only -->
    <router-outlet *ngIf="isLoginPage"></router-outlet>
  `,
  styles: [`
    .layout {
      display: flex;
    }
    .content {
      flex: 1;
      padding: 16px;
    }
  `]
})
export class AppComponent {

  isLoginPage = false;

  constructor(private router: Router) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.isLoginPage = event.urlAfterRedirects === '/login';
      });
  }
}
