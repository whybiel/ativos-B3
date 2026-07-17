export type {
  StockHistoryPoint,
  StockHistorySeries,
  StockHistoryResponse,
} from '../../types/stocks'

export type ChartDatasetRow = {
  date: Date
  [symbol: string]: Date | number | null
}
