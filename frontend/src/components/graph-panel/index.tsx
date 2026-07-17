import ShowChartIcon from '@mui/icons-material/ShowChart'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import CircularProgress from '@mui/material/CircularProgress'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Graph from '../graph'
import { SummaryCards } from '../summary-cards'
import type { StockHistoryResponse } from '../../types/stocks'
import { formatPeriodLabel } from './utils'

export type GraphPanelProps = {
  data?: StockHistoryResponse | null
  error?: string | null
  isLoading?: boolean
  height?: number
}

export function GraphPanel({
  data,
  error,
  isLoading = false,
  height = 360,
}: GraphPanelProps) {
  const hasSeries = Boolean(data?.series.length)
  const periodLabel =
    data?.meta.startDate && data?.meta.endDate
      ? formatPeriodLabel(data.meta.startDate, data.meta.endDate)
      : null

  return (
    <Paper
      elevation={0}
      sx={{
        flex: 1,
        minWidth: 280,
        p: { xs: 2, sm: 2.5 },
        borderRadius: 3,
        bgcolor: 'background.paper',
        boxShadow: '0 8px 24px rgba(75, 88, 66, 0.12)',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
      }}
    >
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={1.5}
        sx={{
          alignItems: { xs: 'flex-start', sm: 'center' },
          justifyContent: 'space-between',
        }}
      >
        <Box>
          <Typography variant="h6" component="h2">
            Histórico de preços
          </Typography>
          {periodLabel && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
              Período: {periodLabel}
            </Typography>
          )}
        </Box>

        {data?.meta.cached && (
          <Chip
            label="Resposta em cache"
            size="small"
            color="success"
            variant="outlined"
          />
        )}
      </Stack>

      {error && (
        <Alert severity="error" variant="outlined">
          {error}
        </Alert>
      )}

      {isLoading ? (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: height,
          }}
        >
          <CircularProgress />
        </Box>
      ) : hasSeries && data ? (
        <>
          <SummaryCards data={data} />
          <Graph data={data} height={height} />
        </>
      ) : (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1.5,
            minHeight: height,
            px: 2,
            textAlign: 'center',
            border: '1px dashed',
            borderColor: 'rgba(75, 88, 66, 0.22)',
            borderRadius: 2,
            bgcolor: 'rgba(218, 221, 216, 0.35)',
          }}
        >
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: '50%',
              display: 'grid',
              placeItems: 'center',
              bgcolor: 'rgba(143, 179, 57, 0.16)',
              color: 'primary.dark',
            }}
          >
            <ShowChartIcon fontSize="large" />
          </Box>
          <Typography
            variant="subtitle1"
            sx={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}
          >
            Nenhum gráfico para exibir
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 320 }}>
            Selecione os ativos e o período no formulário ao lado e clique em
            Consultar Preços.
          </Typography>
        </Box>
      )}
    </Paper>
  )
}
