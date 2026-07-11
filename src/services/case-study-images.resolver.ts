import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { ActivatedRouteSnapshot } from '@angular/router';

const PROJECT_IMAGES: Record<string, string[]> = {
  'project-management': [
    'images/project-management-preview.png',
    'images/project-management-design-system/project-management-overview.png',
    'images/project-management-design-system/problems-before.png',
    'images/project-management-design-system/styles-tokens/styles-tokens.png',
    'images/project-management-design-system/styles-tokens/colors/colors-header-image.png',
    'images/project-management-design-system/styles-tokens/colors/brand-colors.png',
    'images/project-management-design-system/styles-tokens/colors/neutral-colors.png',
    'images/project-management-design-system/styles-tokens/colors/status-colors-1.png',
    'images/project-management-design-system/styles-tokens/colors/status-colors-2.png',
    'images/project-management-design-system/styles-tokens/colors/status-colors-3.png',
    'images/project-management-design-system/styles-tokens/colors/status-colors-4.png',
    'images/project-management-design-system/styles-tokens/typography/typography-header-image.png',
    'images/project-management-design-system/styles-tokens/typography/headlines.png',
    'images/project-management-design-system/styles-tokens/typography/body.png',
    'images/project-management-design-system/styles-tokens/typography/ui-components.png',
    'images/project-management-design-system/styles-tokens/spacing-system/spacing-system-header-image.png',
    'images/project-management-design-system/styles-tokens/spacing-system/spacing-system.png',
    'images/project-management-design-system/styles-tokens/shadows/shadows-header-image.png',
    'images/project-management-design-system/styles-tokens/shadows/shadows.png',
    'images/project-management-design-system/styles-tokens/icons.png',
    'images/project-management-design-system/styles-tokens/accessibility.png',
    'images/project-management-design-system/components-section/components-section.png',
    'images/project-management-design-system/components-section/alerts-image.png',
    'images/project-management-design-system/components-section/avatar-image.png',
    'images/project-management-design-system/components-section/button/button-header-image.png',
    'images/project-management-design-system/components-section/button/primary-button.png',
    'images/project-management-design-system/components-section/button/secondary-button.png',
    'images/project-management-design-system/components-section/button/destructive-button.png',
    'images/project-management-design-system/components-section/button/link-button.png',
    'images/project-management-design-system/components-section/controls/checkbox.png',
    'images/project-management-design-system/components-section/controls/radio-button.png',
    'images/project-management-design-system/components-section/controls/toggle.png',
    'images/project-management-design-system/components-section/input-image.png',
    'images/project-management-design-system/components-section/modal-image.png',
    'images/project-management-design-system/components-section/table/table-head.png',
    'images/project-management-design-system/components-section/table/table-cell.png',
    'images/project-management-design-system/components-section/table/table.png',
    'images/project-management-design-system/components-section/toasts-image.png',
  ],
  'routiq': [
    'images/routiq-preview.png',
    'images/routiq/routiq-section.png',
    'images/routiq/research-discovery/competitors-image.png',
    'images/routiq/research-discovery/survey.png',
    'images/routiq/research-discovery/survey2.png',
    'images/routiq/research-discovery/persona1.png',
    'images/routiq/research-discovery/persona2.png',
    'images/routiq/brand-identity-design-system/branding.png',
    'images/routiq/brand-identity-design-system/colors.png',
    'images/routiq/brand-identity-design-system/headline.png',
    'images/routiq/brand-identity-design-system/typoghraphy.png',
    'images/routiq/brand-identity-design-system/spacing.png',
    'images/routiq/brand-identity-design-system/corner-radius.png',
    'images/routiq/brand-identity-design-system/icons.png',
    'images/routiq/component-library/buttons.png',
    'images/routiq/component-library/inputs.png',
    'images/routiq/component-library/navigation.png',
    'images/routiq/component-library/cards.png',
    'images/routiq/ideation/flow.png',
    'images/routiq/final-ui/sign-up.png',
    'images/routiq/final-ui/onboarding.png',
    'images/routiq/final-ui/today.png',
    'images/routiq/final-ui/routine-overview.png',
    'images/routiq/final-ui/create-flow1.png',
    'images/routiq/final-ui/create-flow2.png',
    'images/routiq/interactive-prototype-usability-testing/prototype.png',
  ],
  'careport': [
    'images/careport-preview.png',
    'images/care-port/careport-section.png',
    'images/care-port/competitors.png',
    'images/care-port/brand-identity/colors.png',
    'images/care-port/brand-identity/typography.png',
    'images/care-port/brand-identity/spacing.png',
    'images/care-port/brand-identity/corner.png',
    'images/care-port/brand-identity/cards.png',
    'images/care-port/final-ui/landing.png',
    'images/care-port/final-ui/hero.png',
    'images/care-port/final-ui/problems.png',
    'images/care-port/final-ui/CP-difference.png',
    'images/care-port/final-ui/specialities.png',
    'images/care-port/final-ui/getting-started.png',
    'images/care-port/final-ui/testimonials.png',
    'images/care-port/final-ui/pricing.png',
    'images/care-port/final-ui/fqa.png',
    'images/care-port/final-ui/cta.png',
    'images/care-port/final-ui/footer.png',
  ],
};

function preloadImages(urls: string[]): Promise<void> {
  const loads = urls.map(
    src =>
      new Promise<void>(resolve => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve(); // never block navigation on a missing image
        img.src = src;
      })
  );
  return Promise.all(loads).then(() => undefined);
}

export const caseStudyImagesResolver: ResolveFn<void> = (route: ActivatedRouteSnapshot) => {
  const id = route.paramMap.get('id') ?? '';
  const images = PROJECT_IMAGES[id];
  if (!images) return;
  return preloadImages(images);
};
