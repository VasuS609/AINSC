/**
 * UI/UX constants (colors, sizes, spacing)
 */

export const UI_SPACING = {
  XS: '4px',
  SM: '8px',
  MD: '12px',
  LG: '16px',
  XL: '24px',
  XXL: '32px',
} as const;

export const UI_FONT_SIZES = {
  XS: '11px',
  SM: '12px',
  MD: '13px',
  LG: '14px',
  XL: '16px',
  XXL: '18px',
  HERO: '52px',
} as const;

export const UI_BREAKPOINTS = {
  MOBILE: '480px',
  TABLET: '768px',
  DESKTOP: '1024px',
} as const;

export const UI_BORDER_RADIUS = {
  SM: '4px',
  MD: '8px',
  LG: '12px',
  FULL: '9999px',
} as const;

export const QUESTION_COUNT_OPTIONS = [10, 20, 50] as const;
