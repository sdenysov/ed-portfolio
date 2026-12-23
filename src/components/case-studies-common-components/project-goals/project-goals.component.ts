import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent } from '../../section-header/section-header.component';
import { SECTION } from '../../section-header/section-header.config';
import { ProjectId } from '../../projects-grid/projects.config';

interface GoalItem {
  description: string;
}

interface GoalsConfig {
  goals?: GoalItem[];
  paragraphs?: string[];
}

@Component({
  selector: 'app-project-goals',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent],
  templateUrl: './project-goals.component.html',
  styleUrl: './project-goals.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectGoalsComponent {
  @Input({ required: true }) projectId!: ProjectId;

  SECTION = SECTION;
  ProjectId = ProjectId;

  private readonly goalsConfig: Partial<Record<ProjectId, GoalsConfig>> = {
    [ProjectId.PORTAL_CLINIC]: {
      goals: [
        {
          description: 'Resolve a full-day cancellation in under 15 minutes, in one tool instead of three.'
        },
        {
          description: 'Put urgent patients first with clear, explainable priority rules.'
        },
        {
          description: 'Let the system suggest, and the coordinator decide – automate the easy matches, keep humans in control of the hard ones.'
        },
        {
          description: 'Make sure every patient knows before they leave home, on the channel they prefer.'
        },
        {
          description: 'Keep a full record of every change for the clinic manager.'
        }
      ]
    },
    [ProjectId.PROJECT_MANAGEMENT]: {
      goals: [
        {
          description: 'Establish a scalable token-based foundation for colors, typography, spacing, and motion.'
        },
        {
          description: 'Standardize core components (buttons, inputs, table, cards) with accessibility built in.'
        },
        {
          description: 'Improve designer–developer collaboration with clear documentation and handoff practices.'
        },
        {
          description: 'Reduce redundant components, ensuring consistency and faster feature delivery.'
        }
      ]
    },
    [ProjectId.ROUTIQ]: {
      paragraphs: [
        'The goal of the app is to help people make faster decisions about what to do next, stay focused, and work more efficiently. Instead of manually choosing tasks, users receive dynamic suggestions based on their flows, habits, and behavior. This reduces decision fatigue and helps them maintain momentum without overthinking.'
      ]
    },
    [ProjectId.CAREPORT]: {
      goals: [
        { description: 'Design a landing page that feels calm and human, not clinical matching Portál\'s "healthcare, designed around people" positioning.' },
        { description: 'Communicate three product pillars clearly (appointments, lab results, personalized insights) in a single coherent narrative.' },
        { description: 'Convert an anonymous first-time visitor into a signup, without any existing brand trust to lean on.' },
        { description: 'Prove out a solo, end-to-end design-to-code workflow, going from concept to a live, responsive site without a design tool or a dev handoff, using Claude Design as the build partner at every stage.' }
      ]
    }
  };

  get config(): GoalsConfig {
    return this.goalsConfig[this.projectId] ?? {};
  }
}
