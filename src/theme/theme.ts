import { createTheme, type ThemeOptions } from '@mui/material/styles';

// Color palette - No blue/purple as per requirements
const colors = {
  charcoal: '#2D3436',
  darkGray: '#636E72',
  mediumGray: '#B2BEC3',
  lightGray: '#DFE6E9',
  veryLightGray: '#F5F6FA',
  white: '#FFFFFF',
  
  // Accent colors - Teal/Green
  teal: '#00B894',
  tealLight: '#55EFC4',
  tealDark: '#00A085',
  
  // Status colors
  statusOpen: '#636E72',
  statusInProgress: '#E17055',
  statusClosed: '#00B894',
  
  // Priority colors
  priorityLow: '#B2BEC3',
  priorityMedium: '#FDCB6E',
  priorityHigh: '#E17055',
  
  // Semantic
  error: '#D63031',
  warning: '#FDCB6E',
  success: '#00B894',
  
  // Dark mode specific
  darkBg: '#1E1E1E',
  darkCard: '#2D2D2D',
  darkCardHover: '#3D3D3D',
};

const baseThemeOptions: ThemeOptions = {
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h5: {
      fontWeight: 600,
    },
    subtitle1: {
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
          padding: '8px 16px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 6,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          padding: '12px 16px',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRight: 'none',
        },
      },
    },
  },
};

export const lightTheme = createTheme({
  ...baseThemeOptions,
  palette: {
    mode: 'light',
    primary: {
      main: colors.charcoal,
      light: colors.darkGray,
      dark: '#1A1A1A',
      contrastText: colors.white,
    },
    secondary: {
      main: colors.teal,
      light: colors.tealLight,
      dark: colors.tealDark,
      contrastText: colors.white,
    },
    background: {
      default: colors.veryLightGray,
      paper: colors.white,
    },
    text: {
      primary: colors.charcoal,
      secondary: colors.darkGray,
    },
    error: {
      main: colors.error,
    },
    warning: {
      main: colors.warning,
    },
    success: {
      main: colors.success,
    },
    divider: colors.lightGray,
  },
});

export const darkTheme = createTheme({
  ...baseThemeOptions,
  palette: {
    mode: 'dark',
    primary: {
      main: colors.lightGray,
      light: colors.white,
      dark: colors.mediumGray,
      contrastText: colors.darkBg,
    },
    secondary: {
      main: colors.teal,
      light: colors.tealLight,
      dark: colors.tealDark,
      contrastText: colors.darkBg,
    },
    background: {
      default: colors.darkBg,
      paper: colors.darkCard,
    },
    text: {
      primary: colors.lightGray,
      secondary: colors.mediumGray,
    },
    error: {
      main: colors.error,
    },
    warning: {
      main: colors.warning,
    },
    success: {
      main: colors.success,
    },
    divider: colors.darkCardHover,
  },
});

// Status and Priority color getters
export const getStatusColor = (statusId: number): string => {
  switch (statusId) {
    case 1: return colors.statusOpen;        // Open
    case 2: return colors.statusInProgress;  // In Progress
    case 3: return colors.statusClosed;      // Closed
    default: return colors.statusOpen;
  }
};

export const getPriorityColor = (priorityId: number): string => {
  switch (priorityId) {
    case 1: return colors.priorityLow;       // Low
    case 2: return colors.priorityMedium;    // Medium
    case 3: return colors.priorityHigh;      // High
    default: return colors.priorityLow;
  }
};

export { colors };
