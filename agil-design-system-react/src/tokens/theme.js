// ============================================================
// AGIL DESIGN SYSTEM — TOKENS
// Single source of truth. Import this everywhere.
// ============================================================

export const colors = {
  // Brand Purple scale
  purple: {
    950: '#1A1530',
    900: '#221D3A',
    800: '#2D2550',
    700: '#3D3370',
    600: '#4E4190',
    500: '#6B5CB8',
    400: '#8B7FCC',
    300: '#A99FD9',
    200: '#C9C3E8',
    100: '#E4E1F5',
    50:  '#F2F0FB',
  },
  // Accent / CTA
  accent: '#C878E8',
  accentLight: '#E4AAFF',
  accentGlow: 'rgba(200, 120, 232, 0.25)',
  // Pink
  pink: {
    500: '#D46FE8',
    400: '#E090F0',
    300: '#EAB0F5',
    200: '#F3D0FA',
    100: '#FAF0FE',
  },
  // Semantic
  success: '#34C97B',
  successBg: 'rgba(52, 201, 123, 0.12)',
  danger:  '#F05656',
  dangerBg: 'rgba(240, 86, 86, 0.12)',
  warning: '#F0A030',
  warningBg: 'rgba(240, 160, 48, 0.12)',
  info:    '#4AABE0',
  infoBg:  'rgba(74, 171, 224, 0.12)',
  // Surfaces
  surfaceBase:    '#1A1530',
  surfaceRaised:  '#221D3A',
  surfaceOverlay: '#2D2550',
  surfaceGlass:   'rgba(45, 37, 80, 0.6)',
  // Text
  textPrimary:   '#F0EEFF',
  textSecondary: '#A99FD9',
  textMuted:     '#6B5CB8',
  textInverse:   '#1A1530',
  // Borders
  borderSubtle:  'rgba(169, 159, 217, 0.12)',
  borderDefault: 'rgba(169, 159, 217, 0.24)',
  borderAccent:  'rgba(200, 120, 232, 0.4)',
};

export const typography = {
  fontSans: "'DM Sans', sans-serif",
  fontMono: "'DM Mono', monospace",
  sizes: {
    xs:   '11px',
    sm:   '13px',
    base: '15px',
    md:   '18px',
    lg:   '22px',
    xl:   '28px',
    '2xl':'32px',
    '3xl':'40px',
  },
  weights: {
    regular: 400,
    medium:  500,
    semibold: 600,
    bold:    700,
  },
};

export const spacing = {
  1:  '4px',
  2:  '8px',
  3:  '12px',
  4:  '16px',
  5:  '20px',
  6:  '24px',
  8:  '32px',
  10: '40px',
  12: '48px',
  16: '64px',
};

export const radius = {
  sm:   '6px',
  md:   '10px',
  lg:   '16px',
  xl:   '24px',
  full: '9999px',
};

export const shadows = {
  sm:   '0 1px 3px rgba(0,0,0,0.3)',
  md:   '0 4px 16px rgba(0,0,0,0.4)',
  lg:   '0 8px 32px rgba(0,0,0,0.5)',
  glow: '0 0 24px rgba(200, 120, 232, 0.25)',
};

// MUI Theme override
export const muiTheme = {
  palette: {
    mode: 'dark',
    primary:   { main: '#C878E8', light: '#E4AAFF', dark: '#9B4EBF' },
    secondary: { main: '#6B5CB8', light: '#A99FD9', dark: '#4E4190' },
    success:   { main: '#34C97B' },
    error:     { main: '#F05656' },
    warning:   { main: '#F0A030' },
    info:      { main: '#4AABE0' },
    background:{ default: '#1A1530', paper: '#221D3A' },
    text:      { primary: '#F0EEFF', secondary: '#A99FD9', disabled: '#6B5CB8' },
    divider:   'rgba(169, 159, 217, 0.12)',
  },
  typography: {
    fontFamily: "'DM Sans', sans-serif",
    h1: { fontSize: '40px', fontWeight: 700, letterSpacing: '-1.5px' },
    h2: { fontSize: '32px', fontWeight: 700, letterSpacing: '-0.8px' },
    h3: { fontSize: '24px', fontWeight: 600, letterSpacing: '-0.5px' },
    h4: { fontSize: '20px', fontWeight: 600 },
    h5: { fontSize: '18px', fontWeight: 500 },
    h6: { fontSize: '16px', fontWeight: 500 },
    body1: { fontSize: '15px', lineHeight: 1.6 },
    body2: { fontSize: '13px', lineHeight: 1.5, color: '#A99FD9' },
    caption: { fontSize: '11px', fontWeight: 500, letterSpacing: '0.05em' },
    button: { fontFamily: "'DM Sans', sans-serif", fontWeight: 500, textTransform: 'none' },
  },
  shape: { borderRadius: 10 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '9999px',
          padding: '11px 22px',
          fontWeight: 500,
          fontSize: '15px',
          boxShadow: 'none',
          '&:hover': { boxShadow: 'none' },
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #C878E8 0%, #EAB0F5 100%)',
          color: '#1A1530',
          '&:hover': {
            background: 'linear-gradient(135deg, #B860D8 0%, #D890E0 100%)',
            boxShadow: '0 6px 24px rgba(200,120,232,0.4)',
          },
        },
        outlinedPrimary: {
          borderColor: 'rgba(200, 120, 232, 0.4)',
          color: '#E4AAFF',
          '&:hover': { background: 'rgba(200, 120, 232, 0.1)' },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: '10px',
          backgroundColor: '#2D2550',
          '& fieldset': { borderColor: 'rgba(169, 159, 217, 0.24)' },
          '&:hover fieldset': { borderColor: 'rgba(200, 120, 232, 0.4)' },
          '&.Mui-focused fieldset': { borderColor: '#C878E8' },
        },
        input: { color: '#F0EEFF', fontFamily: "'DM Sans', sans-serif" },
      },
    },
    MuiInputLabel: {
      styleOverrides: { root: { color: '#A99FD9', '&.Mui-focused': { color: '#E4AAFF' } } },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: '9999px', fontWeight: 500 },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#221D3A',
          border: '1px solid rgba(169, 159, 217, 0.12)',
          borderRadius: '16px',
          backgroundImage: 'none',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
      },
    },
    MuiDivider: {
      styleOverrides: { root: { borderColor: 'rgba(169, 159, 217, 0.12)' } },
    },
    MuiBottomNavigation: {
      styleOverrides: {
        root: {
          backgroundColor: '#221D3A',
          borderTop: '1px solid rgba(169, 159, 217, 0.12)',
          height: '64px',
        },
      },
    },
    MuiBottomNavigationAction: {
      styleOverrides: {
        root: {
          color: '#6B5CB8',
          '&.Mui-selected': { color: '#C878E8' },
        },
        label: { fontFamily: "'DM Sans', sans-serif", fontSize: '11px' },
      },
    },
  },
};
