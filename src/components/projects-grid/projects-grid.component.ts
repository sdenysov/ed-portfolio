import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PAGES } from '../../models/pages';
import { Project, projects, ProjectId, MAX_PROJECT_BADGES } from './projects.config';

@Component({
  selector: 'app-projects-grid',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects-grid.component.html',
  styleUrl: './projects-grid.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsGridComponent {
  /** Show only these projects, in this order. */
  @Input() projectIds?: ProjectId[];
  /** Hide this project (e.g. the case study currently being viewed). */
  @Input() excludeProjectId?: ProjectId;
  /** Show at most this many projects (applied after the filters above). */
  @Input() limit?: number;

  readonly maxBadges = MAX_PROJECT_BADGES;

  get projects(): Project[] {
    const list = this.projectIds
      ? this.projectIds
          .map(id => projects.find(project => project.id === id))
          .filter((project): project is Project => !!project)
      : projects;

    const visible = this.excludeProjectId
      ? list.filter(project => project.id !== this.excludeProjectId)
      : list;

    return this.limit ? visible.slice(0, this.limit) : visible;
  }

  constructor(private router: Router) {}

  onProjectClick(project: Project) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.router.navigate([PAGES.WORK, project.id], {
      state: { previousUrl: this.router.url }
    });
  }
}
