import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';

interface UserCredential {
  email: string;
  password: string;
  username: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private users: UserCredential[] = [
    {
      email: 'user1@test.com',
      password: 'user1@123',
      username: 'user1'
    },
    {
      email: 'user2@test.com',
      password: 'user2@123',
      username: 'user2'
    }
  ];

  private currentUserSubject = new BehaviorSubject<string | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private router: Router) {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      this.currentUserSubject.next(savedUser);
    }
  }

  login(email: string, password: string): boolean {
    const matchedUser = this.users.find(
      u => u.email === email && u.password === password
    );

    if (!matchedUser) {
      return false;
    }

    localStorage.setItem('currentUser', matchedUser.username);
    this.currentUserSubject.next(matchedUser.username);
    this.router.navigate(['/users']);
    return true;
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  getCurrentUser(): string | null {
    return this.currentUserSubject.value;
  }
}
