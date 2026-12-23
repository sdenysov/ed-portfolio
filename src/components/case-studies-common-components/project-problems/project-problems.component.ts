import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent } from '../../section-header/section-header.component';
import { SECTION } from '../../section-header/section-header.config';
import { ProjectId } from '../../projects-grid/projects.config';

interface ProblemItem {
  title: string;
  description: string;
}

interface ProblemsConfig {
  intro?: string;
  problems?: ProblemItem[];
  paragraphs?: string[];
  imageSrc?: string;
  imageAlt?: string;
}

@Component({
  selector: 'app-project-problems',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent],
  templateUrl: './project-problems.component.html',
  styleUrl: './project-problems.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectProblemsComponent {
  @Input({ required: true }) projectId!: ProjectId;

  SECTION = SECTION;
  ProjectId = ProjectId;

  private readonly problemsConfig: Partial<Record<ProjectId, ProblemsConfig>> = {
    [ProjectId.PORTAL_CLINIC]: {
      intro: 'When a doctor cancels a full day, the clinic faces several problems at once:',
      problems: [
        {
          title: 'Too many tools',
          description:
            'coordinators switch between the calendar, patient records and the SMS or phone system. Context gets lost and mistakes happen.'
        },
        {
          title: 'No sense of priority',
          description:
            'patients are moved in list order, by time. An urgent follow-up at 16:00 waits behind a routine check at 8:00.'
        },
        {
          title: 'Hidden capacity',
          description:
            'there is no single view of which doctors have free slots and the right specialty, so finding a new time is slow guesswork.'
        },
        {
          title: 'Late or missed messages',
          description:
            'some patients never get the update and arrive at the clinic, which fills the waiting room and frustrates both patients and staff.'
        },
        {
          title: 'No record',
          description:
            'nobody can see who was contacted, who confirmed and what was changed. Managers can\'t learn from the day.'
        }
      ]
    },
    [ProjectId.PROJECT_MANAGEMENT]: {
      intro: 'Before the design system initiative, our product faced several challenges:',
      problems: [
        {
          title: 'Inconsistent components',
          description:
            'buttons, inputs, and navigation patterns were designed differently across squads. This inconsistency created visual fragmentation and slowed down feature development.'
        },
        {
          title: 'No design tokens',
          description:
            'colors, typography, and spacing were hard-coded, making it nearly impossible to maintain consistency or scale themes across platforms.'
        },
        {
          title: 'Accessibility gaps',
          description:
            'many components failed to meet WCAG contrast requirements and lacked proper states, impacting usability for diverse users.'
        },
        {
          title: 'Designer–developer misalignment',
          description:
            'without shared guidelines, designers often delivered components that developers implemented differently, causing rework and frustration on both sides.'
        },
        {
          title: 'Rigid components',
          description:
            'some existing elements weren’t flexible or adaptive, forcing teams to create one-off solutions instead of reusing patterns.'
        }
      ],
      imageSrc: 'images/project-management-design-system/problems-before.webp',
      imageAlt: 'Problems before design system implementation'
    },
    [ProjectId.ROUTIQ]: {
      paragraphs: [
        'People waste time deciding what to do next. Complex tasks, routines, and personal goals often break down because users lack a clear sequence and spend too much time planning instead of doing.',
        'Routiq helps users make fast decisions, stay focused, and work efficiently. By breaking tasks into flows and suggesting the next best action based on behavior and context, Routiq reduces decision fatigue and builds consistent routines.'
      ]
    },
    [ProjectId.CAREPORT]: {
      paragraphs: [
        'Patients managing their healthcare today are stuck switching between phone calls, disconnected patient portals, and paper with no single place to see what\'s coming up or what\'s changed.',
        'Most consumer health landing pages solve this by leaning into one of two extremes: clinical and sterile, which reads as trustworthy but cold, or softly "wellness"-branded, which reads as warm but not credible for something as serious as lab results and appointments. Neither builds the kind of trust needed to get someone to hand over their healthcare to a product they\'ve never heard of.'
      ]
    }
  };

  get config(): ProblemsConfig {
    return this.problemsConfig[this.projectId] ?? {};
  }
}
