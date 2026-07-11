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
import { CareportResearchDiscoveryComponent } from './sub-components/research-discovery/research-discovery.component';
import { CareportBrandIdentityComponent } from './sub-components/brand-identity/brand-identity.component';
import { CareportFinalUiComponent } from './sub-components/final-ui/final-ui.component';

@Component({
  selector: 'app-careport',
  standalone: true,
  imports: [
    CommonModule,
    ExploreMoreComponent,
    ProjectCaseStudyHeaderComponent,
    ProjectProblemsComponent,
    ProjectGoalsComponent,
    ProjectMyRoleComponent,
    CareportResearchDiscoveryComponent,
    CareportBrandIdentityComponent,
    CareportFinalUiComponent,
    OutcomesComponent
  ],
  templateUrl: './careport.component.html',
  styleUrl: './careport.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CareportComponent {
  currentProjectId = ProjectId.CAREPORT;
  projectTitle = 'CarePort – B2B SaaS landing page';

  overviewSubtitleItem: ProjectCaseStudyOverviewItem = {
    text: '(Overview)',
    value:
      'CarePort is a patient self-serve portal for Canadian allied health clinics. This case study covers the end-to-end design of the B2B marketing landing page — built to convert clinic owners and practice managers into trial signups.\n\nThe project involved brand identity development, design system creation, copywriting strategy, and high-fidelity page design — from initial wireframing in Relume through to final visual design in Figma.'
  };

  subtitleItems: ProjectCaseStudyHeaderItem[] = [
    { text: '(Industry)', value: 'Healthcare' },
    { text: '(Product type)', value: 'B2B SaaS landing page concept' },
    { text: '(Service)', value: 'Brand identity, UX strategy, UI design, copywriting' },
    { text: '(Tools & AI)', value: 'Figma, Claude, Relume' },
    { text: '(Year)', value: '2026' }
  ];

  overviewImageSrc = 'images/care-port/careport-section.png';

  outcomesConfig: OutcomesConfig = {
    title: '"Less admin. More care."',
    subTitle: 'Less admin. More care is not just the product motto. It shaped every design decision on this page',
    paragraphs: [
      'Competitive audit revealed that every existing tool is built for practitioners, not patients. CarePort\'s patient-first portal sold B2B became the differentiating angle, a positioning gap no competitor currently occupies in the Canadian allied health space.',
      'Every section was sequenced to match the clinic owner\'s real decision journey from problem recognition to social proof to pricing to commitment. Each section has a single conversion job and hands off directly to the next without dead ends.'
    ],
    outcomes: []
  };
}
