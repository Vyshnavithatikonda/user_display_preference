import { Injectable } from '@angular/core';

export interface UserDetails {
  name: string;
  role: string;
  status: string;
  location: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserDetailsService {

  private userData: Record<string, UserDetails> = {
    user1: {
      name: 'User One',
      role: 'Admin',
      status: 'Active',
      location: 'India'
    },
    user2: {
      name: 'User Two',
      role: 'Viewer',
      status: 'Inactive',
      location: 'USA'
    }
  };

  getDetails(username: string): UserDetails {
    return this.userData[username];
  }
}
