import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { SearchPipe } from '../../pipes/search.pipe';
import { NotificationService } from '../../services/notifications.service';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DownloadFormatPicker } from '../../components/download-format-picker/download-format-picker';

@Component({
  selector: 'app-learners-registered-per-cluster-sub-county',
  standalone: true,
  imports: [CommonModule, FormsModule, SearchPipe, RouterLink, RouterLinkActive, DownloadFormatPicker],
  templateUrl: './learners-registered-per-cluster-sub-county.html',
  styleUrl: './learners-registered-per-cluster-sub-county.css',
})
export class LearnersRegisteredPerClusterSubCounty implements OnInit {
onDownload() {
throw new Error('Method not implemented.');
}
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);
  private notification = inject(NotificationService);

  // --- Filter Options ---
  institutionLevels = ['All', 'Pre-Primary', 'Primary', 'Junior School', 'Pre-Vocational', 'Vocational'];
  clusters = ['All', 'Cluster 1', 'Cluster 2', 'Cluster 3', 'Cluster 4', 'Private'];
  counties = ['Nairobi'];
  subCounties: string[] = [];

  // --- Filter Model ---
  filter = {
    institutionLevel: 'All',
    cluster: 'All',
    fromDate: '',
    toDate: '',
    county: 'Nairobi',
    subCounty: 'All'
  };

  tableSearch = '';

  // --- Live Data ---
  allLearners: any[] = [];
  learners: any[] = [];

  ngOnInit() {
    // 1. Get the SCDE's subcounty from LocalStorage
    const storedSubCounty = localStorage.getItem('subCounty') || 'Embakasi Sub County';
    this.filter.subCounty = storedSubCounty.trim();
    this.subCounties = [this.filter.subCounty];

    // 2. Fetch the initial data
    this.fetchLearners();
  }

  fetchLearners() {
    // Use 'All' for the cluster param if it's currently set to 'All', 
    // otherwise pass the selected cluster.
    const clusterParam = this.filter.cluster === 'All' ? 'All' : this.filter.cluster;
    
    const url = `http://localhost:5215/api/Learners/cluster/subcounty/${encodeURIComponent(this.filter.subCounty)}?clusterName=${encodeURIComponent(clusterParam)}`;
    
    console.log(' Fetching learners from:', url);

    this.http.get<any[]>(url).subscribe({
      next: (res) => {
        console.log(' Learners received:', res.length);
        
        // Calculate age dynamically for each learner
        this.allLearners = res.map(learner => ({
          ...learner,
          age: this.calculateAge(learner.dateOfBirth)
        }));
        
        this.learners = [...this.allLearners];
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(' Failed to fetch learners:', err);
        this.notification.showError('Failed to load learners for this cluster.');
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
    //Default is "All" clusters before narrowing down
    
    if (this.filter.cluster === 'All') {
      this.fetchLearners();
      return;
    }
    let filtered = this.allLearners;

    if (this.filter.cluster !== 'All') {
      filtered = filtered.filter(l => l.cluster === this.filter.cluster);
    }

    if (this.filter.institutionLevel !== 'All') {
      filtered = filtered.filter(l => l.educationLevel === this.filter.institutionLevel);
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