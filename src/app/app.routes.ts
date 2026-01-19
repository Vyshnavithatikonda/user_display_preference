import { Routes } from '@angular/router';

import { LoginComponent } from './features/auth/login/login.component';
import { UsersListComponent } from './features/users/users-list/users-list.component';
import { DisplayPreferencesComponent } from './features/preferences/display-preferences/display-preferences.component';

import { LayoutSettingsComponent } from './features/layout/layout-settings/layout-settings.component';
import { DetailsPageComponent } from './features/details/details-page/details-page.component';

import { AuthGuard } from './core/auth/auth.guard';


export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'login'
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'users',
    component: UsersListComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'display-preferences',
    component: DisplayPreferencesComponent,
    canActivate: [AuthGuard]
  },
  {
  path: 'layout-settings',
  component: LayoutSettingsComponent,
  canActivate: [AuthGuard]
},
{
  path: 'details',
  component: DetailsPageComponent,
  canActivate: [AuthGuard]
}

];
