import { createTheme } from '@mui/material/styles';
const font = '"Inter Variable", sans-serif';
export function makeTheme(mode) {
  const dark = mode === 'dark';
  return createTheme({
    palette: {
      mode,
      primary: { main: dark ? '#f0a7af' : '#8b1e2d', contrastText: dark ? '#301016' : '#fff' },
      background: { default: dark ? '#191618' : '#f9f8f6', paper: dark ? '#242022' : '#fff' },
      text: { primary: dark ? '#faf8f4' : '#282425', secondary: dark ? '#c9bfc2' : '#675f5e' },
      divider: dark ? '#514449' : '#e2ded8',
    },
    shape: { borderRadius: 0 },
    typography: {
      fontFamily: font,
      button: { textTransform: 'none', fontSize: '0.9375rem', fontWeight: 600 },
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            minHeight: 44,
            paddingInline: 18,
            gap: 8,
            transition: 'background-color .18s, box-shadow .18s, transform .18s',
            '&:active': { transform: 'translateY(1px)' },
          },
          contained: {
            boxShadow: '0 4px 10px rgba(67,16,25,.12)',
            '&:hover': { boxShadow: '0 6px 16px rgba(67,16,25,.2)' },
          },
        },
      },
      MuiIconButton: { styleOverrides: { root: { borderRadius: 0, width: 44, height: 44 } } },
      MuiCard: { defaultProps: { elevation: 0 } },
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
      MuiTextField: { defaultProps: { fullWidth: true } },
      MuiDialogTitle: {
        styleOverrides: {
          root: { fontFamily: '"Montserrat Variable", sans-serif', fontWeight: 700 },
        },
      },
    },
  });
}
