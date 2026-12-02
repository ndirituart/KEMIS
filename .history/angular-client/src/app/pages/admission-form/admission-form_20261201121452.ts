import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { NotificationService } from '../../services/notifications.service';

@Component({
  selector: 'app-admission-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admission-form.html',
  styleUrl: './admission-form.css'
})
export class AdmissionForm implements OnInit {
  private http = inject(HttpClient);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);
  private notification = inject(NotificationService);

  currentStep: number = 1; // 1: Personal Information Student , 2: Guardian Information, 3: Review before Sending

  // Dynamic Options
  availableGrades: string[] = [];
  educationPathway: string = 'Age Based';
  boardingStatus: string = 'Day Scholar';

  // Form Data (Combined for final submission)
  formData: any = {
    // Personal
    grade: '',
    knecAssessmentNumber: '',
    firstName: '',
    middleName: '',
    lastName: '',
    learnerInterest: '',
    medicalCondition: '',
    religion: '',
    countryOfBirth: 'Kenya',
    countyOfBirth: '',
    subCountyOfBirth: '',
    locationOfBirth: '',
    gender: '',
    dateOfBirth: '',
    isOrphan: false,
    isSne: false,
    assistiveDeviceRequired: false,
    nationality: 'Kenyan',
    identificationDocumentType: '',
    birthCertificateNumber: '',
    // Parent
    parentFirstName: '',
    parentMiddleName: '',
    parentLastName: '',
    parentRelationship: '',
    parentIdType: '',
    parentNationalId: '',
    parentCountry: 'Kenya',
    parentMobileNo: '',
    parentEmailId: ''
  };

  
  ngOnInit() {
    this.loadSchoolConfig();
  }

  loadSchoolConfig() {
    const instId = localStorage.getItem('institutionId');
    if (!instId) {
      this.notification.showError('Institution ID not found. Please log in again.');
      return;
    }

    // Fetch school data to configure the form dynamically
    this.http.get<any>(`http://localhost:5215/api/BasicEducation/GetSchool/${instId}`).subscribe({
      next: (school) => {
        this.configureFormBasedOnSchool(school);
      },
      error: () => this.notification.showError('Failed to load school configuration.')
    });
  }

  configureFormBasedOnSchool(school: any) {
    // 1. Configure Grades based on School Level
    if (school.institutionLevel === 'Primary') {
      this.availableGrades = ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6'];
    } else if (school.institutionLevel === 'Junior School') {
      this.availableGrades = ['Grade 7', 'Grade 8', 'Grade 9'];
    } else if (school.institutionLevel === 'Secondary') {
      this.availableGrades = ['Grade 10', 'Grade 11', 'Grade 12'];
    } else if (school.institutionLevel === 'Pre-Primary') {
      this.availableGrades = ['PP1', 'PP2'];
    } else {
      // Comprehensive/Vocational
      this.availableGrades = ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
    }

    // 2. Configure Boarding Status
    if (school.accomodationType === 'Day') {
      this.boardingStatus = 'Day Scholar';
    } else if (school.accomodationType === 'Boarding') {
      this.boardingStatus = 'Boarder';
    } else {
      this.boardingStatus = 'Day or Boarder';
    }
  }

  nextStep() {
    if (this.currentStep < 3) {
      this.currentStep++;
    }
  }

  prevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  submitAdmission() {
    const instId = localStorage.getItem('institutionId');
    
    // Add school-level data to the payload
    const payload = {
      ...this.formData,
      institutionId: instId ? parseInt(instId) : 0,
      boardingStatus: this.boardingStatus,
      educationPathway: this.educationPathway
    };

    this.http.post('http://localhost:5215/api/Learners/CreateALearner', payload).subscribe({
      next: (res) => {
        this.notification.showSuccess('Learner admitted successfully!');
        this.router.navigate(['/learner-admission']); // Go back to the list
      },
      error: (err) => {
        this.notification.showError('Failed to admit learner. Check console for details.');
        console.error(err);
      }
    });
  }
}