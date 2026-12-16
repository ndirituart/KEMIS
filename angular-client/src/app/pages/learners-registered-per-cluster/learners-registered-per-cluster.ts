import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { SearchPipe } from '../../pipes/search.pipe';
import { NotificationService } from '../../services/notifications.service';

@Component({
  selector: 'app-learners-registered-per-cluster',
  standalone: true,
  imports: [CommonModule, FormsModule, SearchPipe],
  templateUrl: './learners-registered-per-cluster.html',
  styleUrl: './learners-registered-per-cluster.css'
})
export class LearnersRegisteredPerCluster implements OnInit {
  private http = inject(HttpClient);
  private cdr = inject(ChangeDetectorRef);
  private notification = inject(NotificationService);

  // --- Filter Options ---
  institutionLevels = ['All', 'Pre-Primary', 'Primary', 'Junior School', 'Pre-Vocational', 'Vocational'];
  clusters = ['All', 'Cluster 1', 'Cluster 2', 'Cluster 3', 'Cluster 4', 'Private'];
  genders = ['All', 'Male', 'Female'];
  grades = ['All', 'PP1', 'PP2', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];


  availableSubCounties: string[] = [];

  // --- Filter Model ---
  filter = {
    institutionLevel: 'All',
    cluster: 'All',
    fromDate: '',
    toDate: '',
    county: 'Nairobi', // My default county is Nairobi
    subCounty: 'All',
    gender: 'All',
    grade: 'All',
    };

  tableSearch = '';
  learners: any[] = [];


