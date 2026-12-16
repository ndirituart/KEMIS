import { UserMenu } from '../../components/user-menu/user-menu';
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-cde-layout',
   imports: [UserMenu,  RouterOutlet, RouterLink,  CommonModule, FormsModule],
  templateUrl: './cde-layout.html',
  styleUrl: './cde-layout.css',
})
export class CdeLayout {}
