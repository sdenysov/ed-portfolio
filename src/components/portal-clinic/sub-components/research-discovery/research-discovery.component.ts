import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent } from '../../../section-header/section-header.component';
import { SECTION } from '../../../section-header/section-header.config';

@Component({
  selector: 'app-portal-clinic-research-discovery',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent],
  templateUrl: './research-discovery.component.html',
  styleUrl: './research-discovery.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PortalClinicResearchDiscoveryComponent {
  SECTION = SECTION;

  introText =
    "This concept didn't start from a blank page. I started from what I saw while working on a healthcare product, then checked how current clinic tools handle a cancelled day.";

  insights = {
    subtitle: "Working in healthcare, I saw how much of the patient experience depends on the clinic's back office:",
    items: [
      "A cancelled doctor's day created a wave of calls and complaints.",
      "Staff knew the priority rules by heart, but the tools didn't show them.",
      "Patients often learned about changes too late."
    ]
  };

  userPersona = {
    subtitle:
      "Maria runs scheduling for a clinic with 12 doctors and about 400 visits a day. She knows the doctors and the rules well, but her tools don't. She works on two monitors with a phone in her hand.",
    imageSrc: 'images/portal-clinic/UX Persona.png'
  };

  researchInformedDesign = {
    items: [
      'One workspace from alert to resolution.',
      'Priority first, time second.',
      'Explainable suggestions: every match shows why.',
      'Bulk accept for easy cases, focus on exceptions.',
      'Phone list for urgent patients, not only SMS.',
      'Draft saving and an audit log for an interrupted, regulated job.'
    ]
  };
}
