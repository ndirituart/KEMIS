import { dashboardPath } from '../../services/dashboard-path';
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../services/notifications.service';

@Component({
  selector: 'app-sign-up',
  imports: [CommonModule, FormsModule],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css',
})
export class SignUp {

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

   //Injecting the dependencies for NotificationService, Router, and HttpClient using Angular's inject function.
   // This allows the component to use these services for notifications, navigation, and HTTP requests respectively.
    private readonly notification = inject(NotificationService);
    private readonly router = inject(Router);
    private readonly http = inject(HttpClient); // http = inject(HttpClient);

    // --- API Endpoint Base URL ---
  private readonly apiUrl = 'http://localhost:5215/api/User';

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

  //Login Model for the session helper
  loginModel = {
    emailId: '',
    password: '',
    rememberMe: false,
  };

  passwordStrengthText: string = '';
  passwordStrengthColor: string = '';
  isLoading: boolean = false;

   // --- Session Completion Helper ---
  private completeLogin(userData: any): void {
    const storage = this.loginModel.rememberMe ? localStorage : sessionStorage;
    storage.setItem('user_session', JSON.stringify(userData));

    this.isLoading = false;
    this.notification.showSuccess(`Welcome! Redirecting...`);
    //navigate to the page for institution onboarding after successful login or registration
    this.router.navigate(['institution-onboarding']);
  }

    // --- Sign-Up / Register Handler ---
  onRegister(): void {


    const error = this.validateRegister();
    if (error) {
      this.notification.showError(error);
      return;
    }

    this.isLoading = true;
    this.notification.showLoading('Creating your account...');

    //this is the object that registers the user(s)
    const payload =
    {
      userId: 0,
      fullName: this.registerModel.fullName,
      emailId: this.registerModel.emailId,
      password: this.registerModel.password,
      mobileNo: this.registerModel.mobileNo,
      role: this.registerModel.role || 'User',
      nationalId: this.registerModel.nationalId,
      county:   this.registerModel.county,
      subCounty: this.registerModel.subCounty,
      constituency: this.registerModel.constituency,
      createdDate: new Date().toISOString(),
    };

    //injecting the HTTP client to make a POST request to the API endpoint for user registration
    this.http.post<any>(`${this.apiUrl}/CreateNewUser`, payload).subscribe({
      next: (res: any) => {
        this.isLoading = false;
        this.notification.showSuccess('Registration successful! Logging you in...');
        this.completeLogin(res);
      },
      error: (err: any) => {
        this.isLoading = false;
        if (err.status === 500) {
          this.notification.showError(err.error || 'Email ID already exists.');
        } else {
          this.notification.showError('Registration failed. Please check your details.');
        }
      },
    });
  }

   // --- Enforce Strict Registration Validation ---
  private validateRegister(): string | null {
    if (!this.registerModel.fullName || this.registerModel.fullName.length < 3) {
      return 'Institution Name must be at least 3 characters.';
    }
    if (!/\S+@\S+\.\S+/.test(this.registerModel.emailId)) {
      return 'Please enter a valid emailId address.';
    }
    if (!this.registerModel.mobileNo) {
      return 'Mobile Number is required.';
    }
    if (!this.registerModel.role) {
      return 'Please select a role.';
    }

    // Password Enforcement: Minimum 8 chars, letters, numbers, special character
    const pwd = this.registerModel.password;
    if (pwd.length < 8) {
      return 'Password must be at least 8 characters long.';
    }
    if (!/[a-zA-Z]/.test(pwd)) {
      return 'Password must contain at least one letter.';
    }
    if (!/[0-9]/.test(pwd)) {
      return 'Password must contain at least one number.';
    }
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pwd)) {
      return 'Password must contain at least one special character.';
    }
    if (this.registerModel.password !== this.registerModel.confirmPassword) {
      return 'Passwords do not match.';
    }

    return null;
  }

  //Password strength indicator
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
