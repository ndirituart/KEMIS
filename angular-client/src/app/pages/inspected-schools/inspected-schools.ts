import { DownloadFormatPicker } from '../../components/download-format-picker/download-format-picker';
import { Component, OnInit, input, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { SearchPipe } from '../../pipes/search.pipe';
import { NotificationService } from '../../services/notifications.service';

@Component({
  selector: 'app-inspected-schools',
  standalone: true,
  imports: [DownloadFormatPicker, CommonModule, FormsModule, SearchPipe],
  templateUrl: './inspected-schools.html',
  styleUrl: './inspected-schools.css'
})
export class InspectedSchools implements OnInit {
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);
  private notification = inject(NotificationService);

  pending = input(false);

  // Filters
  institutionLevels = ['All', 'Primary School Education', 'Junior School', 'Senior School'];
  filter = {
    institutionLevel: 'All',
    fromDate: '',
    toDate: ''
  };

  tableSearch = '';
  
  // Data
  allSchools: any[] = [];
  schools: any[] = [];

  ngOnInit() {
    this.fetchSchools();
  }

  fetchSchools() {
    const endpoint = this.pending() ? 'pending-inspections' : 'inspected-schools';
    this.http.get<{ schools: any[] }>(`http://localhost:5215/api/sub-county-quality-assurance/${endpoint}`).subscribe({
      next: (res) => {
        this.allSchools = res.schools || [];
        this.schools = [...this.allSchools];
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to fetch SCQASO schools', err);
        this.notification.showError('Failed to fetch schools');
      }
    });
  }

  onSearch() {
    let filtered = this.allSchools;

    if (this.filter.institutionLevel !== 'All') {
      filtered = filtered.filter(s => s.institutionLevel === this.filter.institutionLevel);
    }

    if (this.filter.fromDate) {
      filtered = filtered.filter(s => new Date(s.createdAt) >= new Date(this.filter.fromDate));
    }

    if (this.filter.toDate) {
      filtered = filtered.filter(s => new Date(s.createdAt) <= new Date(this.filter.toDate));
    }

    this.schools = filtered;
    this.cdr.detectChanges();
  }

}