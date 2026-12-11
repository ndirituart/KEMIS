export function dashboardPath(role?: string | null, institutionId?: string | number | null): string | null {
  switch (role) {
    case 'Admin': return '/super-admin';
    case 'Head of Institution (HOI)': return institutionId ? '/hoi' : '/institution-onboarding';
    case 'County Director of Education (CDE)': return '/cde';
    case 'Sub-County Director of Education (SCDE)': return '/scde';
    case 'Sub-County Quality Assurance and Standards Officer (SCQASO)': return '/scqaso';
    case 'IT Officer':
    case 'Teacher':
    case 'Deputy Principal': return '/school-dashboard';
    default: return null;
  }
}

//I noticed the dashboard when I go to another page I struggle to go back to the dashboard
