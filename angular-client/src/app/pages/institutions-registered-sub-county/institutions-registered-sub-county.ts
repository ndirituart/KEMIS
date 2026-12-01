import { DownloadFormatPicker } from '../../components/download-format-picker/download-format-picker';
import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { SearchPipe } from '../../pipes/search.pipe';
import { NotificationService } from '../../services/notifications.service';

@Component({
  selector: 'app-institutions-registered-sub-county',
  standalone: true,
  imports: [DownloadFormatPicker, CommonModule, FormsModule, SearchPipe],
  templateUrl: './institutions-registered-sub-county.html',
  styleUrl: './institutions-registered-sub-county.css',
})
export class InstitutionsRegisteredSubCounty implements OnInit {
  private http = inject(HttpClient);
  private profileCounty = '';
  private cdr = inject(ChangeDetectorRef);
  private notification = inject(NotificationService);

  // Filter Options
  institutionLevels = ['All', 'Pre-Primary', 'Primary', 'Junior School', 'Secondary', 'High School'];
  county: string[] = [];
  subCounty: string[] = []; // Will be populated from the logged-in SCDE profile

  // Filter Model
  filter = {
    institutionLevel: 'All',
    fromDate: '',
    toDate: '',
    county: '',
    subCounty: 'Loading...' // Default state
  };

  // Live Table Data
  allInstitutions: any[] = [];
  institutions: any[] = [];
  tableSearch = '';

  // Modals State
  showSearchModal = false;
 

    ngOnInit() {
    this.loadScdeProfileAndSchools();
  }

  loadScdeProfileAndSchools() {
    // 1. Fetch the SCDE's profile to get their subCounty
    this.http.get<any>('http://localhost:5215/api/sub-county-education/profile').subscribe({
      next: (profile) => {
        this.profileCounty = profile.county;
        this.county = [profile.county];
        this.filter.county = profile.county;
        this.subCounty = [profile.subCounty];
        // 2. Set the subCounty in the filter
        this.filter.subCounty = profile.subCounty;
        
        // 3. Fetch the schools using the dynamic subCounty
        this.fetchApprovedInstitutions(profile.subCounty);
      },
      error: (err) => {
        console.error('Failed to load SCDE profile', err);
        this.notification.showError('Failed to load SCDE profile.');
      }
    });
  }

  fetchApprovedInstitutions(subCountyName: string) {
  //new dynamic endpoint
    this.http.get<any>('http://localhost:5215/api/sub-county-education/institutions', { params: { county: this.profileCounty, subCounty: subCountyName, status: 'approved' } }).subscribe({
      next: (res) => {
        this.allInstitutions = res.schools || [];
        this.institutions = [...this.allInstitutions];
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Failed to fetch institutions', err)
    });
  }

  // --- Filtering & Search ---
  onApplyFilters() {
    let filtered = this.allInstitutions;

    if (this.filter.institutionLevel !== 'All') {
      filtered = filtered.filter(i => i.institutionLevel === this.filter.institutionLevel);
    }

    if (this.filter.fromDate) {
      filtered = filtered.filter(i => new Date(i.createdAt) >= new Date(this.filter.fromDate));
    }

    if (this.filter.toDate) {
      filtered = filtered.filter(i => new Date(i.createdAt) <= new Date(this.filter.toDate));
    }

    this.institutions = filtered;
    this.showSearchModal = false;
    this.notification.showSuccess('Filters applied successfully.');
    this.cdr.detectChanges();
  }

}