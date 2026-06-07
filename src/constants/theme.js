// ─── Theme: Black & White Clean Design ───────────────────────────────────────

export const Colors = {
  // Core palette
  black: '#000000',
  white: '#FFFFFF',

  // Greys (light → dark)
  grey50:  '#FAFAFA',
  grey100: '#F5F5F5',
  grey200: '#EEEEEE',
  grey300: '#E0E0E0',
  grey400: '#BDBDBD',
  grey500: '#9E9E9E',
  grey600: '#757575',
  grey700: '#616161',
  grey800: '#424242',
  grey900: '#212121',

  // Semantic colours
  background:    '#FFFFFF',
  surface:       '#FAFAFA',
  border:        '#E0E0E0',
  borderStrong:  '#BDBDBD',

  textPrimary:   '#000000',
  textSecondary: '#616161',
  textDisabled:  '#9E9E9E',
  textOnDark:    '#FFFFFF',

  // Status (monochrome)
  paid:    '#000000', // black badge = paid
  pending: '#757575', // grey badge  = pending
  partial: '#424242', // dark grey   = partial
};

export const Typography = {
  fontSizeXS:  11,
  fontSizeSM:  13,
  fontSizeMD:  15,
  fontSizeLG:  17,
  fontSizeXL:  20,
  fontSizeXXL: 24,
  fontSizeHero: 30,

  fontWeightRegular:   '400',
  fontWeightMedium:    '500',
  fontWeightSemiBold:  '600',
  fontWeightBold:      '700',
};

export const Spacing = {
  xs:  4,
  sm:  8,
  md:  12,
  lg:  16,
  xl:  20,
  xxl: 28,
  xxxl: 40,
};

export const Radius = {
  sm:  4,
  md:  8,
  lg:  12,
  xl:  16,
  full: 999,
};

export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.09,
    shadowRadius: 6,
    elevation: 3,
  },
};
