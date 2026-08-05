import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { ActivatedRouteSnapshot } from '@angular/router';

const PROJECT_IMAGES: Record<string, string[]> = {
  'project-management': [
    'images/project-management-preview.png',
    'images/project-management-design-system/project-management-overview.webp',
    'images/project-management-design-system/problems-before.webp',
    'images/project-management-design-system/styles-tokens/styles-tokens.webp',
    'images/project-management-design-system/styles-tokens/colors/brand-colors.webp',
    'images/project-management-design-system/styles-tokens/colors/neutral-colors.webp',
    'images/project-management-design-system/styles-tokens/colors/status-colors-1.webp',
    'images/project-management-design-system/styles-tokens/colors/status-colors-2.webp',
    'images/project-management-design-system/styles-tokens/colors/status-colors-3.webp',
    'images/project-management-design-system/styles-tokens/colors/status-colors-4.webp',
    'images/project-management-design-system/styles-tokens/typography/headlines.webp',
    'images/project-management-design-system/styles-tokens/typography/body.webp',
    'images/project-management-design-system/styles-tokens/typography/ui-components.webp',
    'images/project-management-design-system/styles-tokens/spacing-system/spacing-system.webp',
    'images/project-management-design-system/styles-tokens/shadows/shadows.webp',
    'images/project-management-design-system/styles-tokens/icons.webp',
    'images/project-management-design-system/styles-tokens/accessibility.webp',
    'images/project-management-design-system/components-section/components-section.webp',
    'images/project-management-design-system/components-section/alerts-image.webp',
    'images/project-management-design-system/components-section/avatar-image.webp',
    'images/project-management-design-system/components-section/button/primary-button.webp',
    'images/project-management-design-system/components-section/button/secondary-button.webp',
    'images/project-management-design-system/components-section/button/destructive-button.webp',
    'images/project-management-design-system/components-section/button/link-button.webp',
    'images/project-management-design-system/components-section/controls/checkbox.webp',
    'images/project-management-design-system/components-section/controls/radio-button.webp',
    'images/project-management-design-system/components-section/controls/toggle.webp',
    'images/project-management-design-system/components-section/input-image.webp',
    'images/project-management-design-system/components-section/modal-image.webp',
    'images/project-management-design-system/components-section/table/table-head.webp',
    'images/project-management-design-system/components-section/table/table-cell.webp',
    'images/project-management-design-system/components-section/table/table.webp',
    'images/project-management-design-system/components-section/toasts-image.webp',
  ],
  'routiq': [
    'images/routiq-preview.png',
    'images/routiq/routiq-section.webp',
    'images/routiq/research-discovery/competitors-image.webp',
    'images/routiq/research-discovery/survey.webp',
    'images/routiq/research-discovery/survey2.webp',
    'images/routiq/research-discovery/persona1.webp',
    'images/routiq/research-discovery/persona2.webp',
    'images/routiq/brand-identity-design-system/branding.webp',
    'images/routiq/brand-identity-design-system/colors.webp',
    'images/routiq/brand-identity-design-system/headline.webp',
    'images/routiq/brand-identity-design-system/typoghraphy.webp',
    'images/routiq/brand-identity-design-system/spacing.webp',
    'images/routiq/brand-identity-design-system/corner-radius.webp',
    'images/routiq/brand-identity-design-system/icons.webp',
    'images/routiq/component-library/buttons.webp',
    'images/routiq/component-library/inputs.webp',
    'images/routiq/component-library/navigation.webp',
    'images/routiq/component-library/cards.webp',
    'images/routiq/ideation/flow.webp',
    'images/routiq/final-ui/sign-up.webp',
    'images/routiq/final-ui/onboarding.webp',
    'images/routiq/final-ui/today.webp',
    'images/routiq/final-ui/routine-overview.webp',
    'images/routiq/final-ui/create-flow.webp',
    'images/routiq/interactive-prototype-usability-testing/prototype.png',
  ],
  'careport': [
    'images/careport-preview.png',
    'images/care-port/careport-section.webp',
    'images/care-port/brand-identity/colors.webp',
    'images/care-port/brand-identity/typography.webp',
    'images/care-port/brand-identity/spacing.webp',
    'images/care-port/brand-identity/corner.webp',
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
