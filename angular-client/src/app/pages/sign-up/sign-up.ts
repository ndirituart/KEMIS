import { UserMenu } from '../../components/user-menu/user-menu';
import { dashboardPath } from '../../services/dashboard-path';
import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../services/notifications.service';

@Component({
  selector: 'app-sign-up',
  imports: [UserMenu, CommonModule, FormsModule, RouterLink],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css',
})
export class SignUp {


  private readonly notification = inject(NotificationService);
  private readonly router = inject(Router);
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:5215/api/User';
  readonly dashboard = dashboardPath(localStorage.getItem('userRole'), localStorage.getItem('institutionId')) ?? '/login';
  readonly roles = [
    'Sub-County Director of Education (SCDE)',
    'Sub-County Quality Assurance and Standards Officer (SCQASO)',
    'IT Officer',
    'Teacher',
    'Deputy Principal',
  ];
  readonly saving = signal(false);
  showPassword = false;
  showConfirmation = false;

  registerModel = {
    fullName: '',
    emailId: '',
    password: '',
    confirmPassword: '',
    mobileNo: '',
    role: '',
    nationalId: '',
    county: '',
    subCounty: '',
    constituency: '',
  };


  onRegister(valid: boolean | null) {
    if (this.saving()) return;
    const error = this.validateRegister();
    if (!valid || error) {
      this.notification.showError(error || 'Complete all required fields.');
      return;
    }

    this.saving.set(true);
    const { confirmPassword, ...payload } = this.registerModel;
    this.http.post(this.apiUrl + '/CreateNewUser', payload).subscribe({
      next: () => {
        this.notification.showSuccess('User created successfully.');
        this.router.navigateByUrl(this.dashboard);
      },
      error: err => {
        this.saving.set(false);
        if (err.status === 401 || err.status === 403) this.notification.showError('Please sign in again to create a user.');
        else this.notification.showError(err.error?.message || 'Unable to create the user. Please try again.');
      }
    });
  }

  countiesData = [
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
    county: 'Vihiga',
      capital: 'Mbale',
      code: 38, subCounty: ['Emuhaya', 'Hamisi', 'Luanda', 'Sabatia', 'Vihiga']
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

    availableSubCounty: string[] = [];

   onCountyChange() {
    const selected = this.countiesData.find(c => c.county === this.registerModel.county);
    if (selected) {
      this.availableSubCounty = selected.subCounty;
      this.registerModel.subCounty = '';
    } else {
      this.availableSubCounty = [];
      this.registerModel.subCounty = '';
    }
  }

   // --- Enforce Strict Registration Validation ---
  private validateRegister(): string | null {
    if (!this.registerModel.fullName || this.registerModel.fullName.length < 3) {
      return 'Full name must be at least 3 characters.';
    }
    if (!/\S+@\S+\.\S+/.test(this.registerModel.emailId)) {
      return 'Please enter a valid email address.';
    }
    if (!this.registerModel.mobileNo) {
      return 'Mobile Number is required.';
    }
    if (!this.registerModel.role) {
      return 'Please select a role.';
    }

    // Password Enforcement: Minimum 8 chars, letters, numbers, special character
    const pwd = this.registerModel.password;
    if (pwd.length < 8) {
      return 'Password must be at least 8 characters long.';
    }
    if (!/[a-zA-Z]/.test(pwd)) {
      return 'Password must contain at least one letter.';
    }
    if (!/[0-9]/.test(pwd)) {
      return 'Password must contain at least one number.';
    }
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pwd)) {
      return 'Password must contain at least one special character.';
    }
    if (this.registerModel.password !== this.registerModel.confirmPassword) {
      return 'Passwords do not match.';
    }

    return null;
  }

}
