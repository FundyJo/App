import { alpha, createTheme } from '@mui/material/styles'

export const smartShopTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#74B83E',
      light: '#A5D86D',
      dark: '#4D8128',
      contrastText: '#0E1113',
    },
    secondary: {
      main: '#8FCBFF',
      light: '#C6E6FF',
      dark: '#4E8EBD',
      contrastText: '#0E1113',
    },
    success: {
      main: '#74B83E',
      light: '#9DD56A',
      dark: '#4D8128',
      contrastText: '#0E1113',
    },
    error: {
      main: '#EF7E7E',
      light: '#FFB4B4',
      dark: '#BA4D4D',
    },
    background: {
      default: '#0E1113',
      paper: '#171B1E',
    },
    text: {
      primary: '#F5F7F7',
      secondary: '#A6ADB0',
    },
    divider: 'rgba(255,255,255,0.07)',
  },
  shape: {
    borderRadius: 22,
  },
  typography: {
    fontFamily: ['Inter', 'Roboto', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'].join(','),
    h1: { fontSize: '1.75rem', lineHeight: 1.18, fontWeight: 650, letterSpacing: '-0.03em' },
    h2: { fontSize: '1.5rem', lineHeight: 1.22, fontWeight: 650, letterSpacing: '-0.02em' },
    h3: { fontSize: '1.35rem', lineHeight: 1.25, fontWeight: 650, letterSpacing: '-0.018em' },
    h4: { fontSize: '1.25rem', lineHeight: 1.25, fontWeight: 620, letterSpacing: '-0.015em' },
    h5: { fontSize: '1.08rem', lineHeight: 1.3, fontWeight: 620 },
    h6: { fontSize: '1rem', lineHeight: 1.35, fontWeight: 600 },
    subtitle1: { fontSize: '0.98rem', lineHeight: 1.45, fontWeight: 500 },
    subtitle2: { fontSize: '0.88rem', lineHeight: 1.45, fontWeight: 500 },
    body1: { fontSize: '0.95rem', lineHeight: 1.55, fontWeight: 400 },
    body2: { fontSize: '0.84rem', lineHeight: 1.45, fontWeight: 400 },
    caption: { fontSize: '0.76rem', lineHeight: 1.35, fontWeight: 450 },
    button: { fontSize: '0.88rem', fontWeight: 620, textTransform: 'none' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          background:
            'radial-gradient(circle at 50% -10%, rgba(116,184,62,0.16), rgba(116,184,62,0) 34%), linear-gradient(180deg, #111416 0%, #0E1113 100%)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: '#171B1E',
          backgroundImage: 'linear-gradient(180deg, rgba(255,255,255,0.025), rgba(255,255,255,0))',
          border: `1px solid ${theme.palette.divider}`,
          boxShadow: '0 14px 30px rgba(0,0,0,0.22)',
        }),
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          minHeight: 44,
          borderRadius: 16,
          textTransform: 'none',
        },
        contained: {
          color: '#0E1113',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          minHeight: 32,
          borderRadius: 999,
          fontWeight: 560,
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: ({ theme }) => ({
          minWidth: 44,
          minHeight: 44,
          borderRadius: 16,
          color: theme.palette.text.primary,
          '&:hover': {
            backgroundColor: alpha(theme.palette.primary.main, 0.1),
          },
        }),
      },
    },
    MuiBottomNavigationAction: {
      styleOverrides: {
        root: ({ theme }) => ({
          minWidth: 56,
          color: theme.palette.text.secondary,
          transition: 'color 180ms ease, transform 180ms ease',
          '&.Mui-selected': {
            color: theme.palette.primary.main,
          },
          '& .MuiBottomNavigationAction-label': {
            fontSize: '0.68rem',
            fontWeight: 560,
          },
        }),
      },
    },
  },
})
