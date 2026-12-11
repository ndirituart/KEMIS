import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { UserMenu } from '../../components/user-menu/user-menu';

@Component({
  selector: 'app-change-password',
  imports: [FormsModule, UserMenu],
  templateUrl: './change-password.html',
  styles: `
    main { max-width: 30rem; margin: 2rem auto; padding: 0 1rem; }
    form, label { display: grid; gap: .5rem; }
    form { gap: 1rem; }
    form button { justify-self: start; }
  `,
})
export class ChangePassword {
  private readonly http = inject(HttpClient);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly saved = signal(false);
  currentPassword = '';
  newPassword = '';
  confirmation = '';

  save(form: NgForm): void {
    if (form.invalid || this.busy()) return;
    this.saved.set(false);
    this.error.set('');
    if (this.newPassword !== this.confirmation) {
      this.error.set('The new passwords do not match.');
      return;
    }

    this.busy.set(true);
    this.http.put<void>('http://localhost:5215/api/User/me/password', {
      currentPassword: this.currentPassword,
      newPassword: this.newPassword,
    }).subscribe({
      next: () => {
        form.resetForm({ currentPassword: '', newPassword: '', confirmation: '' });
        this.saved.set(true);
        this.busy.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.error.set(error.status === 401
          ? 'Please log in to change your password.'
          : error.error?.message || 'Could not change your password. Try again.');
        this.busy.set(false);
      },
    });
  }
}
