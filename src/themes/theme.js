import { createTheme } from '@mui/material/styles';

// New modern color palette with deep purple as primary, teal as secondary, and coral as accent
const lightPalette = {
  primary: {
    main: '#6a0dad', // Deep Purple - most dominant
    light: '#8a4bce',
    dark: '#4b0082',
    contrastText: '#ffffff',
  },
  secondary: {
    main: '#00bfa5', // Teal
    light: '#4cd6c0',
    dark: '#008c75',
    contrastText: '#ffffff',
  },
  success: {
    main: '#ff6b6b', // Coral - accent color
    light: '#ff9e9e',
    dark: '#c53b3b',
  },
  background: {
    default: '#f5f7fa',
    paper: '#ffffff',
    card: '#ffffff',
    hover: '#eef2f7',
  },
  text: {
    primary: '#2d3748',
    secondary: '#718096',
    disabled: '#a0aec0',
    hint: '#cbd5e0',
  },
  divider: 'rgba(226, 232, 240, 1)',
  grey: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e0',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },
};

const darkPalette = {
  primary: {
    main: '#8a4bce', // Lighter Purple for dark mode
    light: '#a779e9',
    dark: '#6a0dad',
    contrastText: '#ffffff',
  },
  secondary: {
    main: '#00e6cc', // Brighter Teal for dark mode
    light: '#66ffd7',
    dark: '#00bfa5',
    contrastText: '#000000',
  },
  success: {
    main: '#ff8e8e', // Lighter Coral for dark mode
    light: '#ffb3b3',
    dark: '#ff6b6b',
  },
  background: {
    default: '#0f172a',
    paper: '#1e293b',
    card: '#1e293b',
    hover: '#334155',
  },
  text: {
    primary: '#f1f5f9',
    secondary: '#cbd5e0',
    disabled: '#94a3b8',
    hint: '#64748b',
  },
  divider: 'rgba(51, 65, 85, 1)',
  grey: {
    50: '#020617',
    100: '#0f172a',
    200: '#1e293b',
    300: '#334155',
    400: '#475569',
    500: '#64748b',
    600: '#94a3b8',
    700: '#cbd5e0',
    800: '#e2e8f0',
    900: '#f8fafc',
  },
};

