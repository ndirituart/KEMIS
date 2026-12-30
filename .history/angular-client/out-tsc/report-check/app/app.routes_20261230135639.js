import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { SignUp } from './pages/sign-up/sign-up';
import { Aboutus } from './pages/aboutus/aboutus';
import { Systemmodules } from './pages/systemmodules/systemmodules';
import { Resources } from './pages/resources/resources';
import { Support } from './pages/support/support';
import { Faqs } from './pages/faqs/faqs';
import { InstitutionOnboardingComponent } from './pages/institution-onboarding/institution-onboarding';
import { BasicEducation } from './pages/basic-education/basic-education';
import { Tvet } from './pages/tvet/tvet';
import { HigherEducation } from './pages/higher-education/higher-education';
import { ChangePassword } from './pages/change-password/change-password';
import { UserProfile } from './pages/user-profile/user-profile';
import { SchoolDashboard } from './pages/school-dashboard/school-dashboard';
//1. System User HOI and their child routes
import { HeadOfInstitution } from './pages/head-of-institution/head-of-institution';
import { LearnersInstitution } from './pages/learners-institution/learners-institution';
import { LearnerAdmission } from './pages/learner-admission/learner-admission';
import { AdmissionForm } from './pages/admission-form/admission-form';
import { OrphanLearnersSchool } from './pages/orphan-learners-school/orphan-learners-school';
import { LearnersPerGradeSchool } from './pages/learners-per-grade-school/learners-per-grade-school';
import { SneLearnersSchool } from './pages/sne-learners-school/sne-learners-school';
import { InactiveLearnersSchool } from './pages/inactive-learners-school/inactive-learners-school';
import { LearnerTransfer } from './pages/learner-transfer/learner-transfer';
import { LearnerTransferApproval } from './pages/learner-transfer-approval/learner-transfer-approval';
import { InstitutionUpdateRequest } from './pages/institution-update-request/institution-update-request';
// 2. System User CDE and their child routes
import { CountyEducation } from './pages/county-education/county-education';
import { InstitutionRegisteredCounty } from './pages/institution-registered-county/institution-registered-county';
import { LearnersPerGradeCounty } from './pages/learners-per-grade-county/learners-per-grade-county';
import { LearnersRegisteredCounty } from './pages/learners-registered-county/learners-registered-county';
import { PendingInstitutionCounty } from './pages/pending-institution-county/pending-institution-county';
import { InstitutionsOnboardedPerCluster } from './pages/institutions-onboarded-per-cluster/institutions-onboarded-per-cluster';
import { LearnersRegisteredPerCluster } from './pages/learners-registered-per-cluster/learners-registered-per-cluster';
// 3. System User SCDE and their child routes
import { SubCountyEducation } from './pages/sub-county-education/sub-county-education';
import { InstitutionsRegisteredSubCounty } from './pages/institutions-registered-sub-county/institutions-registered-sub-county';
//  import { LearnersPerGradeSubCounty } from './pages/learners-per-grade-sub-county/learners-per-grade-sub-county';
import { LearnersRegisteredSubCounty } from './pages/learners-registered-sub-county/learners-registered-sub-county';
import { PendingInstitutionsSubCounty } from './pages/pending-institutions-sub-county/pending-institutions-sub-county';
import { InstitutionOnboardedPerClusterSubCounty } from './pages/institution-onboarded-per-cluster-sub-county/institution-onboarded-per-cluster-sub-county';
import { LearnersRegisteredPerClusterSubCounty } from './pages/learners-registered-per-cluster-sub-county/learners-registered-per-cluster-sub-county';
import { OrphanLearnersSubCounty } from './pages/orphan-learners-sub-county/orphan-learners-sub-county';
//4. SCQASO and their child routes
import { SubCountyQualityAssurance } from './pages/sub-county-quality-assurance/sub-county-quality-assurance';
import { InspectedSchools } from './pages/inspected-schools/inspected-schools';
import { PendingInspections } from './pages/pending-inspections/pending-inspections';
//5. Super Admin and their children routes
import { SuperAdmin } from './pages/super-admin/super-admin';
import { SystemLearners } from './pages/system-learners/system-learners';
import { SystemSchools } from './pages/system-schools/system-schools';
import { SystemTransfers } from './pages/system-transfers/system-transfers';
import { SystemUsers } from './pages/system-users/system-users';
//guards for routes
import { adminGuard } from './guards/admin/admin-guard';
import { cDEGuard } from './guards/cde/cde-guard';
import { sCDEGuard } from './guards/scde/s-cde-guard';
import { hOIGuard } from './guards/hoi/hoi-guard';
import { schoolDashboardGuard } from './guards/school-dashboard/school-dashboard-guard';
import { subCountyQAGuard } from './guards/subcounty-qualityassurance/sub-county-qa-guard';
/// Import Layouts
import { HoiLayout } from './layout/hoi-layout/hoi-layout';
// import { CdeLayoutComponent } from '../layouts/cde-layout/cde-layout.';
import { ScdeLayout } from '../app/layout/scde-layout/scde-layout';
import { ScqasoLayout } from './layout/scqaso-layout/scqaso-layout';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
export const routes = [
    { path: 'user-profile', component: UserProfile },
    { path: 'change-password', component: ChangePassword },
    { path: 'school-dashboard', component: SchoolDashboard, canActivate: [schoolDashboardGuard] },
    { path: 'login', component: Login },
    { path: 'sign-up', component: SignUp },
    { path: 'home', component: Home },
    { path: 'aboutus', component: Aboutus },
    { path: 'systemmodules', component: Systemmodules },
    { path: 'resources', component: Resources },
    { path: 'support', component: Support },
    { path: 'faqs', component: Faqs },
    { path: 'institution-onboarding', component: InstitutionOnboardingComponent },
    { path: 'basic-education', component: BasicEducation },
    { path: 'tvet', component: Tvet },
    { path: 'higher-education', component: HigherEducation },
    //HOI Children pages
    {
        path: 'hoi', //Prefix!
        component: HoiLayout,
        canActivate: [hOIGuard],
        data: { allowedRoles: ['Head of Institution (HOI)'] },
        children: [
            // Show the HOI dashboard when opening /hoi.
            {
                path: '', redirectTo: 'head-of-institution', pathMatch: 'full'
            },
            { path: 'school-dashboard', component: SchoolDashboard, data: { allowedRoles: ['IT Officer', 'Deputy Principal', 'Teacher'] } },
            { path: 'head-of-institution', component: HeadOfInstitution },
            { path: 'learners-institution', component: LearnersInstitution },
            { path: 'learner-admissions', component: LearnerAdmission },
            { path: 'admission-form', component: AdmissionForm },
            { path: 'learners-per-grade', component: LearnersPerGradeSchool },
            { path: 'orphan-learners', component: OrphanLearnersSchool },
            { path: 'sne-learners', component: SneLearnersSchool },
            { path: 'inactive-learners', component: InactiveLearnersSchool },
            { path: 'learner-transfer', component: LearnerTransfer },
            { path: 'learner-transfer-approval', component: LearnerTransferApproval },
            { path: 'institution-update-request', component: InstitutionUpdateRequest }
        ],
    },
    //CDE children pages
    { path: 'county-education', redirectTo: 'cde', pathMatch: 'full' },
    { path: 'cde', component: CountyEducation, canActivate: [cDEGuard], data: { allowedRoles: 'County Director of Education (CDE)' } },
    { path: 'institution-registered-county', component: InstitutionRegisteredCounty, canActivate: [cDEGuard], data: { allowedRoles: 'County Director of Education (CDE)' } },
    { path: 'learners-per-grade-county', component: LearnersPerGradeCounty, canActivate: [cDEGuard], data: { allowedRoles: 'County Director of Education (CDE)' } },
    { path: 'learners-registered-county', component: LearnersRegisteredCounty, canActivate: [cDEGuard], data: { allowedRoles: 'County Director of Education (CDE)' } },
    { path: 'pending-institution-county', component: PendingInstitutionCounty, canActivate: [cDEGuard], data: { allowedRoles: 'County Director of Education (CDE)' } },
    { path: 'institutions-onboarded-per-cluster', component: InstitutionsOnboardedPerCluster, canActivate: [cDEGuard], data: { allowedRoles: 'County Director of Education (CDE)' } },
    { path: 'learners-registered-per-cluster', component: LearnersRegisteredPerCluster, canActivate: [cDEGuard], data: { allowedRoles: 'County Director of Education (CDE)' } },
    //SCDE Children pages
    {
        path: 'scde', //Prefix!
        component: ScdeLayout,
        canActivate: [sCDEGuard],
        data: { allowedRoles: ['Sub-County Director of Education (SCDE)'] },
        children: [
            // Redirect /scde to /scde/sub-county-education
            { path: '', redirectTo: 'sub-county-education', pathMatch: 'full' },
            { path: 'sub-county-education', component: SubCountyEducation },
            { path: 'institutions-registered-sub-county', component: InstitutionsRegisteredSubCounty },
            { path: 'learners-registered-sub-county', component: LearnersRegisteredSubCounty },
            { path: 'pending-institutions-sub-county', component: PendingInstitutionsSubCounty },
            { path: 'institutions-onboarded-per-cluster-sub-county', component: InstitutionOnboardedPerClusterSubCounty },
            { path: 'learners-registered-per-cluster-sub-county', component: LearnersRegisteredPerClusterSubCounty },
            { path: 'orphan-learners-sub-county', component: OrphanLearnersSubCounty },
        ],
    },
    //SCQASO Children Pages
    {
        path: 'scqaso',
        component: ScqasoLayout,
        canActivateChild: [subCountyQAGuard],
        data: { allowedRoles: 'Sub-County Quality Assurance and Standards Officer (SCQASO)' },
        children: [
            { path: '', redirectTo: 'sub-county-quality-assurance', pathMatch: 'full' },
            { path: 'sub-county-quality-assurance', component: SubCountyQualityAssurance },
            { path: 'inspected-schools', component: InspectedSchools },
            { path: 'pending-inspections', component: PendingInspections },
        ]
    },

      //SCQASO Children Pages
    {
        path: 'scqaso',
        component: ScqasoLayout,
        canActivateChild: [subCountyQAGuard],
        data: { allowedRoles: 'Sub-County Quality Assurance and Standards Officer (SCQASO)' },
        children: [
            { path: '', redirectTo: 'sub-county-quality-assurance', pathMatch: 'full' },
            { path: 'sub-county-quality-assurance', component: SubCountyQualityAssurance },
            { path: 'inspected-schools', component: InspectedSchools },
            { path: 'pending-inspections', component: PendingInspections },
        ]
    },
    //Super Admin Children pages
    {
      path: 'admin',
      component: AdminLayout,
      canActivateChild: [adminGuard],
      data: { allowedRoles: 'Admin'},
      children: [
        { path: '', redirectTo: 'super-admin', pathMatch: 'full' },
        { path: 'system-learners', component: SystemLearners },
        { path: 'system-schools', component: SystemSchools },
        { path: 'system-transfers', component: SystemTransfers },
        { path: 'system-users', component: SystemUsers}
      ]
    },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: '**', redirectTo: 'home' }
];
