import { UserMenu } from '../../components/user-menu/user-menu';
import { Component } from '@angular/core';

@Component({
  selector: 'app-super-admin',
  imports: [UserMenu],
  templateUrl: './super-admin.html',
  styleUrl: './super-admin.css',
})
export class SuperAdmin {}
