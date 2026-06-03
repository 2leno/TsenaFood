import { defaultTheme } from 'react-admin';

export const theme = {
  ...defaultTheme,
  palette: {
    primary: { main: '#4f46e5' },
    secondary: { main: '#10b981' },
    background: { default: '#f5f7fa' },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
  },
};