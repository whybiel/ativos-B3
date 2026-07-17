import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import type { StockHistoryResponse } from '../../types/stocks'
import {
  buildStockSummaries,
  formatPrice,
  formatVariation,
} from './utils'

export type SummaryCardsProps = {
  data: StockHistoryResponse
}

export function SummaryCards({ data }: SummaryCardsProps) {
  const summaries = buildStockSummaries(data)

  if (!summaries.length) {
    return null
  }

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, 1fr)',
          lg: 'repeat(3, 1fr)',
        },
        gap: 1.5,
      }}
    >
      {summaries.map((summary) => {
        const isPositive = summary.variationPercent >= 0

        return (
          <Paper
            key={summary.symbol}
            elevation={0}
            sx={{
              p: 2,
              borderRadius: 2,
              border: '1px solid',
              borderColor: 'rgba(75, 88, 66, 0.14)',
              bgcolor: 'rgba(218, 221, 216, 0.28)',
            }}
          >
            <Stack spacing={1.25}>
              <Stack
                direction="row"
                sx={{
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 1,
                }}
              >
                <Typography
                  variant="subtitle1"
                  sx={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700 }}
                >
                  {summary.symbol}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 700,
                    fontFamily: "'DM Sans', sans-serif",
                    color: isPositive ? 'primary.dark' : 'error.main',
                  }}
                >
                  {formatVariation(summary.variationPercent)}
                </Typography>
              </Stack>

              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 1,
                }}
              >
                <Metric label="Início" value={formatPrice(summary.startPrice)} />
                <Metric label="Fim" value={formatPrice(summary.endPrice)} />
                <Metric label="Mín." value={formatPrice(summary.min)} />
                <Metric label="Máx." value={formatPrice(summary.max)} />
              </Box>
            </Stack>
          </Paper>
        )
      })}
    </Box>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="body2" sx={{ fontWeight: 600 }}>
        {value}
      </Typography>
    </Box>
  )
}
