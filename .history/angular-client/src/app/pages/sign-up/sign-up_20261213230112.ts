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
}
