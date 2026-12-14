import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { DownloadFormatPicker } from '../../components/download-format-picker/download-format-picker';
import { SearchPipe } from '../../pipes/search.pipe';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NotificationService } from '../../services/notifications.service';

@Component({
  selector: 'app-learners-registered-sub-county',
  standalone: true,
  imports: [DownloadFormatPicker, CommonModule, FormsModule, SearchPipe, RouterLink, RouterLinkActive],
  templateUrl: './learners-registered-sub-county.html',
  styleUrl: './learners-registered-sub-county.css'
})
export class LearnersRegisteredSubCounty implements OnInit {
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);
  private notification = inject(NotificationService);

  // --- Filter Options ---
  institutionLevels = ['All', 'Primary', 'Junior', 'Senior', 'Foundational', 'Intermediate', 'Pre-Vocational', 'Vocational'];
  genders = ['All', 'Male', 'Female'];
  grades = ['All', 'PP1', 'PP2', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];

  // --- Filter Model ---
  filter = {
    institutionLevel: 'All',
    county: 'Nairobi', // Fallback
    subCounty: 'Embakasi', // Will be overwritten dynamically
    gender: 'All',
    grade: 'All',
    fromDate: '',
    toDate: ''
  };

  tableSearch = '';

  // --- Live Data ---
  allLearners: any[] = [];
  learners: any[] = [];

  ngOnInit() {
    // Get the SubCounty from LocalStorage 
    const subCounty = localStorage.getItem('subCounty') || 'Embakasi';
    this.filter.subCounty = subCounty;

    this.fetchLearners();
  }

    fetchLearners() {
    //The issue all this time was a typo "subcounty" instead of "subCounty"
    const subCounty = localStorage.getItem('subCounty');
    
    // Fallback just in case, but let's log it
    const searchSubCounty = subCounty ? subCounty.trim() : 'Embakasi';
    
    console.log(' Logged in SCDE SubCounty:', searchSubCounty);

    // 2. Build the URL (we use encodeURIComponent to handle spaces correctly)
    const url = `http://localhost:5215/api/Learners/subCounty/${encodeURIComponent(searchSubCounty)}`;
    console.log(' Fetching from URL:', url);

    this.http.get<any[]>(url).subscribe({
      next: (res) => {
        console.log(' Data received from backend:', res); // Check this!
        
        this.allLearners = res.map(learner => ({
          ...learner,
          age: this.calculateAge(learner.dateOfBirth)
        }));

        this.learners = [...this.allLearners];
        this.cdr.detectChanges();
      },
      error: (err) => {
        //  THIS is where the error is hidden. Let's print it to the console!
        console.error(' Backend Error:', err); 
        this.notification.showError(`Failed to load learners for ${searchSubCounty}.`);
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
    this.cdr.detectChanges();
  }
}