// Create theme function
export const createAppTheme = (mode) => {
  const palette = mode === 'light' ? lightPalette : darkPalette;
  
  return createTheme({
    palette: {
      mode,
      ...palette,
    },
    typography: {
      fontFamily: '"Inter", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", sans-serif',
      h1: {
        fontSize: '2.5rem',
        fontWeight: 700,
        lineHeight: 1.2,
        letterSpacing: '-0.025em',
      },
      h2: {
        fontSize: '2rem',
        fontWeight: 700,
        lineHeight: 1.25,
        letterSpacing: '-0.025em',
      },
      h3: {
        fontSize: '1.5rem',
        fontWeight: 600,
        lineHeight: 1.3,
        letterSpacing: '-0.025em',
      },
      h4: {
        fontSize: '1.25rem',
        fontWeight: 600,
        lineHeight: 1.3,
        letterSpacing: '-0.025em',
      },
      h5: {
        fontSize: '1.125rem',
        fontWeight: 600,
        lineHeight: 1.4,
        letterSpacing: '-0.025em',
      },
      h6: {
        fontSize: '1rem',
        fontWeight: 600,
        lineHeight: 1.4,
        letterSpacing: '-0.025em',
      },
      body1: {
        fontSize: '0.875rem',
        lineHeight: 1.5,
        letterSpacing: '0.025em',
      },
      body2: {
        fontSize: '0.75rem',
        lineHeight: 1.5,
        letterSpacing: '0.025em',
        color: palette.text.secondary,
      },
      caption: {
        fontSize: '0.75rem',
        lineHeight: 1.4,
        letterSpacing: '0.4px',
        color: palette.text.secondary,
      },
      overline: {
        fontSize: '0.625rem',
        fontWeight: 600,
        letterSpacing: '1px',
        textTransform: 'uppercase',
        lineHeight: 1.5,
      },
      button: {
        fontSize: '0.875rem',
        fontWeight: 600,
        textTransform: 'none',
        letterSpacing: '0.025em',
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            padding: '8px 16px',
            fontWeight: 600,
            textTransform: 'none',
            fontSize: '0.875rem',
          },
          contained: {
            boxShadow: mode === 'light' 
              ? '0 1px 3px rgba(106, 13, 173, 0.2)' 
              : '0 1px 3px rgba(138, 75, 206, 0.3)',
            '&:hover': {
              boxShadow: mode === 'light' 
                ? '0 2px 8px rgba(106, 13, 173, 0.3)' 
                : '0 2px 8px rgba(138, 75, 206, 0.4)',
            },
          },
          containedPrimary: {
            backgroundColor: palette.primary.main,
            color: palette.primary.contrastText,
            '&:hover': {
              backgroundColor: palette.primary.dark,
            },
          },
          containedSecondary: {
            backgroundColor: palette.secondary.main,
            color: palette.secondary.contrastText,
            '&:hover': {
              backgroundColor: palette.secondary.dark,
            },
          },
          outlined: {
            borderColor: palette.grey[300],
            color: palette.text.primary,
            '&:hover': {
              borderColor: palette.primary.main,
              backgroundColor: palette.background.hover || 'rgba(106, 13, 173, 0.04)',
            },
          },
          outlinedPrimary: {
            borderColor: palette.primary.main,
            color: palette.primary.main,
            '&:hover': {
              backgroundColor: palette.primary.main,
              color: palette.primary.contrastText,
            },
          },
          outlinedSecondary: {
            borderColor: palette.secondary.main,
            color: palette.secondary.main,
            '&:hover': {
              backgroundColor: palette.secondary.main,
              color: palette.secondary.contrastText,
            },
          },
          text: {
            color: palette.text.primary,
            '&:hover': {
              backgroundColor: palette.background.hover || 'rgba(45, 55, 72, 0.04)',
            },
          },
          textPrimary: {
            color: palette.primary.main,
            '&:hover': {
              backgroundColor: 'rgba(106, 13, 173, 0.08)',
            },
          },
          textSecondary: {
            color: palette.secondary.main,
            '&:hover': {
              backgroundColor: 'rgba(0, 191, 165, 0.08)',
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            border: mode === 'light' ? '1px solid #e2e8f0' : '1px solid #334155',
            boxShadow: mode === 'light' 
              ? '0 1px 3px rgba(106, 13, 173, 0.1)' 
              : '0 1px 3px rgba(138, 75, 206, 0.2)',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            backgroundColor: palette.background.card,
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: mode === 'light' 
                ? '0 4px 12px rgba(106, 13, 173, 0.2)' 
                : '0 4px 12px rgba(138, 75, 206, 0.3)',
              borderColor: mode === 'light' ? '#6a0dad' : '#8a4bce',
            },
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: palette.background.paper,
            color: palette.text.primary,
            boxShadow: mode === 'light' 
              ? '0 1px 3px rgba(106, 13, 173, 0.1)' 
              : '0 1px 3px rgba(138, 75, 206, 0.2)',
            borderBottom: `1px solid ${palette.divider}`,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            backgroundImage: 'none',
            backgroundColor: palette.background.paper,
          },
          elevation1: {
            boxShadow: mode === 'light' 
              ? '0 1px 3px rgba(106, 13, 173, 0.12)' 
              : '0 1px 3px rgba(138, 75, 206, 0.24)',
          },
          elevation2: {
            boxShadow: mode === 'light' 
              ? '0 2px 8px rgba(106, 13, 173, 0.1)' 
              : '0 2px 8px rgba(138, 75, 206, 0.25)',
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            fontWeight: 500,
            fontSize: '0.75rem',
          },
          filled: {
            backgroundColor: palette.grey[100],
            color: palette.text.secondary,
            '&:hover': {
              backgroundColor: palette.grey[200],
            },
          },
          filledPrimary: {
            backgroundColor: palette.primary.main,
            color: palette.primary.contrastText,
          },
          filledSecondary: {
            backgroundColor: palette.secondary.main,
            color: palette.secondary.contrastText,
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 8,
              '& fieldset': {
                borderColor: palette.grey[300],
              },
              '&:hover fieldset': {
                borderColor: palette.primary.main,
              },
              '&.Mui-focused fieldset': {
                borderColor: palette.primary.main,
                borderWidth: 2,
              },
            },
          },
        },
      },
      MuiLinearProgress: {
        styleOverrides: {
          colorPrimary: {
            backgroundColor: palette.grey[200],
          },
          barColorPrimary: {
            backgroundColor: palette.primary.main,
          },
        },
      },
    },
    shape: {
      borderRadius: 8,
    },
    spacing: 8,
    shadows: mode === 'light' ? [
      'none',
      '0 1px 2px rgba(106, 13, 173, 0.05)',
      '0 1px 3px rgba(106, 13, 173, 0.1)',
      '0 2px 8px rgba(106, 13, 173, 0.1)',
      '0 4px 12px rgba(106, 13, 173, 0.15)',
      '0 8px 16px rgba(106, 13, 173, 0.1)',
      '0 12px 24px rgba(106, 13, 173, 0.1)',
      '0 16px 32px rgba(106, 13, 173, 0.1)',
      '0 24px 48px rgba(106, 13, 173, 0.1)',
      ...Array(16).fill('0 24px 48px rgba(106, 13, 173, 0.1)'),
    ] : [
      'none',
      '0 1px 2px rgba(138, 75, 206, 0.2)',
      '0 1px 3px rgba(138, 75, 206, 0.3)',
      '0 2px 8px rgba(138, 75, 206, 0.3)',
      '0 4px 12px rgba(138, 75, 206, 0.4)',
      '0 8px 16px rgba(138, 75, 206, 0.3)',
      '0 12px 24px rgba(138, 75, 206, 0.3)',
      '0 16px 32px rgba(138, 75, 206, 0.3)',
      '0 24px 48px rgba(138, 75, 206, 0.3)',
      ...Array(16).fill('0 24px 48px rgba(138, 75, 206, 0.3)'),
    ],
  });
};

export default createAppTheme;