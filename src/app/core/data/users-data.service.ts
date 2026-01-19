import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UsersDataService {

  private usersByLogin: Record<string, any[]> = {
    user1: [
      { name: 'User One', role: 'Admin', status: 'Active' },
      { name: 'User One - Sub', role: 'Editor', status: 'Active' }
    ],
    user2: [
      { name: 'User Two', role: 'Viewer', status: 'Inactive' },
      { name: 'User Two - Sub', role: 'Viewer', status: 'Active' },
      { name: 'User Two - Extra', role: 'Editor', status: 'Active' }
    ]
  };

  getUsersFor(loginUser: string): any[] {
    return this.usersByLogin[loginUser] ?? [];
  }

  getUsersCount(loginUser: string): number {
    return this.getUsersFor(loginUser).length;
  }
}
