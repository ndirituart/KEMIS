import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
// import { DownloadFormatPicker } from '../../components/download-format-picker/download-format-picker';
// import { SearchPipe } from '../../pipes/search.pipe';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NotificationService } from '../../services/notifications.service';
import { SearchPipe } from '../../pipes/search.pipe';

@Component({
  selector: 'app-learners-registered-county',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive, SearchPipe],
  templateUrl: './learners-registered-county.html',
  styleUrl: './learners-registered-county.css'
})
export class LearnersRegisteredCounty implements OnInit {
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);
  private notification = inject(NotificationService);

  // --- Filter Options ---
  institutionLevels = ['All', 'Primary', 'Junior', 'Senior', 'Foundational', 'Intermediate', 'Pre-Vocational', 'Vocational'];
  counties = ['Nairobi'];
  genders = ['All', 'Male', 'Female'];
  grades = ['All', 'PP1', 'PP2', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];

  filter = {
    institutionLevel: 'All',
    county: 'Nairobi',
    gender: 'All',
    grade: 'All',
    fromDate: '',
    toDate: ''
  };

  tableSearch = '';

  // --- Live Data ---
  allLearners: any[] = [];
  learners: any[] = [];

  // --- Pagination ---
  currentPage = 1;
  pageSize = 25;
download: any;

  get startEntry(): number {
    if (this.learners.length === 0) return 0;
    return (this.currentPage - 1) * this.pageSize + 1;
  }

  get endEntry(): number {
    const end = this.currentPage * this.pageSize;
    return end > this.learners.length ? this.learners.length : end;
  }

  get paginatedLearners(): any[] {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    return this.learners.slice(start, end);
  }

  ngOnInit() {
    // Load county from localStorage if CDE logged in
    const userCounty = localStorage.getItem('county') || 'Nairobi';
    this.filter.county = userCounty;
    this.fetchLearners();
  }

  fetchLearners() {
    const url = `http://localhost:5215/api/Learners/county/${encodeURIComponent(this.filter.county)}`;
    console.log('Fetching learners from:', url);

    this.http.get<any[]>(url).subscribe({
      next: (res) => {
        console.log( 'Learners received:', res.length); // DEBUG
        this.allLearners = res.map(learner => ({
          ...learner,
          age: this.calculateAge(learner.dateOfBirth)
        }));
        this.learners = [...this.allLearners];
        this.currentPage = 1;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(' API Error:', err); // DEBUG
        this.notification.showError(`Failed to load learners: ${err.status} ${err.statusText}`);
      }
    });
  }

  calculateAge(dateOfBirth: string): number {
    if (!dateOfBirth) return 0;
    const birthDate = new Date(dateOfBirth);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }

  onSearch() {
    let filtered = this.allLearners;

    if (this.filter.gender !== 'All') {
      filtered = filtered.filter(l => l.gender === this.filter.gender);
    }
    if (this.filter.grade !== 'All') {
      filtered = filtered.filter(l => l.grade === this.filter.grade);
    }
    if (this.filter.fromDate) {
      filtered = filtered.filter(l => new Date(l.createdAt) >= new Date(this.filter.fromDate));
    }
    if (this.filter.toDate) {
      filtered = filtered.filter(l => new Date(l.createdAt) <= new Date(this.filter.toDate));
    }

    this.learners = filtered;
    this.currentPage = 1; // Reset to page 1
    this.cdr.detectChanges();
  }
}
