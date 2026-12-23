import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent } from '../../../section-header/section-header.component';
import { SECTION } from '../../../section-header/section-header.config';

@Component({
  selector: 'app-portal-clinic-ideation',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent],
  templateUrl: './ideation.component.html',
  styleUrl: './ideation.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PortalClinicIdeationComponent {
  SECTION = SECTION;

  introText =
    'Portál Clinic finds every affected patient, sorts them by priority, suggests a new slot for each one, and lets the coordinator accept the easy matches in bulk and focus only on the exceptions.';

  ideation = {
    subtitle:
      'I explored three approaches: fully manual rescheduling with a better calendar, full automation, and a guided "suggest and review" model. Manual was too slow for 30+ patients. Full automation broke trust, coordinators need to check medical priorities and patient needs.'
  };

  reschedulingFlow = {
    paragraph1:
      'User goal is to move every affected patient to a safe new slot and make sure they know. The main UX principle: the system suggests, the coordinator decides.',
    paragraph2:
      'Most patients move in bulk. Coordinators handle only the exceptions.\nRescheduling flow: Impact, Reschedule, Notify and Track',
    imageSrc: 'images/portal-clinic/Rescheduling-Flow@3x 1.png'
  };

  matchingLogic = {
    subtitle: 'Every suggestion lands in one of three groups, each with one clear action',
    imageSrc: 'images/portal-clinic/Match-Groups@3x 1.png'
  };
}
