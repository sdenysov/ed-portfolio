import { SectionHeaderConfig } from '../../models/section-header-config';

export enum SECTION {
  WORKS = 'WORKS',
  EXPERIENCE = 'EXPERIENCE',
  EXPERTISE = 'EXPERTISE',
  FOOTER = 'FOOTER',
  CONTACT = 'CONTACT',
  ABOUT = 'ABOUT',
  CORE_VALUES = 'CORE_VALUES',
  CASE_STUDIES = 'CASE_STUDIES',
  PROBLEMS = 'PROBLEMS',
  GOALS = 'GOALS',
  MY_ROLE = 'MY_ROLE',
  OUTCOMES = 'OUTCOMES',
  COLORS = 'COLORS',
  TYPOGRAPHY = 'TYPOGRAPHY',
  SPACING_SYSTEM = 'SPACING_SYSTEM',
  SHADOWS = 'SHADOWS',
  ICONS = 'ICONS',
  ALERTS = 'ALERTS',
  AVATAR = 'AVATAR',
  BUTTON = 'BUTTON',
  CONTROLS = 'CONTROLS',
  INPUT = ' INPUT',
  MODAL = ' MODAL',
  TABLE = ' TABLE',
  TOAST = ' TOAST',
  RESEARCH_DISCOVERY = 'RESEARCH_DISCOVERY',
  COMPETITOR_ANALYSIS = 'COMPETITOR_ANALYSIS',
  SURVEY = 'SURVEY',
  USER_PERSONAS = 'USER_PERSONAS',
  RESEARCH_INFORMED_DESIGN = 'RESEARCH_INFORMED_DESIGN',
  BRAND_IDENTITY_DESIGN_SYSTEM = 'BRAND_IDENTITY_DESIGN_SYSTEM',
  STYLES_AND_TOKENS = 'STYLES_AND_TOKENS',
  SPACING_SYSTEM_ROUTIQ = 'SPACING_SYSTEM_ROUTIQ',
  TYPOGRAPHY_ROUTIQ = 'TYPOGRAPHY_ROUTIQ',
  CORNER_RADIUS_SYSTEM = 'CORNER_RADIUS_SYSTEM',
  ICONOGRAPHY = 'ICONOGRAPHY',
  COMPONENT_LIBRARY = 'COMPONENT_LIBRARY',
  BUTTONS_ROUTIQ = 'BUTTONS_ROUTIQ',
  INPUTS_ROUTIQ = 'INPUTS_ROUTIQ',
  NAVIGATION_ROUTIQ = 'NAVIGATION_ROUTIQ',
  CARDS_ROUTIQ = 'CARDS_ROUTIQ',
  IDEATION = 'IDEATION',
  ROUTINE_BUILDER_DEPENDENCY_WORKFLOW = 'ROUTINE_BUILDER_DEPENDENCY_WORKFLOW',
  FINAL_UI = 'FINAL_UI',
  SIGN_UP_PERSONALIZED_ONBOARDING = 'SIGN_UP_PERSONALIZED_ONBOARDING',
  TODAY_ROUTIQ = 'TODAY_ROUTIQ',
  ROUTINE_OVERVIEW_ROUTIQ = 'ROUTINE_OVERVIEW_ROUTIQ',
  CREATE_ROUTINE_FLOW_ROUTIQ = 'CREATE_ROUTINE_FLOW_ROUTIQ',
  CAREPORT_RESEARCH_DISCOVERY = 'CAREPORT_RESEARCH_DISCOVERY',
  CAREPORT_COMPETITOR_ANALYSIS = 'CAREPORT_COMPETITOR_ANALYSIS',
  CAREPORT_VISUAL_AUDIT = 'CAREPORT_VISUAL_AUDIT',
  CAREPORT_BRAND_IDENTITY = 'CAREPORT_BRAND_IDENTITY',
  CAREPORT_COLORS = 'CAREPORT_COLORS',
  CAREPORT_TYPOGRAPHY = 'CAREPORT_TYPOGRAPHY',
  CAREPORT_SPACING_SYSTEM = 'CAREPORT_SPACING_SYSTEM',
  CAREPORT_CORNER_RADIUS = 'CAREPORT_CORNER_RADIUS',
  CAREPORT_CARDS = 'CAREPORT_CARDS',
  CAREPORT_LANDING_PAGE = 'CAREPORT_LANDING_PAGE',
  CAREPORT_FINAL_UI = 'CAREPORT_FINAL_UI',
  CAREPORT_FINAL_UI_HERO = 'CAREPORT_FINAL_UI_HERO',
  CAREPORT_FINAL_UI_PROBLEMS = 'CAREPORT_FINAL_UI_PROBLEMS',
  CAREPORT_FINAL_UI_DIFFERENCE = 'CAREPORT_FINAL_UI_DIFFERENCE',
  CAREPORT_FINAL_UI_GETTING_STARTED = 'CAREPORT_FINAL_UI_GETTING_STARTED',
  CAREPORT_FINAL_UI_SPECIALITIES = 'CAREPORT_FINAL_UI_SPECIALITIES',
  CAREPORT_FINAL_UI_TESTIMONIALS = 'CAREPORT_FINAL_UI_TESTIMONIALS',
  CAREPORT_FINAL_UI_PRICING = 'CAREPORT_FINAL_UI_PRICING',
  CAREPORT_FINAL_UI_FAQ = 'CAREPORT_FINAL_UI_FAQ',
  CAREPORT_FINAL_UI_CTA = 'CAREPORT_FINAL_UI_CTA',
  CAREPORT_FINAL_UI_FOOTER = 'CAREPORT_FINAL_UI_FOOTER',
  CAREPORT_FINAL_UI_LANDING_MOBILE = 'CAREPORT_FINAL_UI_LANDING_MOBILE',
  PORTAL_CLINIC_RESEARCH_DISCOVERY = 'PORTAL_CLINIC_RESEARCH_DISCOVERY',
  PORTAL_CLINIC_INSIGHTS = 'PORTAL_CLINIC_INSIGHTS',
  PORTAL_CLINIC_USER_PERSONA = 'PORTAL_CLINIC_USER_PERSONA',
  PORTAL_CLINIC_RESEARCH_INFORMED_DESIGN = 'PORTAL_CLINIC_RESEARCH_INFORMED_DESIGN',
  PORTAL_CLINIC_IDEATION_USER_FLOW = 'PORTAL_CLINIC_IDEATION_USER_FLOW',
  PORTAL_CLINIC_IDEATION = 'PORTAL_CLINIC_IDEATION',
  PORTAL_CLINIC_RESCHEDULING_FLOW = 'PORTAL_CLINIC_RESCHEDULING_FLOW',
  PORTAL_CLINIC_MATCHING_LOGIC = 'PORTAL_CLINIC_MATCHING_LOGIC',
  PORTAL_CLINIC_FINAL_UI = 'PORTAL_CLINIC_FINAL_UI',
  PORTAL_CLINIC_STEP_TODAY = 'PORTAL_CLINIC_STEP_TODAY',
  PORTAL_CLINIC_STEP_IMPACT = 'PORTAL_CLINIC_STEP_IMPACT',
  PORTAL_CLINIC_STEP_BULK = 'PORTAL_CLINIC_STEP_BULK',
  PORTAL_CLINIC_STEP_NOTIFY = 'PORTAL_CLINIC_STEP_NOTIFY',
  PORTAL_CLINIC_STEP_TRACKING = 'PORTAL_CLINIC_STEP_TRACKING',
  PORTAL_CLINIC_INTERACTIVE_PROTOTYPE = 'PORTAL_CLINIC_INTERACTIVE_PROTOTYPE',
}

