import { LineChart } from '@mui/x-charts/LineChart'
import type { XAxis } from '@mui/x-charts/models'
import {
  buildChartDataset,
  dateAxisFormatter,
  priceFormatter,
} from './utils'
import type { StockHistoryResponse } from './types'

export type GraphProps = {
  data?: StockHistoryResponse | null
  height?: number
}

export default function Graph({ data, height = 300 }: GraphProps) {
  if (!data?.series.length) {
    return null
  }

  const dataset = buildChartDataset(data)
  const symbols = data.series.map((series) => series.symbol)

  const xAxis: XAxis<'time'>[] = [
    {
      dataKey: 'date',
      scaleType: 'time',
      valueFormatter: dateAxisFormatter,
    },
  ]

  const series = symbols.map((symbol) => ({
    dataKey: symbol,
    label: symbol,
    valueFormatter: priceFormatter,
    connectNulls: true,
  }))

  return (
    <LineChart
      dataset={dataset}
      xAxis={xAxis}
      yAxis={[{ valueFormatter: priceFormatter, width: 'auto' }]}
      series={series}
      height={height}
      grid={{ vertical: true, horizontal: false }}
      slotProps={{
        legend: {
          direction: 'horizontal',
          position: { vertical: 'top', horizontal: 'center' },
        },
      }}
    />
  )
}

export type { StockHistoryResponse, StockHistorySeries, StockHistoryPoint } from './types'
