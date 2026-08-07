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
      default: '#12161A',
      paper: '#181D21',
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
    h1: { fontSize: '1.62rem', lineHeight: 1.16, fontWeight: 700, letterSpacing: '-0.035em' },
    h2: { fontSize: '1.42rem', lineHeight: 1.18, fontWeight: 700, letterSpacing: '-0.025em' },
    h3: { fontSize: '1.28rem', lineHeight: 1.22, fontWeight: 680, letterSpacing: '-0.02em' },
    h4: { fontSize: '1.16rem', lineHeight: 1.25, fontWeight: 680, letterSpacing: '-0.018em' },
    h5: { fontSize: '1rem', lineHeight: 1.28, fontWeight: 660 },
    h6: { fontSize: '1rem', lineHeight: 1.35, fontWeight: 600 },
    subtitle1: { fontSize: '0.98rem', lineHeight: 1.45, fontWeight: 500 },
    subtitle2: { fontSize: '0.88rem', lineHeight: 1.45, fontWeight: 500 },
    body1: { fontSize: '0.9rem', lineHeight: 1.52, fontWeight: 400 },
    body2: { fontSize: '0.82rem', lineHeight: 1.42, fontWeight: 400 },
    caption: { fontSize: '0.72rem', lineHeight: 1.32, fontWeight: 480 },
    button: { fontSize: '0.88rem', fontWeight: 620, textTransform: 'none' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          background:
            'radial-gradient(circle at 50% -8%, rgba(116,184,62,0.14), rgba(116,184,62,0) 32%), linear-gradient(180deg, #151A1E 0%, #12161A 58%, #0F1316 100%)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: '#181D21',
          backgroundImage: 'linear-gradient(180deg, rgba(255,255,255,0.035), rgba(255,255,255,0))',
          border: `1px solid ${theme.palette.divider}`,
          boxShadow: '0 16px 34px rgba(0,0,0,0.26)',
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
