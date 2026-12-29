import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExploreMoreComponent } from '../explore-more/explore-more.component';
import { ProjectId } from '../projects-grid/projects.config';
import {
  ProjectCaseStudyHeaderComponent,
  ProjectCaseStudyHeaderItem,
  ProjectCaseStudyOverviewItem
} from '../case-studies-common-components/project-case-study-header/project-case-study-header.component';
import { ProjectProblemsComponent } from '../case-studies-common-components/project-problems/project-problems.component';
import { ProjectGoalsComponent } from '../case-studies-common-components/project-goals/project-goals.component';
import { ProjectMyRoleComponent } from '../case-studies-common-components/project-my-role/project-my-role.component';
import { OutcomesComponent, OutcomesConfig } from '../case-studies-common-components/outcomes/outcomes.component';
import { PortalClinicResearchDiscoveryComponent } from './sub-components/research-discovery/research-discovery.component';
import { PortalClinicIdeationComponent } from './sub-components/ideation/ideation.component';
import { PortalClinicFinalUiComponent } from './sub-components/final-ui/final-ui.component';
import { ScrollAnimationDirective } from '../../directives/scroll-animation.directive';

@Component({
  selector: 'app-portal-clinic',
  standalone: true,
  imports: [
    CommonModule,
    ExploreMoreComponent,
    ProjectCaseStudyHeaderComponent,
    ProjectProblemsComponent,
    ProjectGoalsComponent,
    ProjectMyRoleComponent,
    PortalClinicResearchDiscoveryComponent,
    PortalClinicIdeationComponent,
    PortalClinicFinalUiComponent,
    OutcomesComponent,
    ScrollAnimationDirective
  ],
  templateUrl: './portal-clinic.component.html',
  styleUrl: './portal-clinic.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PortalClinicComponent {
  currentProjectId = ProjectId.PORTAL_CLINIC;
  projectTitle = 'Portál Clinic – bulk rescheduling flow';

  overviewSubtitleItem: ProjectCaseStudyOverviewItem = {
    text: '(Overview)',
    value:
      'When a doctor cancels at short notice, a clinic coordinator has to move dozens of patients before the first visit starts. Today this is done one by one, across several tools, under time pressure. Portál Clinic has a scheduling tool for clinic staff that turns this stressful task into one guided flow – see the impact, accept smart suggestions in bulk, handle only the exceptions, and notify every patient.\n\nThis is a self-initiated concept, not a shipped product. The problems, users and workflows come from my real work as a UX/UI Designer at Medicover, a large private healthcare network in Poland. No real patient data, company assets or confidential details are used. All names and numbers are sample data.'
  };

  subtitleItems: ProjectCaseStudyHeaderItem[] = [
    { text: '(Industry)', value: 'Healthcare' },
    { text: '(Product type)', value: 'B2B SaaS — clinic operations platform (desktop first)' },
    { text: '(Service)', value: 'Product design, research, interaction design, data-heavy UI' },
    { text: '(Tools & AI)', value: 'Claude Design, Figma' },
    { text: '(Year)', value: '2026' }
  ];

  overviewImageSrc = 'images/portal-clinic/Cover.webp';

  outcomesConfig: OutcomesConfig = {
    paragraphs: [
      "Because this is a concept, I don't claim measured results. Instead, I defined clear targets and a plan to validate them, the same way I would on a real product team.",
      'Expected impact (design targets):'
    ],
    imageSrc: 'images/portal-clinic/Outcomes.png',
    imageAlt: 'Portál Clinic expected impact (design targets) table',
    footerNote: 'Numbers are estimates based on my experience in healthcare, not measured data.'
  };
}
