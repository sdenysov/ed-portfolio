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
import { CareportLandingPageComponent } from './sub-components/landing-page/landing-page.component';

import { ScrollAnimationDirective } from '../../directives/scroll-animation.directive';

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
    CareportLandingPageComponent,
    OutcomesComponent,
    ScrollAnimationDirective
  ],
  templateUrl: './careport.component.html',
  styleUrl: './careport.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CareportComponent {
  currentProjectId = ProjectId.CAREPORT;
  projectTitle = 'Portál – B2C web app landing page';

  overviewSubtitleItem: ProjectCaseStudyOverviewItem = {
    text: '(Overview)',
    value:
      'I designed and built Portál entirely on my own — no team, no dev handoff. I used Claude as my design and development partner from the first wireframe to the deployed site, writing the copy, building the component system, and shipping the front-end myself.\n\nPortál is a landing page concept for a consumer health app that brings appointments, lab results, and care insights into one place. Portál speaks to an individual patient — the goal here was calm, not authority.'
  };

  subtitleItems: ProjectCaseStudyHeaderItem[] = [
    { text: '(Industry)', value: 'Healthcare' },
    { text: '(Product type)', value: 'B2C web app landing page concept' },
    { text: '(Service)', value: 'UX/UI design, front-end build, copywriting' },
    { text: '(Tools & AI)', value: 'Claude Design' },
    { text: '(Year)', value: '2026' },
    { text: '(Link to website)', value: 'https://portallandingsite.netlify.app', href: 'https://portallandingsite.netlify.app' }
  ];

  overviewImageSrc = 'images/care-port/careport-cover.webp';

  outcomesConfig: OutcomesConfig = {
    title: '"Your health, finally in your hands."',
    subTitle: 'Portál\'s own line ended up describing the process as much as the product — the goal from day one was to hand off complexity, not add to it, in the build as much as the interface.',
    paragraphs: [
      'This was a solo project, not a shipped product with live user data, so this section is a reflection rather than a metrics readout. Building the entire path — research, brand, copy, and code — alone with Claude proved out a workflow: one person can take a product from a positioning question to a deployed, responsive site without ever opening a separate design tool.'
    ],
    outcomes: []
  };
}
