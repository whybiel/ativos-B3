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

export type ChartDatasetRow = {
  date: Date
  [symbol: string]: Date | number | null
}
