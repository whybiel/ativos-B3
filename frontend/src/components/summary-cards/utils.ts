import type { StockHistoryResponse, StockHistorySeries } from '../../types/stocks'

export type StockSummary = {
  symbol: string
  startPrice: number
  endPrice: number
  variationPercent: number
  min: number
  max: number
}

export function buildStockSummaries(
  response: StockHistoryResponse,
): StockSummary[] {
  return response.series
    .map(buildSeriesSummary)
    .filter((summary): summary is StockSummary => summary != null)
}

function buildSeriesSummary(series: StockHistorySeries): StockSummary | null {
  if (!series.points.length) {
    return null
  }

  const points = [...series.points].sort((a, b) => a.date.localeCompare(b.date))
  const closes = points.map((point) => point.close)
  const startPrice = closes[0]
  const endPrice = closes[closes.length - 1]
  const min = Math.min(...closes)
  const max = Math.max(...closes)
  const variationPercent =
    startPrice === 0 ? 0 : ((endPrice - startPrice) / startPrice) * 100

  return {
    symbol: series.symbol,
    startPrice,
    endPrice,
    variationPercent,
    min,
    max,
  }
}

export function formatPrice(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

export function formatVariation(value: number): string {
  const sign = value > 0 ? '+' : ''
  return `${sign}${value.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}%`
}
