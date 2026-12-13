import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../services/notifications.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private notification = inject(NotificationService);
  private router = inject(Router);
  private http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:5215/api/User';

  isLoading = false;
  showLoginPasswordText = false;

  loginModel = {
    emailId: '',
    password: '',
    rememberMe: false,
  };

  toggleLoginPasswordVisibility(): void {
    this.showLoginPasswordText = !this.showLoginPasswordText;
  }

  onLogin(): void {
    if (!this.loginModel.emailId || !this.loginModel.password) {
      this.notification.showError('Please enter email and password.');
      return;
    }

    this.isLoading = true;
    this.notification.showLoading('Logging in...');

    this.http.post<any>(`${this.apiUrl}/Login`, this.loginModel).subscribe({
      next: (res) => {
        this.isLoading = false;
        localStorage.setItem('token', res.token);
        localStorage.setItem('userRole', res.role);
        localStorage.setItem('userId', res.userId.toString());

        if (res.institutionId) {
          localStorage.setItem('institutionId', res.institutionId.toString());
        }

        this.notification.showSuccess('Login successful!');

        // Route based on Role
        const role = res.role?.trim();
        if (role === 'Admin') this.router.navigate(['/super-admin']);
        else if (role === 'Head of Institution (HOI)') this.router.navigate(['/head-of-institution']);
        else if (role === 'County Director of Education (CDE)') this.router.navigate(['/county-education']);
        else if (role === 'Sub-County Director of Education (SCDE)') this.router.navigate(['/sub-county-education']);
        else if (role === 'Sub-County Quality Assurance and Standards Officer (SCQASO)') this.router.navigate(['/sub-county-quality-assurance']);
        else this.router.navigate(['/school-dashboard']);
      },
      error: (err: any) => {
        this.isLoading = false;
        this.notification.showError(err.error?.message || 'Invalid credentials.');
      },
    });
  }
}
