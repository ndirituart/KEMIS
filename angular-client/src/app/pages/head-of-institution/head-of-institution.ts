import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

interface GenderStats {
  totalLearners: number;
  boys: number;
  girls: number;
  boysPercentage: number;
  girlsPercentage: number;
}

@Component({
  selector: 'app-head-of-institution',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './head-of-institution.html',
  styleUrl: './head-of-institution.css',
})
export class HeadOfInstitution implements OnInit {
  private readonly apiUrl = 'http://localhost:5215/api/Learners';
  private http = inject(HttpClient);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  isLoading = true;
  genderStatsError = false;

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
    gender: { male: 0, female: 0, malePercentage: 0 }
  };

  ngOnInit() {
    const instId = localStorage.getItem('institutionId');

    if (instId) {
      this.http.get<any>(`http://localhost:5215/api/BasicEducation/GetSchool/${instId}`).subscribe({
        next: (res) => {
          console.log('School Data from API:', res);

          // 1. Update the data
          this.schoolData.institutionName = res.institutionName || 'Unknown School';
          this.schoolData.headOfInstitution = res.headOfInstitution || 'HOI Name';
          this.schoolData.status = res.status || 'pending';
          this.schoolData.activeLearners = res.totalLearners || 0;

          // 2. Turn off loading
          this.isLoading = false;

          // 3. ERROR RESOLVED: Force Angular to re-render the HTML immediately
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Failed to fetch school data:', err);
          this.isLoading = false;
          this.cdr.detectChanges(); // error message clearly
        }
      });

      this.http.get<GenderStats>(`${this.apiUrl}/institution/${instId}/gender-stats`).subscribe({
        next: (stats) => {
          this.schoolData.gender.male = stats.boys;
          this.schoolData.gender.female = stats.girls;
          this.schoolData.gender.malePercentage = stats.boysPercentage;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Failed to fetch gender statistics:', err);
          this.genderStatsError = true;
          this.cdr.detectChanges();
        }
      });
    } else {
      console.warn('No institutionId found in LocalStorage.');
      this.genderStatsError = true;
      this.isLoading = false;
    }
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
