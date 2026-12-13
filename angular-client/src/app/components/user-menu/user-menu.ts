import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { dashboardPath } from '../../services/dashboard-path';

interface MenuProfile {
  fullName: string;
  role: string;
  institutionId: number | null;
  county?: string;
  subCounty?: string;
}

@Component({
  selector: 'app-user-menu',
  imports: [RouterLink, RouterLinkActive],
  host: { '(document:click)': 'closeOutside($event)' },
  templateUrl: './user-menu.html',
  styleUrl: './user-menu.css',
})
export class UserMenu {
  private readonly router = inject(Router);
  private readonly http = inject(HttpClient);
  private readonly element = inject(ElementRef<HTMLElement>);
  readonly showLocation = input(false);
  readonly location = signal('');
  readonly open = signal(false);
  readonly signedIn = !!localStorage.getItem('token');  //The JWT Authentication Token
  private readonly role = signal(localStorage.getItem('userRole'));  //The user role is key because it affects routing after login
  readonly label = signal('My account');
  readonly roleLabel = computed(() => {
    const role = this.role();
    return role?.match(/\(([^()]+)\)$/)?.[1] ?? role;
  });
  readonly dashboard = dashboardPath(this.role(), localStorage.getItem('institutionId'));

  constructor() {
    if (!this.signedIn) return;

    this.http.get<MenuProfile>('http://localhost:5215/api/User/me').subscribe({
      next: profile => {
        this.label.set(profile.fullName || 'My account');
        this.role.set(profile.role);
        const county = profile.county?.trim();
        const subCounty = profile.subCounty?.trim();
        this.location.set(this.roleLabel() === 'CDE' ? county || '' : [subCounty, county].filter(Boolean).join(', '));
        const schoolUser = ['HOI', 'Teacher', 'IT Officer', 'Deputy Principal'].includes(this.roleLabel() ?? '');
        if (profile.institutionId != null && (this.roleLabel() === 'HOI' || (this.showLocation() && schoolUser))) {
          this.http.get<{ institutionName: string }>(
            `http://localhost:5215/api/BasicEducation/GetSchool/${profile.institutionId}`,
          ).subscribe({
            next: school => {
              if (!school.institutionName) return;
              if (this.showLocation()) this.location.set(school.institutionName);
              else this.label.set(school.institutionName);
            },
            error: () => { /* Keep the account name if institution details are unavailable. */ },
          });
        }
      },
      error: () => { /* The menu remains available if profile details fail to load. */ },
    });
  }

  closeOutside(event: MouseEvent): void {
    if (this.open() && event.target instanceof Node && !this.element.nativeElement.contains(event.target)) {
      this.open.set(false);
    }
  }

  logout(): void {
    for (const key of ['token', 'userRole', 'userId', 'institutionId', 'user_session']) {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    }
    this.open.set(false);
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}
