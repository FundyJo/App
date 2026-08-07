import { createTheme } from '@mui/material/styles'

export const smartShopTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2f7d32',
      light: '#62ad5f',
      dark: '#005005',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#ff8f00',
      light: '#ffc046',
      dark: '#c56000',
      contrastText: '#1d1b16',
    },
    background: {
      default: '#f7faf4',
      paper: '#ffffff',
    },
  },
  shape: {
    borderRadius: 20,
  },
  typography: {
    fontFamily: ['Inter', 'Roboto', 'system-ui', 'sans-serif'].join(','),
    h3: {
      fontSize: '2.15rem',
      lineHeight: 1.05,
    },
    h4: {
      fontSize: '1.65rem',
      lineHeight: 1.15,
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid rgba(47, 125, 50, 0.08)',
          boxShadow: '0 16px 44px rgba(31, 67, 31, 0.08)',
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 14,
          textTransform: 'none',
          fontWeight: 700,
        },
      },
    },
  },
})
