import type { StockHistoryParams, StockHistoryResponse } from '../types/stocks'
import { api } from './api'

export async function fetchStockHistory(
  params: StockHistoryParams,
): Promise<StockHistoryResponse> {
  const { data } = await api.post<StockHistoryResponse>(
    '/stocks/history',
    params,
  )

  return data
}
