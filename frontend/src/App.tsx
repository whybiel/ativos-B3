import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import Box from '@mui/material/Box'
import { Form } from './components/form'
import { theme } from './theme'

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        component="main"
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          gap: 3,
          flexWrap: 'wrap',
          p: { xs: 2, sm: 4 },
          bgcolor: 'var(--alabaster-grey)',
        }}
      >
        <Form />
      </Box>
    </ThemeProvider>
  )
}
