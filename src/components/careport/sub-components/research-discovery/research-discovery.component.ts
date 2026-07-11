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

  introText = 'I started by mapping the Canadian allied health SaaS landscape to understand what clinic owners already use, what they trust visually, and where the gaps are.';

  competitorAnalysisImageSrc = 'images/care-port/competitors.png';

  keyInsight = 'every competitor is built for the clinic. None leads with the patient experience as the product. CarePort\'s positioning as a patient-facing portal, sold B2B is the differentiated angle.';

  visualAuditParagraphs = [
    'Across all competitors, the dominant visual language is: blue primary palette, white background, stock photography of smiling practitioners, and generic SaaS layouts.',
    'This defined the CarePort design direction: dark slate navy hero (clinical authority without coldness), sage green accent (health, action, calm), warm off-white surfaces (premium, human, not sterile).'
  ];
}
