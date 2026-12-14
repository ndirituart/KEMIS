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
  schoolDetails: any = null;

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


   // 1. Replacing static counties with array for county and subscounty
  countiesData =
    [
    {
      county: "Baringo",
      capital: "Kabarnet",
      code: 30,
      subCounty: [
        "Baringo central",
        "Baringo north",
        "Baringo south",
        "Eldama ravine",
        "Mogotio",
        "Tiaty"
      ]
    },
    {
      county: "Bomet",
      capital: "Bomet",
      code: 36,
      subCounty: [
        "Bomet central",
        "Bomet east",
        "Chepalungu",
        "Konoin",
        "Sotik"
      ]
    },
    {
      county: "Bungoma",
      capital: "Bungoma",
      code: 39,
      subCounty: [
        "Bumula",
        "Kabuchai",
        "Kanduyi",
        "Kimilil",
        "Mt Elgon",
        "Sirisia",
        "Tongaren",
        "Webuye east",
        "Webuye west"
      ]
    },
    {
      county: "Busia",
      capital: "Busia",
      code: 40,
      subCounty: [
        "Budalangi",
        "Butula",
        "Funyula",
        "Nambele",
        "Teso North",
        "Teso South"
      ]
    },
    {
      county: "Elgeyo-Marakwet",
      capital: "Iten",
      code: 28,
      subCounty: [
        "Keiyo north",
        "Keiyo south",
        "Marakwet east",
        "Marakwet west"
      ]
    },
    {
      county: "Embu",
      capital: "Embu",
      code: 14,
      subCounty: [
        "Manyatta",
        "Mbeere north",
        "Mbeere south",
        "Runyenjes"
      ]
    },
    {
      county: "Garissa",
      capital: "Garissa",
      code: 7,
      subCounty: [
        "Daadab",
        "Fafi",
        "Garissa",
        "Hulugho",
        "Ijara",
        "Lagdera balambala"
      ]
    },
    {
      county: "Homa Bay",
      capital: "Homa Bay",
      code: 43,
      subCounty: [
        "Homabay town",
        "Kabondo",
        "Karachwonyo",
        "Kasipul",
        "Mbita",
        "Ndhiwa",
        "Rangwe",
        "Suba"
      ]
    },
    {
      county: "Isiolo",
      capital: "Isiolo",
      code: 11,
      subCounty: [
        "Isiolo",
        "Garba tula",
        "Merit"
      ]
    },
    {
      county: "Kajiado",
      code: 34,
      subCounty: [
        "Isinya",
        "Kajiado Central",
        "Kajiado North",
        "Loitokitok",
        "Mashuuru"
      ]
    },
    {
      county: "Kakamega",
      capital: "Kakamega",
      code: 37,
      subCounty: [
        "Butere",
        "Kakamega central",
        "Kakamega east",
        "Kakamega north",
        "Kakamega south",
        "Khwisero",
        "Lugari",
        "Lukuyani",
        "Lurambi",
        "Matete",
        "Mumias",
        "Mutungu",
        "Navakholo"
      ]
    },
    {
      county: "Kericho",
      capital: "Kericho",
      code: 35,
      subCounty: [
        "Ainamoi",
        "Belgut",
        "Bureti",
        "Kipkelion east",
        "Kipkelion west",
        "Soin sigowet"
      ]
    },
    {
      county: "Kiambu",
      capital: "Kiambu",
      code: 22,
      subCounty: [
        "Gatundu north",
        "Gatundu south",
        "Githunguri",
        "Juja",
        "Kabete",
        "Kiambaa",
        "Kiambu",
        "Kikuyu",
        "Limuru",
        "Ruiru",
        "Thika town",
        "lari"
      ]
    },
    {
      county: "Kilifi",
      capital: "Kilifi",
      code: 3,
      subCounty: [
        "Genzw",
        "Kaloleni",
        "Kilifi north",
        "Kilifi south",
        "Magarini",
        "Malindi",
        "Rabai"
      ]
    },
    {
      county: "Kirinyaga",
      capital: "Kerugoya/Kutus",
      code: 20,
      subCounty: [
        "Kirinyaga central",
        "Kirinyaga east",
        "Kirinyaga west",
        "Mwea east",
        "Mwea west"
      ]
    },
    {
      county: "Kisii",
      capital: "Kisii",
      code: 45,
      subCounty: [
        'Etago',
        'Gucha',
        'Gucha South',
        'Kenyenya',
        'Kisii Central',
        'Kisii South ',
        'Kitutu Central',
        'Marani',
        'Masaba South',
        'Nyamache',
        'Sameta '
      ]
    },
    {
      county: "Kisumu",
      capital: "Kisumu",
      code: 42,
      subCounty: [
        "Kisumu central",
        "Kisumu east ",
        "Kisumu west",
        "Mohoroni",
        "Nyakach",
        "Nyando",
        "Seme"
      ]
    },
    {
      county: "Kitui",
      capital: "Kitui",
      code: 15,
      subCounty: [
        "Ikutha",
        "Katulani",
        "Kisasi",
        "Kitui central",
        "Kitui west ",
        "Lower yatta",
        "Matiyani",
        "Migwani",
        "Mutitu",
        "Mutomo",
        "Muumonikyusu",
        "Mwingi central",
        "Mwingi east",
        "Nzambani",
        "Tseikuru"
      ]
    },
    {
      county: "Kwale",
      capital: "Kwale",
      code: 2,
      subCounty: [
        "Kinango",
        "Lungalunga",
        "Msambweni",
        "Mutuga"
      ]
    },
    {
      county: "Laikipia",
      capital: "Rumuruti",
      code: 31,
      subCounty: [
        "Laikipia central",
        "Laikipia east",
        "Laikipia north",
        "Laikipia west ",
        "Nyahururu"
      ]
    },
    {
      county: "Lamu",
      capital: "Lamu",
      code: 5,
      subCounty: [
        "Lamu East",
        "Lamu West"
      ]
    },
    {
      county: "Machakos",
      capital: "Machakos",
      code: 16,
      subCounty: [
        "Kathiani",
        "Machakos town",
        "Masinga",
        "Matungulu",
        "Mavoko",
        "Mwala",
        "Yatta"
      ]
    },
    {
      county: "Makueni",
      capital: "Wote",
      code: 17,
      subCounty: [
        "Kaiti",
        "Kibwei west",
        "Kibwezi east",
        "Kilome",
        "Makueni",
        "Mbooni"
      ]
    },
    {
      county: "Mandera",
      capital: "Mandera",
      code: 9,
      subCounty: [
        "Banissa",
        "Lafey",
        "Mandera East",
        "Mandera North",
        "Mandera South",
        "Mandera West"
      ]
    },
    {
      county: "Marsabit",
      capital: "Marsabit",
      code: 10,
      subCounty: [
        "Laisamis",
        "Moyale",
        "North hor",
        "Saku"
      ]
    },
    {
      county: "Meru",
      capital: "Meru",
      code: 12,
      subCounty: [
        "Buuri",
        "Igembe central",
        "Igembe north",
        "Igembe south",
        "Imenti central",
        "Imenti north",
        "Imenti south",
        "Tigania east",
        "Tigania west"
      ]
    },
    {
      county: "Migori",
      capital: "Migori",
      code: 44,
      subCounty: [
        "Awendo",
        "Kuria east",
        "Kuria west",
        "Mabera",
        "Ntimaru",
        "Rongo",
        "Suna east",
        "Suna west",
        "Uriri"
      ]
    },
    {
      county: "Mombasa",
      capital: "Mombasa City",
      code: 1,
      subCounty: [
        "Changamwe",
        "Jomvu",
        "Kisauni",
        "Likoni",
        "Mvita",
        "Nyali"
      ]
    },
    {
      county: "Murang'a",
      capital: "Murang'a",
      code: 21,
      subCounty: [
        "Gatanga",
        "Kahuro",
        "Kandara",
        "Kangema",
        "Kigumo",
        "Kiharu",
        "Mathioya",
        "Murang’a south"
      ]
    },
    {
      county: "Nairobi",
      capital: "Nairobi City",
      code: 47,
      subCounty: [
        "Dagoretti North Sub County",
        "Dagoretti South Sub County ",
        "Embakasi Central Sub Count",
        "Embakasi Sub County",
        "Embakasi North Sub County ",
        "Embakasi South Sub County",
        "Embakasi West Sub County",
        "Kamukunji Sub County",
        "Kasarani Sub County ",
        "Kibra Sub County ",
        "Lang'ata Sub County ",
        "Makadara Sub County",
        "Mathare Sub County ",
        "Roysambu Sub County ",
        "Ruaraka Sub County ",
        "Starehe Sub County ",
        "Westlands Sub County "
      ]
    },
    {
      county: "Nakuru",
      capital: "Nakuru",
      code: 32,
      subCounty: [
        "Bahati",
        "Gilgil",
        "Kuresoi north",
        "Kuresoi south",
        "Molo",
        "Naivasha",
        "Nakuru town east",
        "Nakuru town west",
        "Njoro",
        "Rongai",
        "Subukia"
      ]
    },
    {
      county: "Nandi",
      capital: "Kapsabet",
      code: 29,
      subCounty: [
        "Aldai",
        "Chesumei",
        "Emgwen",
        "Mosop",
        "Namdi hills",
        "Tindiret"
      ]
    },
    {
      county: "Narok",
      capital: "Narok",
      code: 33,
      subCounty: [
        "Narok east",
        "Narok north",
        "Narok south",
        "Narok west",
        "Transmara east",
        "Transmara west"
      ]
    },
    {
      county: "Nyamira",
      capital: "Nyamira",
      code: 46,
      subCounty: [
        "Borabu",
        "Manga",
        "Masaba north",
        "Nyamira north",
        "Nyamira south"
      ]
    },
    {
      county: "Nyandarua",
      capital: "Ol Kalou",
      code: 18,
      subCounty: [
        "Kinangop",
        "Kipipiri",
        "Ndaragwa",
        "Ol Kalou",
        "Ol joro orok"
      ]
    },
    {
      county: "Nyeri",
      capital: "Nyeri",
      code: 19,
      subCounty: [
        "Kieni east",
        "Kieni west",
        "Mathira east",
        "Mathira west",
        "Mkurweni",
        "Nyeri town",
        "Othaya",
        "Tetu"
      ]
    },
    {
      county: "Samburu",
      capital: "Maralal",
      code: 25,
      subCounty: [
        "Samburu east",
        "Samburu north",
        "Samburu west"
      ]
    },
    {
      county: "Siaya",
      capital: "Siaya",
      code: 41,
      subCounty: [
        "Alego usonga",
        "Bondo",
        "Gem",
        "Rarieda",
        "Ugenya",
        "Unguja"
      ]
    },
    {
      county: "Taita-Taveta",
      capital: "Voi",
      code: 6,
      subCounty: [
        "Mwatate",
        "Taveta",
        "Voi",
        "Wundanyi"
      ]
    },
    {
      county: "Tana River",
      capital: "Hola",
      code: 4,
      subCounty: [
        "Bura",
        "Galole",
        "Garsen"
      ]
    },
    {
      county: "Tharaka-Nithi",
      capital: "Chuka",
      code: 13,
      subCounty: [
        "Chuka",
        "Igambangobe",
        "Maara",
        "Muthambi",
        "Tharak north",
        "Tharaka south"
      ]
    },
    {
      county: "Trans-Nzoia",
      capital: "Kitale",
      code: 26,
      subCounty: [
        "Cherangany",
        "Endebess",
        "Kiminini",
        "Kwanza",
        "Saboti"
      ]
    },
    {
      county: "Turkana",
      capital: "Lodwar",
      code: 23,
      subCounty: [
        "Loima",
        "Turkana central",
        "Turkana east",
        "Turkana north",
        "Turkana south"
      ]
    },
    {
      county: "Uasin Gishu",
      capital: "Eldoret",
      code: 27,
      subCounty: [
        "Ainabkoi",
        "Kapseret",
        "Kesses",
        "Moiben",
        "Soy",
        "Turbo"
      ]
    },

    {
    county: 'Nairobi',
      capital: 'Mbale',
      code: 38,
      subCounty: [

      ]
    },

    {
      county: "Wajir",
      capital: "Wajir",
      code: 8,
      subCounty: [
        "Eldas",
        "Tarbaj",
        "Wajir East",
        "Wajir North",
        "Wajir South",
        "Wajir West"
      ]
    },
    {
      county: "West Pokot",
      capital: "Kapenguria",
      code: 24,
      subCounty: [
        "Central Pokot",
        "North Pokot",
        "Pokot South",
        "West Pokot"
      ]
    }
    ];

  // 2. Variable to hold the subcounties for the selected birth county
  availableSubCountiesOfBirth: string[] = [];

  // 3. The change handler for the dropdown
  onCountyOfBirthChange() {
    const selectedCounty = this.formData.countyOfBirth;
    const countyData = this.countiesData.find(c => c.county === selectedCounty);

    if (countyData) {
      this.availableSubCountiesOfBirth = countyData.subCounty;
    } else {
      this.availableSubCountiesOfBirth = [];
    }

    // Reset the sub-county selection when the county changes
    this.formData.subCountyOfBirth = '';
  }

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

    this.schoolDetails = school;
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

 //3. Validation Logic

  validateAge(): string | null {
    if (!this.formData.dateOfBirth || !this.formData.grade) return null;

    const dob = new Date(this.formData.dateOfBirth);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
      age--;
    }

    //The child must be at least 3 years (PP1/2)
    if (age < 3) {
      return 'Learner must be at least 3 years old.';
    }

    // Again, I only put minimum lower age because repeaters exist,
    //  so the upper age is not strictly enforced. But we can add a warning if needed.
    const isJunior = ['Grade 7', 'Grade 8', 'Grade 9'].includes(this.formData.grade);
    const isSenior = ['Grade 10', 'Grade 11', 'Grade 12'].includes(this.formData.grade);
    
    // If they are in PP1/PP2 or Grade 1-6, the absolute minimum (3) applies, 
    // but usually Primary is 6+
    const isPrimary = this.formData.grade.includes('Grade');
    if (isPrimary && age < 6) {
      return `Learner must be at least 6 years old for ${this.formData.grade}.`;
    }
    //Kids in JSS are around 11-15, and in SSS around 15-18. So we can enforce minimums.
    if (isJunior && age < 11) {
      return `Learner must be at least 12 years old for ${this.formData.grade}.`;
    }
    if (isSenior && age < 14) {
      return `Learner must be at least 15 years old for ${this.formData.grade}.`;
    }
    
    // Optional: Strict Primary check, but I won't go by this.
    //  I assume a primary school also offers PP1 and PP2
    if (this.formData.grade.includes('Primary') && age < 6) {
       return 'Learner must be at least 6 years old for Primary school.';
    }

    return null;
  }

  validateGender(): string | null {
    if (!this.formData.gender || !this.schoolDetails) return null;

    const schoolType = this.schoolDetails.institutionType; // e.g., 'Boys School', 'Girls School', 'Mixed School'

    if (schoolType === 'Boys School' && this.formData.gender === 'Female') {
      return 'This is a Boys School. You cannot enroll a female learner.';
    }

    if (schoolType === 'Girls School' && this.formData.gender === 'Male') {
      return 'This is a Girls School. You cannot enroll a male learner.';
    }

    return null;
  }


  nextStep() {
    if (this.currentStep === 1) {
      // Enforces Age Check and Gender Check before moving to Guardian Information
      const ageError = this.validateAge();
      if (ageError) {
        this.notification.showError(ageError);
        return;
      }

      const genderError = this.validateGender();
      if (genderError) {
        this.notification.showError(genderError);
        return;
      }
    }

    if (this.currentStep < 3) {
      this.currentStep++;
    }
  }

  prevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

    // Add these to your formData object
  selectedPhoto: File | null = null;
  selectedCert: File | null = null;
  selectedParentId: File | null = null;

  onFileSelected(event: any, type: 'photo' | 'cert' | 'parentId') {
    const file: File = event.target.files[0];
    if (!file) return;

    if (type === 'photo' && (file.type === 'image/jpeg' || file.type === 'image/png')) {
      this.selectedPhoto = file;
    } else if ((type === 'cert' || type === 'parentId') && file.type === 'application/pdf') {
      if (type === 'cert') this.selectedCert = file;
      if (type === 'parentId') this.selectedParentId = file;
    } else {
      this.notification.showError('Invalid file type selected.');
    }
  }


  //Had to update the subission function to also take the PDF and PNG uploads
  submitAdmission() {
     // Enforce Sex and Age
     const ageError = this.validateAge();
    if (ageError) return this.notification.showError(ageError);

    const genderError = this.validateGender();
    if (genderError) return this.notification.showError(genderError);
    const instId = localStorage.getItem('institutionId');
    if (!instId || !/^[1-9]\d*$/.test(instId)) {
      this.notification.showError('Institution ID not found. Please log in again.');
      return;
    }

    // 1. Create FormData
    const formData = new FormData();

    // 2. Append all text fields
    formData.append('institutionId', instId);
    formData.append('firstName', this.formData.firstName);
    formData.append('middleName', this.formData.middleName || '');
    formData.append('lastName', this.formData.lastName);
    formData.append('knecAssessmentNumber', this.formData.knecAssessmentNumber || '');
    formData.append('countyOfBirth', this.formData.countyOfBirth || '');
    formData.append('subCountyOfBirth', this.formData.subCountyOfBirth || '');
    formData.append('locationOfBirth', this.formData.locationOfBirth || '');
    formData.append('gender', this.formData.gender || '');
    formData.append('dateOfBirth', this.formData.dateOfBirth || '');
    formData.append('isOrphan', String(this.formData.isOrphan));
    formData.append('isSne', String(this.formData.isSne));
    formData.append('grade', this.formData.grade || '');
    formData.append('identificationDocumentType', this.formData.identificationDocumentType || '');
    formData.append('birthCertificateNumber', this.formData.birthCertificateNumber || '');

    // Parent Details
    formData.append('parentFirstName', this.formData.parentFirstName || '');
    formData.append('parentLastName', this.formData.parentLastName || '');
    formData.append('parentRelationship', this.formData.parentRelationship || '');
    formData.append('parentNationalId', this.formData.parentNationalId || '');
    formData.append('parentMobileNo', this.formData.parentMobileNo || '');
    formData.append('parentEmailId', this.formData.parentEmailId || '');

    // 3. Append the Files
    if (this.selectedPhoto) formData.append('studentPhoto', this.selectedPhoto);
    if (this.selectedCert) formData.append('studentBirthCert', this.selectedCert);
    if (this.selectedParentId) formData.append('parentIdFile', this.selectedParentId);

    // 4. Post to API
    this.http.post<{ learner?: { uli?: string } }>('http://localhost:5215/api/Learners/CreateALearner', formData).subscribe({
      next: (response) => {
        const uli = response.learner?.uli;
        if (uli) {
          this.notification.showSuccess(`Learner admitted successfully! ULI: ${uli}`, 10000);
        } else {
          this.notification.showError('Learner admitted, but the API did not return the ULI.');
        }
        this.router.navigate(['/learner-admission']);
      },
      error: (err) => {
        let message = `Failed to admit learner (HTTP ${err.status}).`;
        if (err.status === 0) {
          message = 'Could not reach the admissions API.';
        } else if (err.status === 404 && err.error === 'Institution not found.') {
          message = 'Your institution was not found. Please check your school account.';
        } else if (err.status === 400) {
          message = 'The admissions API rejected the form. Check the submitted details.';
        }
        this.notification.showError(message);
      }
    });
  }

}
