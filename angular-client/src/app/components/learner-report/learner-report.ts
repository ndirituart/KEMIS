import { Component, computed, DestroyRef, inject, input, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subscription } from 'rxjs';
import { DownloadFormatPicker } from '../download-format-picker/download-format-picker';

type Report = 'county' | 'subCounty' | 'clusterCounty' | 'clusterSubCounty' | 'orphans';
interface Learner {
  learnerId: number;
  uli: string;
  knecAssessmentNumber?: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  institutionName: string;
  grade?: string;
  gender?: string;
  isSne: boolean;
  assistiveDeviceType?: string;
  dateOfBirth?: string;
  createdAt: string;
  institutionLevel?: string;
  constituency?: string;
  subCounty: string;
  cluster?: string;
}

const api = 'http://localhost:5215/api/';
const defaults = { gender: 'All', grade: 'All', level: 'All', subCounty: 'All', cluster: 'All', from: '', to: '' };

function age(dob?: string): string {
  if (!dob) return '';
  const birth = new Date(dob);
  const today = new Date();
  if (isNaN(birth.getTime()) || birth > today) return '';
  const birthdayPending = today.getMonth() < birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate());
  return String(today.getFullYear() - birth.getFullYear() - Number(birthdayPending));
}

@Component({
  selector: 'app-learner-report',
  imports: [FormsModule, DownloadFormatPicker],
  templateUrl: './learner-report.html',
  styleUrl: './learner-report.css'
})
export class LearnerReport implements OnInit {
  readonly mode = input.required<Report>();
  readonly isCluster = computed(() => this.mode().startsWith('cluster'));
  readonly isCounty = computed(() => ['county', 'clusterCounty'].includes(this.mode()));
  private readonly http = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);
  private request?: Subscription;
  county = '';
  subCounty = '';
  filter = { ...defaults };
  readonly applied = signal({ ...defaults });
  readonly loading = signal(true);
  readonly error = signal('');
  readonly search = signal('');
  readonly page = signal(1);
  readonly pageSize = 25;
  readonly records = signal<Learner[]>([]);
  clusters = ['All', 'Cluster 1', 'Cluster 2', 'Cluster 3', 'Cluster 4', 'Private', 'Unclassified'];
  subCounties = ['All'];
  levels = ['All'];
  grades = ['All'];

  readonly headers = computed(() => ['S. No', 'ULI', 'KNEC Assessment Number', 'First Name',
    'Middle Name', 'Last Name', 'Institution', ...(this.isCluster() ? ['Cluster'] : []),
    'Sub County', 'Grade', 'Gender', 'SNE Status', 'Assistive Device Type', 'Age', 'Created Date', 'Constituency']);

  readonly rows = computed(() => {
    const f = this.applied();
    return this.records().filter(l => {
      const day = l.createdAt?.slice(0, 10);
      return (f.grade === 'All' || l.grade === f.grade) &&
        (f.gender === 'All' || l.gender?.toLowerCase() === f.gender.toLowerCase()) &&
        (f.level === 'All' || l.institutionLevel === f.level) &&
        (f.subCounty === 'All' || l.subCounty === f.subCounty) &&
        (!f.from || day >= f.from) && (!f.to || day <= f.to);
    }).map(l => [l.uli, l.knecAssessmentNumber, l.firstName, l.middleName, l.lastName,
      l.institutionName, ...(this.isCluster() ? [l.cluster] : []), l.subCounty, l.grade, l.gender,
      l.isSne ? 'Yes' : 'No', l.assistiveDeviceType, age(l.dateOfBirth), l.createdAt?.slice(0, 10), l.constituency]
      .map(value => value ?? ''));
  });

  readonly matches = computed(() => {
    const term = this.search().trim().toLowerCase();
    return term ? this.rows().filter(row => row.filter(Boolean).join(' ').toLowerCase().includes(term)) : this.rows();
  });
  readonly offset = computed(() => (this.page() - 1) * this.pageSize);
  readonly visible = computed(() => this.matches().slice(this.offset(), this.offset() + this.pageSize));
  readonly pageCount = computed(() => Math.ceil(this.matches().length / this.pageSize));

  ngOnInit() {
    const scope = this.isCounty() ? 'county' : 'sub-county';
    this.http.get<{county: string; subCounty?: string}>(api + scope + '-education/profile')
      .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: profile => {
          this.county = profile.county;
          this.subCounty = profile.subCounty ?? '';
          this.onSearch();
        },
        error: () => this.fail('Could not load your education profile.')
      });
  }

  onSearch() {
    const area = this.isCounty() ? this.county : this.subCounty;
    if (!area) return this.fail('No location assigned to your profile.');
    const filters = { ...this.filter };
    const byCluster = this.isCluster() && filters.cluster !== 'All';
    const path = (byCluster ? 'cluster/' : '') + (this.isCounty() ? 'county/' : 'subCounty/') +
      encodeURIComponent(area) + (this.mode() === 'orphans' ? '/orphans' : '');
    this.request?.unsubscribe();
    this.loading.set(true);
    this.error.set('');
    this.records.set([]);
    this.page.set(1);
    this.request = this.http.get<Learner[]>(api + 'Learners/' + path, {
      params: byCluster ? { clusterName: filters.cluster, report: true } : { report: true }
    }).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: learners => {
        const options = (values: (string | undefined)[]) =>
          ['All', ...new Set(values.filter((v): v is string => !!v && v !== 'All').sort())];
        if (!byCluster) {
          this.subCounties = options(learners.map(l => l.subCounty));
          this.levels = options(learners.map(l => l.institutionLevel));
          this.grades = options(learners.map(l => l.grade));
          this.clusters = options([...this.clusters, ...learners.map(l => l.cluster)]);
        }
        this.applied.set(filters);
        this.records.set(learners);
        this.loading.set(false);
      },
      error: () => this.fail('Could not load learners. Please try again.')
    });
  }

  private fail(message: string) {
    this.error.set(message);
    this.loading.set(false);
  }

  download(picker: DownloadFormatPicker) {
    const data = this.matches().map((row, i) => [String(i + 1), ...row]);
    picker.openRows(this.headers(), data, 'Learners_' + this.mode());
  }
}
