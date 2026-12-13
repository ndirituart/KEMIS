import { dashboardPath } from '../../services/dashboard-path';
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../services/notifications.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  // Password Visibility State
  showLoginPasswordText: boolean = false;
  showRegisterPasswordText: boolean = false;
  showRegisterConfirmPasswordText: boolean = false;

  toggleLoginPasswordVisibility(): void {
    this.showLoginPasswordText = !this.showLoginPasswordText;
  }

  toggleRegisterPasswordVisibility(): void {
    this.showRegisterPasswordText = !this.showRegisterPasswordText;
  }

  toggleRegisterConfirmPasswordVisibility(): void {
    this.showRegisterConfirmPasswordText = !this.showRegisterConfirmPasswordText;
  }

  private readonly notification = inject(NotificationService);
  private readonly router = inject(Router);
  private readonly http = inject(HttpClient); // http = inject(HttpClient);

  // --- API Endpoint Base URL ---
  private readonly apiUrl = 'http://localhost:5215/api/User';

  // --- Form View State ---
  activeTab: 'login' | 'register' = 'login';
  show2FA: boolean = false;
  isLoading: boolean = false;

  // --- Form Models ---
  loginModel = {
    emailId: '',
    password: '',
    rememberMe: false,
  };

    //The user object
  registerModel = {
    fullName: '',
    emailId: '',
    password: '',
    confirmPassword: '',
    mobileNo: '',
    role: '',
    nationalId: '',
    county: '',
    subCounty: '',
    constituency: '',
  };

  twoFaModel = {
    code: '',
  };

  userPending2FA: string | null = null;
  passwordStrengthText: string = '';
  passwordStrengthColor: string = '';

  // --- Login Handler ---
  //Had to be redone to allow Role-Based System
   onLogin(): void {
    const error = this.validateLogin();
    if (error) {
      this.notification.showError(error);
      return;
    }

    this.isLoading = true;
    this.notification.showLoading('Logging in...');

    const payload = {
      emailId: this.loginModel.emailId,
      password: this.loginModel.password,
    };

    this.http.post<any>(`${this.apiUrl}/Login`, payload).subscribe({
      next: (res) => {
        this.isLoading = false;

        localStorage.setItem('token', res.token);
        localStorage.setItem('userRole', res.role);
        localStorage.setItem('userId', res.userId);

        // Save institutionId safely
        if (res.institutionId !== null && res.institutionId !== undefined) {
          localStorage.setItem('institutionId', res.institutionId.toString());
          console.log("Saved institutionId:", res.institutionId);
        } else {
          localStorage.removeItem('institutionId');
          console.log("No institutionId found in response.");
        }

        this.notification.showSuccess('Login successful!');

        const dashboard = dashboardPath(res.role?.trim(), res.institutionId);
        if (dashboard) {
          this.router.navigateByUrl(dashboard);
        } else {
          this.notification.showError('Unknown role: ' + res.role);
        }
      },
      error: (err: any) => {
        this.isLoading = false;
        console.error('Login Error:', err);
        this.notification.showError(err.error?.message || 'Login failed.');
      },
    });
}



  // --- 2FA Verification Handler ---
  onVerify2FA(): void {
    if (!/^\d{6}$/.test(this.twoFaModel.code)) {
      this.notification.showError('Code must be exactly 6 digits.');
      return;
    }

    this.isLoading = true;
    this.notification.showLoading('Verifying 2FA Code...');

    const payload = {
      emailId: this.userPending2FA,
      code: this.twoFaModel.code,
    };

    //injecting the HTTP client to make a POST request to the API endpoint for 2FA verification
    this.http.post<any>(`${this.apiUrl}/verify-2fa`, payload).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        this.completeLogin(res);
      },
      error: () => {
        this.isLoading = false;
        this.notification.showError('Invalid 2FA verification code.');
      },
    });
  }

  // --- Session Completion Helper ---
  private completeLogin(userData: any): void {
    const storage = this.loginModel.rememberMe ? localStorage : sessionStorage;
    storage.setItem('user_session', JSON.stringify(userData));

    this.isLoading = false;
    this.notification.showSuccess(`Welcome! Redirecting...`);
    //navigate to the page for institution onboarding after successful login or registration
    this.router.navigate(['institution-onboarding']);
  }

  switchTab(tab: 'login' | 'register'): void {
    this.activeTab = tab;
    this.show2FA = false;
  }

  private validateLogin(): string | null {
    if (!this.loginModel.emailId) return 'Email is required.';
    if (!this.loginModel.password) return 'Password is required.';
    return null;
  }



  updatePasswordStrength(): void {
    const pwd = this.registerModel.password;
    let strength = 0;

    if (pwd.length >= 8) strength++;
    if (/[a-zA-Z]/.test(pwd)) strength++;
    if (/[0-9]/.test(pwd)) strength++;
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pwd)) strength++;

    switch (strength) {
      case 1:
      case 2:
        this.passwordStrengthText = 'Weak (Requires letters, numbers & special characters)';
        this.passwordStrengthColor = '#ef4444';
        break;
      case 3:
        this.passwordStrengthText = 'Medium (Add a special character or digit)';
        this.passwordStrengthColor = '#f59e0b';
        break;
      case 4:
        this.passwordStrengthText = 'Strong Password';
        this.passwordStrengthColor = '#10b981';
        break;
      default:
        this.passwordStrengthText = '';
        this.passwordStrengthColor = '';
    }
  }
}
