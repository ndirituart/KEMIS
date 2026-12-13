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
  
}
