import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  email = '';
  password = '';
  error = '';
  isSubmitting = false;

  constructor(private auth: AuthService) {}

  login() {
    if (!this.email || !this.password) {
      this.error = 'Email and password are required';
      return;
    }

    this.isSubmitting = true;
    this.error = '';

    const success = this.auth.login(this.email, this.password);

    if (!success) {
      this.error = 'Invalid email or password';
      this.isSubmitting = false;
    }
  }
}
