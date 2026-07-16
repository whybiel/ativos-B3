import axios, { AxiosError } from 'axios'
import { AppError } from '../errors/AppError'
import type { BrapiHistoricalResponse } from '../types/stock'

type FetchHistoryParams = {
  symbols: string[]
  startDate: string
  endDate: string
}

export class BrapiProvider {
  private readonly baseUrl = 'https://brapi.dev/api/v2'
  private readonly token?: string

  constructor(token = process.env.BRAPI_TOKEN) {
    this.token = token
  }

  async fetchHistoricalPrices({
    symbols,
    startDate,
    endDate,
  }: FetchHistoryParams): Promise<BrapiHistoricalResponse> {
    if (!this.token) {
      throw new AppError(
        'BRAPI_TOKEN não configurado. Crie um arquivo .env com sua chave (veja .env.example).',
        500
      )
    }

    try {
      const { data } = await axios.get<BrapiHistoricalResponse>(
        `${this.baseUrl}/stocks/historical`,
        {
          params: {
            symbols: symbols.join(','),
            startDate,
            endDate,
            interval: '1d',
            sortOrder: 'asc',
          },
          headers: {
            Authorization: `Bearer ${this.token}`,
          },
          timeout: 15000,
        }
      )

      return data
    } catch (error) {
      throw this.mapError(error)
    }
  }

  private mapError(error: unknown): AppError {
    if (error instanceof AxiosError) {
      const status = error.response?.status
      const apiMessage = error.response?.data?.message

      if (status === 401) {
        return new AppError(
          'Token da Brapi inválido ou ausente. Verifique o BRAPI_TOKEN.',
          401
        )
      }

      if (status === 404) {
        return new AppError(
          apiMessage ?? 'Um ou mais ativos não foram encontrados.',
          404
        )
      }

      if (status === 429) {
        return new AppError(
          'Limite de requisições da Brapi excedido. Tente novamente mais tarde.',
          429
        )
      }

      return new AppError(
        apiMessage ?? 'Falha ao consultar a API de cotação.',
        status && status >= 400 && status < 600 ? status : 502
      )
    }

    return new AppError('Falha inesperada ao consultar a API de cotação.', 502)
  }
}
