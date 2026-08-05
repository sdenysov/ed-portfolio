import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent } from '../../../section-header/section-header.component';
import { SECTION } from '../../../section-header/section-header.config';

@Component({
  selector: 'app-careport-research-discovery',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent],
  templateUrl: './research-discovery.component.html',
  styleUrl: './research-discovery.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CareportResearchDiscoveryComponent {
  SECTION = SECTION;

  paragraphs = [
    'Before designing, I looked at how consumer health and wellness products position themselves to a first-time visitor, where the trust actually comes from when there\'s no clinic, doctor, or brand history to lean on. The pattern was consistent: the products that felt credible did it through restraint, quiet color, generous space, real product screens instead of stock photography, not through clinical signaling or wellness clichés.',
    'Key insight: for a consumer health product with no existing trust to borrow, the interface itself has to do the reassuring — calm pacing, real UI, and plain language do more to build confidence than any badge or claim on the page.'
  ];
}
