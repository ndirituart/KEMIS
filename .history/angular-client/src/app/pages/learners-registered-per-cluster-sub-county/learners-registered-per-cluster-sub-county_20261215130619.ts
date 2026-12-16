import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { SearchPipe } from '../../pipes/search.pipe';
import { NotificationService } from '../../services/notifications.service';
// import { RouterLink, RouterLinkActive } from '@angular/router';
// import { DownloadFormatPicker } from '../../components/download-format-picker/download-format-picker';

@Component({
  selector: 'app-learners-registered-per-cluster-sub-county',
  standalone: true,
  imports: [CommonModule, FormsModule, SearchPipe],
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
    subCounty: 'Nairobi',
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
    const { subCounty, cluster, institutionLevel, gender, grade, fromDate, toDate } = this.filter;
    const base = 'http://localhost:5215/api/Learners';
    const countyPath = encodeURIComponent(subCounty);
    const url = cluster === 'All'
      ? `${base}/subCounty/${countyPath}?report=true`
      : `${base}/cluster/subCounty/${countyPath}?clusterName=${encodeURIComponent(cluster)}&report=true`;

    //This is failing because it sees "All" as a cluster const url = `http://localhost:5215/api/Learners/cluster/subcounty/${encodeURIComponent(this.filter.subCounty)}?clusterName=${encodeURIComponent(clusterParam)}`;
    
    console.log(' Fetching learners from:', url);

   this.http.get<any[]>(url).subscribe({
      next: (res) => {
        const matches = (value: string | null, selected: string) =>
          selected === 'All' || value?.trim().toLowerCase() === selected.toLowerCase();
        this.learners = res.filter(learner => {
          const date = learner.createdAt?.slice(0, 10);
          return matches(learner.institutionLevel, institutionLevel)
            && matches(learner.subCounty, subCounty)
            && matches(learner.gender, gender)
            && matches(learner.grade, grade)
            && (!fromDate || date >= fromDate)
            && (!toDate || date <= toDate);
        }).map(learner => ({
          ...learner,
          indexNo: learner.knecAssessmentNumber,
          institution: learner.institutionName,
          sneStatus: learner.isSne ? 'Yes' : 'No',
          createdDate: learner.createdAt?.slice(0, 10),
          age: this.calculateAge(learner.dateOfBirth)
        }));
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to fetch learners', err);
        this.notification.showError('Failed to load learners.');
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