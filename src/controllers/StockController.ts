import { NextFunction, Request, Response } from 'express'
import { stockHistorySchema } from '../schemas/stockHistory.schema'
import { StockService } from '../services/StockService'

export class StockController {
  constructor(private readonly stockService: StockService) {}

  history = async (request: Request, response: Response, next: NextFunction) => {
    try {
      const input = stockHistorySchema.parse(request.body)
      const data = await this.stockService.getHistory(input)

      return response.json(data)
    } catch (error) {
      return next(error)
    }
  }
}
