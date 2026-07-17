import type { ChartDatasetRow, StockHistoryResponse } from './types'

export function buildChartDataset(
  response: StockHistoryResponse,
): ChartDatasetRow[] {
  const dates = [
    ...new Set(response.series.flatMap((series) => series.points.map((point) => point.date))),
  ].sort()

  const pointsBySymbol = new Map(
    response.series.map((series) => [
      series.symbol,
      new Map(series.points.map((point) => [point.date, point.close])),
    ]),
  )

  return dates.map((date) => {
    const row: ChartDatasetRow = { date: new Date(`${date}T00:00:00`) }

    for (const [symbol, points] of pointsBySymbol) {
      row[symbol] = points.get(date) ?? null
    }

    return row
  })
}

export function dateAxisFormatter(value: Date | number): string {
  const date = value instanceof Date ? value : new Date(value)

  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
  })
}

export function priceFormatter(value: number | null): string {
  if (value == null) {
    return '—'
  }

  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}