export const SECTION_HEADER_CONFIG: Record<SECTION, SectionHeaderConfig> = {
  [SECTION.WORKS]: {
    label: '(Case studies)',
    title: 'Works',
    textButton: 'View all projects',
  },
  [SECTION.EXPERIENCE]: {
    label: '(From 2021)',
    title: 'Experience',
    textButton: 'Download resume',
  },
  [SECTION.EXPERTISE]: {
    label: '(4)',
    title: 'Expertise',
    textButton: 'See how I work',
  },
  [SECTION.FOOTER]: {
    label: '(Let’s collaborate)',
    title: 'Get in touch',
    textButton: 'Contact',
  },
  [SECTION.CONTACT]: {
    label: '(Get in touch)',
    title: 'Contact'
  },
  [SECTION.ABOUT]: {
    label: '(A bit more about me)',
    title: 'About'
  },
  [SECTION.CORE_VALUES]: {
    label: '(How I work)',
    title: 'Core values'
  },
  [SECTION.CASE_STUDIES]: {
    label: '(Portfolio)',
    title: 'Case studies'
  },
  [SECTION.PROBLEMS]: {
    title: 'Problems'
  },
  [SECTION.GOALS]: {
    title: 'Goals'
  },
  [SECTION.MY_ROLE]: {
    title: 'My role'
  },
  [SECTION.OUTCOMES]: {
    title: 'Outcomes & impact'
  },
  [SECTION.COLORS]: {
    title: '01. Colors'
  },
  [SECTION.TYPOGRAPHY]: {
    title: '03. Typography'
  },
  [SECTION.SPACING_SYSTEM]: {
    title: '04. Spacing system'
  },
  [SECTION.SHADOWS]: {
    title: '05. Shadows'
  },
  [SECTION.ICONS]: {
    title: '06. Icons'
  },
  [SECTION.ALERTS]: {
    title: '01. Alerts'
  },
  [SECTION.AVATAR]: {
    title: '02. Avatar'
  },
  [SECTION.BUTTON]: {
    title: '03. Button'
  },
  [SECTION.CONTROLS]: {
    title: '04. Controls'
  },
  [SECTION.INPUT]: {
    title: '05. Input'
  },
  [SECTION.MODAL]: {
    title: '06. Modal window'
  },
  [SECTION.TABLE]: {
    title: '07. Table'
  },
  [SECTION.TOAST]: {
    title: '08. Toast'
  },
  [SECTION.RESEARCH_DISCOVERY]: {
    title: 'Research & discovery'
  },
  [SECTION.COMPETITOR_ANALYSIS]: {
    title: '01. Competitor analysis'
  },
  [SECTION.SURVEY]: {
    title: '02. Survey'
  },
  [SECTION.USER_PERSONAS]: {
    title: '03. User personas'
  },
  [SECTION.RESEARCH_INFORMED_DESIGN]: {
    title: '04. How research informed design'
  },
  [SECTION.BRAND_IDENTITY_DESIGN_SYSTEM]: {
    title: 'Brand identity & design system'
  },
  [SECTION.STYLES_AND_TOKENS]: {
    title: 'Styles & tokens'
  },
  [SECTION.TYPOGRAPHY_ROUTIQ]: {
    title: '02. Typography'
  },
  [SECTION.SPACING_SYSTEM_ROUTIQ]: {
    title: '03. Spacing system'
  },
  [SECTION.CORNER_RADIUS_SYSTEM]: {
    title: '04. Corner radius system'
  },
  [SECTION.ICONOGRAPHY]: {
    title: '05. Iconography'
  },
  [SECTION.COMPONENT_LIBRARY]: {
    title: 'Component library'
  },
  [SECTION.BUTTONS_ROUTIQ]: {
    title: '01. Buttons'
  },
  [SECTION.INPUTS_ROUTIQ]: {
    title: '02. Inputs'
  },
  [SECTION.NAVIGATION_ROUTIQ]: {
    title: '03. Navigation'
  },
  [SECTION.CARDS_ROUTIQ]: {
    title: '04. Cards'
  },
  [SECTION.IDEATION]: {
    title: 'Ideation'
  },
  [SECTION.ROUTINE_BUILDER_DEPENDENCY_WORKFLOW]: {
    title: 'Routine builder & dependency workflow'
  },
  [SECTION.FINAL_UI]: {
    title: 'Final UI design'
  },
  [SECTION.SIGN_UP_PERSONALIZED_ONBOARDING]: {
    title: '01. Sign up & personalized onboarding'
  },
  [SECTION.TODAY_ROUTIQ]: {
    title: '02. Today'
  },
  [SECTION.ROUTINE_OVERVIEW_ROUTIQ]: {
    title: '03. Routine overview'
  },
  [SECTION.CREATE_ROUTINE_FLOW_ROUTIQ]: {
    title: '04. Create routine flow'
  },
  [SECTION.CAREPORT_RESEARCH_DISCOVERY]: {
    title: 'Research & discovery'
  },
  [SECTION.CAREPORT_COMPETITOR_ANALYSIS]: {
    title: '01. Competitor analysis'
  },
  [SECTION.CAREPORT_VISUAL_AUDIT]: {
    title: '02. Visual audit'
  },
  [SECTION.CAREPORT_BRAND_IDENTITY]: {
    title: 'Brand identity & design system'
  },
  [SECTION.CAREPORT_COLORS]: {
    title: '01. Colors'
  },
  [SECTION.CAREPORT_TYPOGRAPHY]: {
    title: '02. Typography'
  },
  [SECTION.CAREPORT_SPACING_SYSTEM]: {
    title: '03. Spacing system'
  },
  [SECTION.CAREPORT_CORNER_RADIUS]: {
    title: '04. Corner radius system'
  },
  [SECTION.CAREPORT_CARDS]: {
    title: '05. Cards'
  },
  [SECTION.CAREPORT_LANDING_PAGE]: {
    title: 'The landing page'
  },
  [SECTION.CAREPORT_FINAL_UI]: {
    title: 'Final UI design'
  },
  [SECTION.CAREPORT_FINAL_UI_HERO]: {
    title: '01. Hero'
  },
  [SECTION.CAREPORT_FINAL_UI_PROBLEMS]: {
    title: '02. Problem section'
  },
  [SECTION.CAREPORT_FINAL_UI_DIFFERENCE]: {
    title: '03. The CarePort Difference'
  },
  [SECTION.CAREPORT_FINAL_UI_SPECIALITIES]: {
    title: '04. Specialties'
  },
  [SECTION.CAREPORT_FINAL_UI_GETTING_STARTED]: {
    title: '05. Getting started'
  },
  [SECTION.CAREPORT_FINAL_UI_TESTIMONIALS]: {
    title: '06. Testimonial'
  },
  [SECTION.CAREPORT_FINAL_UI_PRICING]: {
    title: '07. Pricing'
  },
  [SECTION.CAREPORT_FINAL_UI_FAQ]: {
    title: '08. FAQ'
  },
  [SECTION.CAREPORT_FINAL_UI_CTA]: {
    title: '09. CTA banner'
  },
  [SECTION.CAREPORT_FINAL_UI_FOOTER]: {
    title: '10. Footer'
  },
  [SECTION.CAREPORT_FINAL_UI_LANDING_MOBILE]: {
    title: '11. CarePort landing page + mobile'
  },
  [SECTION.PORTAL_CLINIC_RESEARCH_DISCOVERY]: {
    title: 'Research & discovery'
  },
  [SECTION.PORTAL_CLINIC_INSIGHTS]: {
    title: '01. Insights from real experience'
  },
  [SECTION.PORTAL_CLINIC_USER_PERSONA]: {
    title: '02. User persona'
  },
  [SECTION.PORTAL_CLINIC_RESEARCH_INFORMED_DESIGN]: {
    title: '03. How research informed design'
  },
  [SECTION.PORTAL_CLINIC_IDEATION_USER_FLOW]: {
    title: 'Ideation & user flow'
  },
  [SECTION.PORTAL_CLINIC_IDEATION]: {
    title: '01. Ideation'
  },
  [SECTION.PORTAL_CLINIC_RESCHEDULING_FLOW]: {
    title: '02. Rescheduling flow'
  },
  [SECTION.PORTAL_CLINIC_MATCHING_LOGIC]: {
    title: '03. Matching logic'
  },
  [SECTION.PORTAL_CLINIC_FINAL_UI]: {
    title: 'Final UI design'
  },
  [SECTION.PORTAL_CLINIC_STEP_TODAY]: {
    title: '01. Today – daily operations dashboard'
  },
  [SECTION.PORTAL_CLINIC_STEP_IMPACT]: {
    title: '02. Impact review'
  },
  [SECTION.PORTAL_CLINIC_STEP_BULK]: {
    title: '03. Bulk rescheduling'
  },
  [SECTION.PORTAL_CLINIC_STEP_NOTIFY]: {
    title: '04. Notify patients'
  },
  [SECTION.PORTAL_CLINIC_STEP_TRACKING]: {
    title: '05. Tracking & summary'
  },
  [SECTION.PORTAL_CLINIC_INTERACTIVE_PROTOTYPE]: {
    title: '06. Interactive prototype'
  },
};
