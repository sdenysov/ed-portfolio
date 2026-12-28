import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent } from '../../../section-header/section-header.component';
import { SECTION } from '../../../section-header/section-header.config';

@Component({
  selector: 'app-careport-landing-page',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CareportLandingPageComponent {
  SECTION = SECTION;

  introText = {
    paragraph1:
      'I designed the Portál landing page and vibe coded it by myself, using Claude as my build partner.',
    paragraph2:
      'I designed the page to build trust step by step. The hero makes one clear promise with real, warm faces. The product screen comes after the benefits, so visitors know why it matters before they see the details. The FAQ sits just before the final call to action, to answer worries about cost and privacy at the right moment.'
  };

  videoSrc = 'images/care-port/portal-scroll.webm';
}
