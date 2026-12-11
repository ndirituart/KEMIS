import { UserMenu } from '../../components/user-menu/user-menu';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface ProfileContact {
  fullName: string;
  emailId: string;
  mobileNo: string;
}

interface Profile extends ProfileContact {
  userId: number;
  role: string;
  nationalId: string;
  county: string;
  subCounty: string;
  constituency: string;
  institutionId: number | null;
  status: string;
  createdDate: string;
  updatedAt: string | null;
  deletedAt: string | null;
}

@Component({
  selector: 'app-user-profile',
  imports: [UserMenu, FormsModule],
  templateUrl: './user-profile.html',
  styles: `
    :host { display: block; max-width: 46rem; margin: 2rem auto; padding: 0 1rem; }
    dl { display: grid; grid-template-columns: minmax(7rem, 1fr) 2fr; gap: .5rem 1rem; }
    dd { margin: 0; overflow-wrap: anywhere; }
    form { display: grid; gap: .8rem; }
    label { display: grid; gap: .25rem; }
    .actions { display: flex; gap: .5rem; }
  `,
})
export class UserProfile {
  private readonly http = inject(HttpClient);
  private readonly url = 'http://localhost:5215/api/User/me';
  readonly profile = signal<Profile | null>(null);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly saved = signal(false);
  draft: ProfileContact | null = null;

  constructor() {
    this.load();
  }

  load(): void {
    this.busy.set(true);
    this.error.set('');
    this.http.get<Profile>(this.url).subscribe({
      next: profile => {
        this.profile.set(profile);
        this.busy.set(false);
      },
      error: error => this.handleError(error, 'Could not load your profile.'),
    });
  }

  edit(profile: Profile): void {
    const { fullName, emailId, mobileNo } = profile;
    this.draft = { fullName, emailId, mobileNo };
    this.saved.set(false);
  }

  save(draft: ProfileContact): void {
    if (this.busy()) return;
    this.busy.set(true);
    this.error.set('');
    this.http.put<Profile>(this.url, draft).subscribe({
      next: profile => {
        this.profile.set(profile);
        this.draft = null;
        this.saved.set(true);
        this.busy.set(false);
      },
      error: error => this.handleError(error, 'Could not save your profile. Check your details and try again.'),
    });
  }

  private handleError(error: HttpErrorResponse, fallback: string): void {
    this.busy.set(false);
    this.error.set(error.status === 401
      ? 'Please log in to access your profile.'
      : error.error?.message || fallback);
  }
}