  //Dynamic County and Sub County data depending on logged in CDE
  countiesData = [
    { county: "Baringo", subCounty: ["Baringo central", "Baringo north", "Baringo south", "Eldama ravine", "Mogotio", "Tiaty"] },
    { county: "Bomet", subCounty: ["Bomet central", "Bomet east", "Chepalungu", "Konoin", "Sotik"] },
    { county: "Bungoma", subCounty: ["Bumula", "Kabuchai", "Kanduyi", "Kimilil", "Mt Elgon", "Sirisia", "Tongaren", "Webuye east", "Webuye west"] },
    { county: "Busia", subCounty: ["Budalangi", "Butula", "Funyula", "Nambele", "Teso North", "Teso South"] },
    { county: "Elgeyo-Marakwet", subCounty: ["Keiyo north", "Keiyo south", "Marakwet east", "Marakwet west"] },
    { county: "Embu", subCounty: ["Manyatta", "Mbeere north", "Mbeere south", "Runyenjes"] },
    { county: "Garissa", subCounty: ["Daadab", "Fafi", "Garissa", "Hulugho", "Ijara", "Lagdera balambala"] },
    { county: "Homa Bay", subCounty: ["Homabay town", "Kabondo", "Karachwonyo", "Kasipul", "Mbita", "Ndhiwa", "Rangwe", "Suba"] },
    { county: "Isiolo", subCounty: ["Isiolo", "Garba tula", "Merit"] },
    { county: "Kajiado", subCounty: ["Isinya", "Kajiado Central", "Kajiado North", "Loitokitok", "Mashuuru"] },
    { county: "Kakamega", subCounty: ["Butere", "Kakamega central", "Kakamega east", "Kakamega north", "Kakamega south", "Khwisero", "Lugari", "Lukuyani", "Lurambi", "Matete", "Mumias", "Mutungu", "Navakholo"] },
    { county: "Kericho", subCounty: ["Ainamoi", "Belgut", "Bureti", "Kipkelion east", "Kipkelion west", "Soin sigowet"] },
    { county: "Kiambu", subCounty: ["Gatundu north", "Gatundu south", "Githunguri", "Juja", "Kabete", "Kiambaa", "Kiambu", "Kikuyu", "Limuru", "Ruiru", "Thika town", "lari"] },
    { county: "Kilifi", subCounty: ["Genzw", "Kaloleni", "Kilifi north", "Kilifi south", "Magarini", "Malindi", "Rabai"] },
    { county: "Kirinyaga", subCounty: ["Kirinyaga central", "Kirinyaga east", "Kirinyaga west", "Mwea east", "Mwea west"] },
    { county: "Kisii", subCounty: ["Etago", "Gucha", "Gucha South", "Kenyenya", "Kisii Central", "Kisii South", "Kitutu Central", "Marani", "Masaba South", "Nyamache", "Sameta"] },
    { county: "Kisumu", subCounty: ["Kisumu central", "Kisumu east", "Kisumu west", "Mohoroni", "Nyakach", "Nyando", "Seme"] },
    { county: "Kitui", subCounty: ["Ikutha", "Katulani", "Kisasi", "Kitui central", "Kitui west", "Lower yatta", "Matiyani", "Migwani", "Mutitu", "Mutomo", "Muumonikyusu", "Mwingi central", "Mwingi east", "Nzambani", "Tseikuru"] },
    { county: "Kwale", subCounty: ["Kinango", "Lungalunga", "Msambweni", "Mutuga"] },
    { county: "Laikipia", subCounty: ["Laikipia central", "Laikipia east", "Laikipia north", "Laikipia west", "Nyahururu"] },
    { county: "Lamu", subCounty: ["Lamu East", "Lamu West"] },
    { county: "Machakos", subCounty: ["Kathiani", "Machakos town", "Masinga", "Matungulu", "Mavoko", "Mwala", "Yatta"] },
    { county: "Makueni", subCounty: ["Kaiti", "Kibwei west", "Kibwezi east", "Kilome", "Makueni", "Mbooni"] },
    { county: "Mandera", subCounty: ["Banissa", "Lafey", "Mandera East", "Mandera North", "Mandera South", "Mandera West"] },
    { county: "Marsabit", subCounty: ["Laisamis", "Moyale", "North hor", "Saku"] },
    { county: "Meru", subCounty: ["Buuri", "Igembe central", "Igembe north", "Igembe south", "Imenti central", "Imenti north", "Imenti south", "Tigania east", "Tigania west"] },
    { county: "Migori", subCounty: ["Awendo", "Kuria east", "Kuria west", "Mabera", "Ntimaru", "Rongo", "Suna east", "Suna west", "Uriri"] },
    { county: "Mombasa", subCounty: ["Changamwe", "Jomvu", "Kisauni", "Likoni", "Mvita", "Nyali"] },
    { county: "Murang'a", subCounty: ["Gatanga", "Kahuro", "Kandara", "Kangema", "Kigumo", "Kiharu", "Mathioya", "Murang’a south"] },
    { county: "Nairobi", subCounty: ["Dagoretti North Sub County", "Dagoretti South Sub County", "Embakasi Central Sub Count", "Embakasi Sub County", "Embakasi North Sub County", "Embakasi South Sub County", "Embakasi West Sub County", "Kamukunji Sub County", "Kasarani Sub County", "Kibra Sub County", "Lang'ata Sub County", "Makadara Sub County", "Mathare Sub County", "Roysambu Sub County", "Ruaraka Sub County", "Starehe Sub County", "Westlands Sub County"] },
    { county: "Nakuru", subCounty: ["Bahati", "Gilgil", "Kuresoi north", "Kuresoi south", "Molo", "Naivasha", "Nakuru town east", "Nakuru town west", "Njoro", "Rongai", "Subukia"] },
    { county: "Nandi", subCounty: ["Aldai", "Chesumei", "Emgwen", "Mosop", "Namdi hills", "Tindiret"] },
    { county: "Narok", subCounty: ["Narok east", "Narok north", "Narok south", "Narok west", "Transmara east", "Transmara west"] },
    { county: "Nyamira", subCounty: ["Borabu", "Manga", "Masaba north", "Nyamira north", "Nyamira south"] },
    { county: "Nyandarua", subCounty: ["Kinangop", "Kipipiri", "Ndaragwa", "Ol Kalou", "Ol joro orok"] },
    { county: "Nyeri", subCounty: ["Kieni east", "Kieni west", "Mathira east", "Mathira west", "Mkurweni", "Nyeri town", "Othaya", "Tetu"] },
    { county: "Samburu", subCounty: ["Samburu east", "Samburu north", "Samburu west"] },
    { county: "Siaya", subCounty: ["Alego usonga", "Bondo", "Gem", "Rarieda", "Ugenya", "Unguja"] },
    { county: "Taita-Taveta", subCounty: ["Mwatate", "Taveta", "Voi", "Wundanyi"] },
    { county: "Tana River", subCounty: ["Bura", "Galole", "Garsen"] },
    { county: "Tharaka-Nithi", subCounty: ["Chuka", "Igambangobe", "Maara", "Muthambi", "Tharak north", "Tharaka south"] },
    { county: "Trans-Nzoia", subCounty: ["Cherangany", "Endebess", "Kiminini", "Kwanza", "Saboti"] },
    { county: "Turkana", subCounty: ["Loima", "Turkana central", "Turkana east", "Turkana north", "Turkana south"] },
    { county: "Uasin Gishu", subCounty: ["Ainabkoi", "Kapseret", "Kesses", "Moiben", "Soy", "Turbo"] },
    { county: "Wajir", subCounty: ["Eldas", "Tarbaj", "Wajir East", "Wajir North", "Wajir South", "Wajir West"] },
    { county: "West Pokot", subCounty: ["Central Pokot", "North Pokot", "Pokot South", "West Pokot"] }
  ];

download: any;

  ngOnInit() {
    this.filter.county = localStorage.getItem('county')?.trim() || this.filter.county;
    this.onCountyChange();
    this.fetchLearners();
  }

  // Updates the available subcounties when the County changes
  onCountyChange() {
    const selected = this.countiesData.find(c => c.county === this.filter.county);
    if (selected) {
      this.availableSubCounties = ['All', ...selected.subCounty];
    } else {
      this.availableSubCounties = ['All'];
    }
    this.filter.subCounty = 'All'; // Reset subcounty when county changes
  }
  fetchLearners() {
    const { county, cluster, institutionLevel, subCounty, gender, grade, fromDate, toDate } = this.filter;
    const base = 'http://localhost:5215/api/Learners';
    const countyPath = encodeURIComponent(county);
    const url = cluster === 'All'
      ? `${base}/county/${countyPath}?report=true`
      : `${base}/cluster/county/${countyPath}?clusterName=${encodeURIComponent(cluster)}&report=true`;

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
    this.fetchLearners();
  }
}
