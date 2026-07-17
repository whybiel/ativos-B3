import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    primary: {
      main: '#8fb339',
      dark: '#4b5842',
      light: '#b7ce63',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#4b5842',
      light: '#c7d59f',
    },
    background: {
      default: '#daddd8',
      paper: '#ffffff',
    },
    text: {
      primary: '#4b5842',
      secondary: '#5f6b58',
    },
  },
  typography: {
    fontFamily: "'Source Sans 3', sans-serif",
    h1: {
      fontFamily: "'DM Sans', sans-serif",
      fontWeight: 700,
      letterSpacing: '-0.02em',
      color: '#4b5842',
    },
    h2: {
      fontFamily: "'DM Sans', sans-serif",
      fontWeight: 700,
      letterSpacing: '-0.02em',
      color: '#4b5842',
    },
    h5: {
      fontFamily: "'DM Sans', sans-serif",
      fontWeight: 700,
      letterSpacing: '-0.01em',
      color: '#4b5842',
    },
    h6: {
      fontFamily: "'DM Sans', sans-serif",
      fontWeight: 600,
      color: '#4b5842',
    },
    button: {
      fontFamily: "'DM Sans', sans-serif",
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff',
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: 'transparent',
        },
      },
    },
  },
})
