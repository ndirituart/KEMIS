import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { SignUp } from './sign-up';

describe('User registration', () => {
  const api = 'http://localhost:5215/api/User/';
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [SignUp],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
  });

  it('shows the signed-in user and county in the dashboard tile', () => {
    const token = localStorage.getItem('token');
    localStorage.setItem('token', 'test');
    try {
      const fixture = TestBed.createComponent(SignUp);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('form')).toBeTruthy();
      TestBed.inject(HttpTestingController).expectOne(api + 'me').flush({
        fullName: 'Test Director', role: 'County Director of Education (CDE)',
        county: 'Baringo', subCounty: 'Tiaty', institutionId: null,
      });
      fixture.detectChanges();
      const tile = fixture.nativeElement.querySelector('header .account-details').textContent;
      expect(tile).toContain('Test Director');
      expect(tile).toContain('CDE');
      expect(tile).toContain('Baringo');
      expect(tile).not.toContain('Tiaty');
    } finally {
      if (token === null) localStorage.removeItem('token');
      else localStorage.setItem('token', token);
    }
  });

  it('renders all five roles immediately without an API request', () => {
    const fixture = TestBed.createComponent(SignUp);
    fixture.detectChanges();
    TestBed.inject(HttpTestingController).expectNone(() => true);
    const select: HTMLSelectElement = fixture.nativeElement.querySelector('select[name="role"]');
    expect(Array.from(select.options, option => option.value)).toEqual([
      '',
      'Sub-County Director of Education (SCDE)',
      'Sub-County Quality Assurance and Standards Officer (SCQASO)',
      'IT Officer',
      'Teacher',
      'Deputy Principal',
    ]);
  });

  it('keeps the form available when the session expires', () => {
    const fixture = TestBed.createComponent(SignUp);
    const component = fixture.componentInstance;
    Object.assign(component.registerModel, {
      fullName: 'Test User', emailId: 'test@example.org', mobileNo: '0700000000',
      nationalId: '12345678', county: 'Baringo', subCounty: 'Tiaty', constituency: 'Tiaty',
      role: 'Teacher', password: 'Example1!', confirmPassword: 'Example1!',
    });
    component.onRegister(true);
    const request = TestBed.inject(HttpTestingController).expectOne(api + 'CreateNewUser');
    expect(request.request.body.role).toBe('Teacher');
    request.flush(null, { status: 401, statusText: 'Unauthorized' });
    fixture.detectChanges();
    expect(component.saving()).toBe(false);
    expect(fixture.nativeElement.querySelector('form')).toBeTruthy();
  });
});
