import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent } from '../../../section-header/section-header.component';
import { SECTION } from '../../../section-header/section-header.config';

@Component({
  selector: 'app-careport-brand-identity',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent],
  templateUrl: './brand-identity.component.html',
  styleUrl: './brand-identity.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CareportBrandIdentityComponent {
  SECTION = SECTION;

  introText = 'CarePort\'s visual language sits between clinical precision and human warmth. The system was built mobile-first and designed to extend directly into the patient portal as phase two.';

  colors = {
    subtitle: 'Five core values built around three roles: ink for text and structure, green for action and brand, and tinted accents for status and hierarchy. The warm light grey background keeps extended reading sessions comfortable.',
    imageSrc: 'images/care-port/brand-identity/colors.png'
  };

  typography = {
    subtitle: 'Plus Jakarta Sans is used across all roles — headline and body. Its geometric construction with humanist details makes it highly legible at small sizes while retaining personality at display scale. A single typeface keeps the system lean without sacrificing range.',
    imageSrc: 'images/care-port/brand-identity/typography.png'
  };

  spacingSystem = {
    subtitle: 'The spacing system is built on an 8px base unit, creating a consistent visual rhythm across web and mobile interfaces. Every value is a multiple of 8, which aligns naturally with most device pixel densities and reduces visual inconsistency between design and development.',
    imageSrc: 'images/care-port/brand-identity/spacing.png'
  };

  cornerRadius = {
    subtitle: 'CarePort uses a soft corner radius system to create a modern, approachable, and visually calm experience. Rounded corners help reduce visual sharpness and support the app\'s focus on clarity and ease of use.',
    imageSrc: 'images/care-port/brand-identity/corner.png'
  };

  cards = {
    subtitle: 'Cards are the primary container unit across the CarePort interface. They group related content into self-contained, scannable blocks reducing cognitive load and establishing clear visual hierarchy on information-dense screens.',
    imageSrc: 'images/care-port/brand-identity/cards.png'
  };
}
