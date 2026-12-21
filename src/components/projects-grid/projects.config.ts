export enum ProjectId {
  PORTAL_CLINIC = 'portal-clinic',
  PROJECT_MANAGEMENT = 'project-management',
  CAREPORT = 'careport',
  ROUTIQ = 'routiq'
}

export interface Project {
  id: ProjectId;
  title: string;
  description: string;
  /** Shown at the bottom of the card – keep it to 3 at most. */
  badges: string[];
  /** 672×457 cover export that includes its own white frame and shadow. */
  image: string;
  type: string;
}

export const MAX_PROJECT_BADGES = 3;

export const projects: Project[] = [
  {
    id: ProjectId.PORTAL_CLINIC,
    title: 'Portál Clinic – bulk rescheduling flow',
    description: 'A B2B tool that helps clinic staff reschedule a doctor’s full day in minutes.',
    badges: ['B2B SaaS', 'Desktop', 'Healthcare'],
    image: 'images/portal-clinic-preview.png',
    type: 'web-app'
  },
  {
    id: ProjectId.PROJECT_MANAGEMENT,
    title: 'SaaS platform design system',
    description: 'Token-based components with accessibility built in, for web and mobile.',
    badges: ['Design system', 'Web', 'Accessibility'],
    image: 'images/project-management-preview.png',
    type: 'design-system'
  },
  {
    id: ProjectId.ROUTIQ,
    title: 'Routiq – productivity app',
    description: 'An algorithm-driven planner that helps people focus on what matters most.',
    badges: ['UI/UX', 'iOS', 'Branding'],
    image: 'images/routiq-preview.png',
    type: 'mobile-app'
  },
  {
    id: ProjectId.CAREPORT,
    title: 'Portál — health landing page',
    description: 'A B2C landing page that makes booking care, lab results and medical history feel simple.',
    badges: ['Landing page', 'Vibe coded', 'Healthcare'],
    image: 'images/careport-preview.png',
    type: 'web-app'
  }
];
