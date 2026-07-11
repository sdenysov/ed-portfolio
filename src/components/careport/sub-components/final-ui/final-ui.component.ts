import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SectionHeaderComponent } from '../../../section-header/section-header.component';
import { SECTION } from '../../../section-header/section-header.config';

interface FinalUiSection {
  subtitle: string;
  imageSrc: string;
}

@Component({
  selector: 'app-careport-final-ui',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent],
  templateUrl: './final-ui.component.html',
  styleUrl: './final-ui.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CareportFinalUiComponent {
  SECTION = SECTION;

  introText = 'The page is structured in 10 sections, each serving a specific conversion role in the clinic owner\'s decision journey.';

  hero: FinalUiSection = {
    subtitle: 'The hero leads with the clinic owner\'s desired outcome, not the product\'s feature list. A single bold headline, two CTAs, and a real practitioner photo establish credibility in the first five seconds before the visitor has scrolled.',
    imageSrc: 'images/care-port/final-ui/hero.png'
  };

  problems: FinalUiSection = {
    subtitle: 'Four photo cards name the exact frustrations a clinic owner feels daily. Recognising their own problem in the copy is what keeps them reading — this section earns attention before the product is introduced.',
    imageSrc: 'images/care-port/final-ui/problems.png'
  };

  difference: FinalUiSection = {
    subtitle: 'Immediately after the pain points, four columns map a direct solution to each one. The dark green background signals a shift in tone: from problem space to product confidence.',
    imageSrc: 'images/care-port/final-ui/CP-difference.png'
  };

  specialities: FinalUiSection = {
    subtitle: 'Clinic owners self-identify here. Seeing their discipline listed turns a generic SaaS page into a product that feels built specifically for them.',
    imageSrc: 'images/care-port/final-ui/specialities.png'
  };

  gettingStarted: FinalUiSection = {
    subtitle: 'Three steps remove the fear of switching. The copy is deliberately operational, no IT team, one link, done in a day. Objection handling disguised as a process explanation.',
    imageSrc: 'images/care-port/final-ui/getting-started.png'
  };

  testimonials: FinalUiSection = {
    subtitle: 'One specific quote from a named Clinical Director outperforms a carousel of generic praise. The three KPI stats below convert a subjective endorsement into measurable proof.',
    imageSrc: 'images/care-port/final-ui/testimonials.png'
  };

  pricing: FinalUiSection = {
    subtitle: 'Transparent CAD pricing benchmarked against the Canadian market removes the final barrier to action. Three tiers let the clinic owner self-select without a sales conversation.',
    imageSrc: 'images/care-port/final-ui/pricing.png'
  };

  faq: FinalUiSection = {
    subtitle: 'Five questions ordered by the clinic owner\'s real objection sequence, from setup anxiety to contract commitment. Each answer is a conversion, not just an explanation.',
    imageSrc: 'images/care-port/final-ui/fqa.png'
  };

  cta: FinalUiSection = {
    subtitle: 'The page closes with a single ask. Forest green background, outcome-led headline, zero friction, no credit card, no contract, one click to start.',
    imageSrc: 'images/care-port/final-ui/cta.png'
  };

  footer: FinalUiSection = {
    subtitle: 'The footer converts a navigational necessity into a final trust signal. Three structured link columns let a due-diligence-minded clinic owner find security, legal, and accessibility information without friction. The EN/FR toggle makes Canadian bilingual readiness visible at a glance — a quiet but meaningful signal to Quebec and francophone clinics that CarePort was built for the Canadian market specifically.',
    imageSrc: 'images/care-port/final-ui/footer.png'
  };

  landingPageMobile = {
    imageSrc: 'images/care-port/final-ui/landing.png'
  };
}
