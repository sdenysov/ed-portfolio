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

  colors = {
    subtitle: 'A minimal, three-token palette — deep green for action, near-black for text, and a warm off-white for background. Carried over unchanged from the original system: no new colors, no new roles, just fewer of them. For a page built to feel calm rather than corporate, restraint was the point, one action color instead of five, one background instead of a status-tint system.',
    imageSrc: 'images/care-port/brand-identity/colors.webp'
  };

  typography = {
    subtitle: 'DM Sans is used across all roles — headline and body. It\'s a warmer, rounder letterform than the original softer edges instead of sharp SaaS-standard geometry which does a lot of the "calm, human, consumer-facing" work on its own, before a single word of copy is read.',
    imageSrc: 'images/care-port/brand-identity/typography.webp'
  };

  spacingSystem = {
    subtitle: 'The spacing system is built on an 8px base unit, creating a consistent visual rhythm across web and mobile interfaces. Every value is a multiple of 8, which aligns naturally with most device pixel densities and reduces visual inconsistency between design and development.',
    imageSrc: 'images/care-port/brand-identity/spacing.webp'
  };

  cornerRadius = {
    subtitle: 'Four radius tokens, from a tight 16px on small mobile cards up to a full 100px pill on buttons and nav chips. The rounder end of the scale pills and 32px feature panels sets the tone more than the smaller ones: soft, approachable shapes instead of sharp SaaS corners.',
    imageSrc: 'images/care-port/brand-identity/corner.webp'
  };

}
