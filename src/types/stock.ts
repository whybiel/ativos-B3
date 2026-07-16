export type StockHistoryPoint = {
  date: string
  close: number
}

export type StockHistorySeries = {
  symbol: string
  points: StockHistoryPoint[]
}

export type StockHistoryResponse = {
  series: StockHistorySeries[]
  meta: {
    startDate: string
    endDate: string
    cached: boolean
  }
}

export type BrapiHistoricalPrice = {
  date: number
  open: number
  high: number
  low: number
  close: number
  volume: number
  adjustedClose: number
}

export type BrapiHistoricalResult = {
  requestedSymbol: string
  symbol: string
  changed: boolean
  data: {
    usedInterval: string
    usedRange?: string
    historicalDataPrice: BrapiHistoricalPrice[]
  }
}

export type BrapiHistoricalResponse = {
  results: BrapiHistoricalResult[]
  requestedAt: string
  took: number
}
