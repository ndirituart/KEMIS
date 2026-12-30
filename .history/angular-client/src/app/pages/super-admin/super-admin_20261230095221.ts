import { Component, OnInit, AfterViewInit, inject, ElementRef, ViewChild } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';
import * as L from 'leaflet';
import { UserMenu } from '../../components/user-menu/user-menu';

Chart.register(...registerables);

interface User {
  userId: number;
  fullName: string;
  role: string;
}

interface School {
  institutionId: number;
  institutionName: string;
  county: string;
  subCounty: string;
  institutionLevel: string;
  longitude: number | null;
  latitude: number | null;
}

interface Learner {
  learnerId: number;
  firstName: string;
  lastName: string;
  county: string;
  subCounty: string;
}

interface Transfer {
  transferId: number;
  learnerId: number;
  fromInstitutionId: number;
  toInstitutionId: number;
  status: string;
}

@Component({
  selector: 'app-super-admin',
  standalone: true,
  imports: [CommonModule, RouterLink, UserMenu],
  templateUrl: './super-admin.html',
  styleUrls: ['./super-admin.css']
})
export class SuperAdmin implements OnInit, AfterViewInit {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5215/api';

  userCount = 0;
  schoolCount = 0;
  learnerCount = 0;
  transferCount = 0;

  private schools: School[] = [];
  private map: L.Map | null = null;
  private chart: Chart | null = null;

  @ViewChild('kenyaMap') mapContainer!: ElementRef;

  ngOnInit(): void {
    this.loadCounts();
  }

  ngAfterViewInit(): void {
    // Delay map init slightly so container has dimensions
    setTimeout(() => this.initMap(), 100);
  }

  // ---- Fetch counts from all 4 APIs ----

  private loadCounts(): void {
    this.http.get<User[]>(`${this.apiUrl}/User/GetUsers`).subscribe({
      next: (users) => (this.userCount = users.length),
      error: (err) => console.error('Failed to load users', err)
    });

    this.http.get<School[]>(`${this.apiUrl}/BasicEducation/GetSchools`).subscribe({
      next: (schools) => {
        this.schoolCount = schools.length;
        this.schools = schools;
        this.renderMap();
        this.renderBarChart();
      },
      error: (err) => console.error('Failed to load schools', err)
    });

    this.http.get<Learner[]>(`${this.apiUrl}/Learners`).subscribe({
      next: (learners) => (this.learnerCount = learners.length),
      error: (err) => console.error('Failed to load learners', err)
    });

    this.http.get<Transfer[]>(`${this.apiUrl}/LearnerTransfers`).subscribe({
      next: (transfers) => (this.transferCount = transfers.length),
      error: (err) => console.error('Failed to load transfers', err)
    });
  }

  // ---- Map initialization ----

  private initMap(): void {
    if (!this.mapContainer?.nativeElement) return;

    this.map = L.map('kenyaMap').setView([-0.0236, 37.9062], 6);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(this.map);

    this.renderMap();
  }

  private renderMap(): void {
    if (!this.map || this.schools.length === 0) return;

    // Remove previous markers if any
    this.map.eachLayer((layer: any) => {
      if (layer instanceof L.CircleMarker) {
        this.map!.removeLayer(layer);
      }
    });

    // Plot each school with valid coordinates
    this.schools.forEach((school) => {
      if (school.latitude == null || school.longitude == null) return;

      L.circleMarker([school.latitude, school.longitude], {
        radius: 5,
        fillColor: '#00b4d8',
        color: '#0077b6',
        weight: 1,
        opacity: 0.9,
        fillOpacity: 0.7
      })
        .bindPopup(`<strong>${school.institutionName}</strong><br>${school.county}, ${school.subCounty}<br>${school.institutionLevel}`)
        .addTo(this.map!);
    });
  }

  // ---- Bar Chart ----

  private renderBarChart(): void {
    const canvas = document.getElementById('schoolCategoryChart') as HTMLCanvasElement;
    if (!canvas) return;

    const categories = [
      'Pre-Primary School',
      'Primary School',
      'Junior School',
      'Senior School',
      'Comprehensive School'
    ];

    const counts = categories.map((cat) =>
      this.schools.filter((s) => s.institutionLevel === cat).length
    );

    if (this.chart) this.chart.destroy();

    this.chart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: categories,
        datasets: [
          {
            label: 'Number of Schools',
            data: counts,
            backgroundColor: [
              '#00b4d8',
              '#0096c7',
              '#0077b6',
              '#023e8a',
              '#48cae4'
            ],
            borderColor: '#ffffff',
            borderWidth: 1
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx: any) => ` ${ctx.parsed.y} schools`
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { stepSize: 1 }
          },
          x: {
            ticks: { maxRotation: 45, minRotation: 30 }
          }
        }
      }
    });
  }
}
