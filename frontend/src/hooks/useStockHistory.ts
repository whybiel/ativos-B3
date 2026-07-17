import { useState } from 'react'
import { getApiErrorMessage } from '../services/api'
import { fetchStockHistory } from '../services/stocks'
import type {
  StockHistoryParams,
  StockHistoryResponse,
} from '../types/stocks'

export function useStockHistory() {
  const [data, setData] = useState<StockHistoryResponse | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  async function fetchHistory(params: StockHistoryParams) {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetchStockHistory(params)
      setData(response)
      return response
    } catch (err) {
      setError(getApiErrorMessage(err))
      return null
    } finally {
      setIsLoading(false)
    }
  }

  function reset() {
    setData(null)
    setError(null)
  }

  return {
    data,
    error,
    isLoading,
    fetchHistory,
    reset,
  }
}
