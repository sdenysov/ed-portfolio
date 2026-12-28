import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent } from '../../../section-header/section-header.component';
import { SECTION } from '../../../section-header/section-header.config';

@Component({
  selector: 'app-portal-clinic-final-ui',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent],
  templateUrl: './final-ui.component.html',
  styleUrl: './final-ui.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PortalClinicFinalUiComponent {
  SECTION = SECTION;

  introText =
    'The UI focuses on a calm, structured workspace that helps the coordinator act fast without losing control. Dense data is organized into clear groups, so the most urgent work is always on top. A 4-step stepper – Impact, Reschedule, Notify and Track keeps her oriented, and she can save a draft at any step.';

  videoSrc = 'images/portal-clinic/flow.mp4';

  stepToday = {
    subtitle:
      "The dashboard is the coordinator's home for the day: appointments today, doctors on shift, the waiting room, a schedule grid for every doctor and a list of things that need attention.",
    imageSrc: 'images/portal-clinic/01. Today – daily operations dashboard.webp'
  };

  stepImpact = {
    subtitle:
      'The impact review shows all 34 affected appointments in one table: time, patient, visit type, priority, flags, contact and status. Visits are grouped by priority, not by time, and can be filtered by visit type, flags, status and contact.',
    imageSrc: 'images/portal-clinic/02. Impact review.webp'
  };

  stepBulk = {
    subtitle:
      'This is the core of the flow. The left side lists suggestions, the right side shows the covering doctors’ capacity for the next 3 days and a day view with suggested slots.',
    imageSrc: 'images/portal-clinic/03. Bulk rescheduling.webp'
  };

  stepNotify = {
    subtitle:
      'The notify step sends each patient the right message on the right channel. A template with variables fills in the new date, time and doctor, with a live preview of the real message.',
    imageSrc: 'images/portal-clinic/04. Notify patients.webp'
  };

  stepTracking = {
    subtitle:
      'The tracking screen shows replies as they come in, what needs action next, and a call list for patients who need a personal call.',
    imageSrc: 'images/portal-clinic/05. Tracking & summary.webp'
  };
}
