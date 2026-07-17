import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import type { ReactNode } from 'react'

type PageShellProps = {
  children: ReactNode
}

export function PageShell({ children }: PageShellProps) {
  return (
    <Box
      component="div"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Box
        component="header"
        sx={{
          borderBottom: '1px solid',
          borderColor: 'rgba(75, 88, 66, 0.12)',
          bgcolor: 'rgba(255, 255, 255, 0.72)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <Container maxWidth="lg" sx={{ py: { xs: 2.5, sm: 3 } }}>
          <Stack spacing={0.5}>
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '1.75rem', sm: '2.125rem' },
                lineHeight: 1.15,
              }}
            >
              B3 Quotes
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ maxWidth: 520, fontSize: { xs: '0.95rem', sm: '1.05rem' } }}
            >
              Consulte e compare o histórico de preços de ativos da B3.
            </Typography>
          </Stack>
        </Container>
      </Box>

      <Container
        component="main"
        maxWidth="lg"
        sx={{
          flex: 1,
          py: { xs: 3, sm: 4 },
          px: { xs: 2, sm: 3 },
        }}
      >
        {children}
      </Container>
    </Box>
  )
}
