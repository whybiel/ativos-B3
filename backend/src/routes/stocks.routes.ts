import { Router } from 'express'
import { StockController } from '../controllers/StockController'
import { BrapiProvider } from '../providers/BrapiProvider'
import { StockService } from '../services/StockService'

const stocksRoutes = Router()

const brapiProvider = new BrapiProvider()
const stockService = new StockService(brapiProvider)
const stockController = new StockController(stockService)

stocksRoutes.post('/history', stockController.history)

export { stocksRoutes }
