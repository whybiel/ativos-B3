import { MemoryCache } from '../cache/MemoryCache'
import { AppError } from '../errors/AppError'
import { BrapiProvider } from '../providers/BrapiProvider'
import type { StockHistoryInput } from '../schemas/stockHistory.schema'
import type {
  StockHistoryPoint,
  StockHistoryResponse,
  StockHistorySeries,
} from '../types/stock'

const ONE_HOUR_MS = 60 * 60 * 1000

export class StockService {
  private readonly cache: MemoryCache

  constructor(
    private readonly brapiProvider: BrapiProvider,
    cache?: MemoryCache
  ) {
    this.cache = cache ?? new MemoryCache(ONE_HOUR_MS)
  }

  async getHistory(input: StockHistoryInput): Promise<StockHistoryResponse> {
    const cacheKey = this.buildCacheKey(input)
    const cached = this.cache.get<StockHistorySeries[]>(cacheKey)

    if (cached) {
      return {
        series: cached,
        meta: {
          startDate: input.startDate,
          endDate: input.endDate,
          cached: true,
        },
      }
    }

    const response = await this.brapiProvider.fetchHistoricalPrices(input)

    if (!response.results?.length) {
      throw new AppError('Nenhum dado histórico encontrado para os ativos informados.', 404)
    }

    const series = response.results.map((result) => ({
      symbol: result.symbol,
      points: this.mapPoints(result.data.historicalDataPrice ?? []),
    }))

    this.cache.set(cacheKey, series)

    return {
      series,
      meta: {
        startDate: input.startDate,
        endDate: input.endDate,
        cached: false,
      },
    }
  }

  private mapPoints(
    prices: Array<{ date: number; close: number }>
  ): StockHistoryPoint[] {
    return prices.map((price) => ({
      date: this.formatDate(price.date),
      close: price.close,
    }))
  }

  private formatDate(unixTimestamp: number): string {
    return new Date(unixTimestamp * 1000).toISOString().slice(0, 10)
  }

  private buildCacheKey(input: StockHistoryInput): string {
    const symbols = [...input.symbols].sort().join(',')
    return `${symbols}:${input.startDate}:${input.endDate}`
  }
}
