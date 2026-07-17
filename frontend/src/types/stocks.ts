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

export type StockHistoryParams = {
  symbols: string[]
  startDate: string
  endDate: string
}

export type ApiErrorBody = {
  error: boolean
  message: string
  issues?: Array<{
    path: string
    message: string
  }>
}
