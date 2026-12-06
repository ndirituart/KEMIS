import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterOutlet, RouterLink, Router } from '@angular/router';



@Component({
  selector: 'app-hoi-layout',
  imports: [ RouterOutlet, RouterLink,  CommonModule, FormsModule],
  templateUrl: './hoi-layout.html',
  styleUrl: './hoi-layout.css',
})
export class HoiLayout {

  //Hoi Dashboard data
   schoolData: any = {
    institutionName: 'Loading...',
    headOfInstitution: 'Loading...',
    role: 'HOI',
    status: 'pending',
    activeLearners: 0,
    inactiveLearners: 0,
    newAdmissions: 0,
    totalTransfers: 0,
    transfers: { released: 0, pending: 0, appeals: 0 },
    gender: { male: 0, female: 0 }
  };

    // For the top right dropdowns
    selectedLevel = 'Primary School';
    selectedSubCounty = '';

    private router = inject(Router);

    navigateTo(route: string) {
      this.router.navigate([route]);
    }

    logout() {
      // Add logout logic here
      this.router.navigate(['/login']);
    }
  }
