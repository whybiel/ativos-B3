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
      secondary: '#4b5842',
    },
  },
  typography: {
    fontFamily: "'Roboto', sans-serif",
    h5: {
      fontWeight: 700,
      color: '#4b5842',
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
  },
})
