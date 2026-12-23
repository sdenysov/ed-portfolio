import { Component, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {projects, Project, ProjectId} from "../../components/projects-grid/projects.config";
import {TextArrowButtonComponent, ProjectManagementDesignSystemComponent, RoutiqComponent, PortalClinicComponent} from "../../components";
import { CareportComponent } from '../../components/careport/careport.component';
import { PAGES } from '../../models/pages';
import { Location } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, TextArrowButtonComponent, ProjectManagementDesignSystemComponent, RoutiqComponent, CareportComponent, PortalClinicComponent],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectDetailComponent {
  project: Project | null = null;
  backButtonText: string = 'All case studies';
  ProjectId = ProjectId; // Expose enum to template

  // Project data (same as in projects-grid)
  private projects: Project[] = projects;
  private previousUrl: string = PAGES.WORK; // Default fallback

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private cdr: ChangeDetectorRef
  ) {
    // Get the previous URL from router state.
    // getCurrentNavigation() is null for lazy-loaded components with resolvers
    // because navigation completes before the component is instantiated.
    const state = this.router.lastSuccessfulNavigation?.extras?.state;
    if (state?.['previousUrl']) {
      this.previousUrl = state['previousUrl'];
    }

    // Subscribe to route parameter changes to handle navigation between projects
    // takeUntilDestroyed automatically unsubscribes when component is destroyed
    this.route.paramMap.pipe(
      takeUntilDestroyed()
    ).subscribe(params => {
      const projectId = params.get('id');
      this.project = this.projects.find(p => p.id === projectId) || null;

      // Update back button text based on where user came from
      this.updateBackButtonText();
      
      // Trigger change detection
      this.cdr.markForCheck();
    });
  }

  private updateBackButtonText() {
    if (this.previousUrl === '/' || this.previousUrl === `/${PAGES.HOME}`) {
      this.backButtonText = 'Back to home';
    } else if (this.previousUrl === `/${PAGES.WORK}`) {
      this.backButtonText = 'All case studies';
    } else {
      this.backButtonText = 'Go back';
    }
  }

  onBackButtonClick() {
    // Try to go back in browser history first
    if (window.history.length > 1) {
      this.location.back();
    } else {
      // Fallback to previous URL or default to work page
      this.router.navigate([this.previousUrl || PAGES.WORK]);
    }
  }
}
