import express from 'express'
import cors from 'cors'
 
import { stocksRoutes } from './routes/stocks.routes'
import { errorHandler } from './middlewares/errorHandler'

const app = express()

app.use(cors())
app.use(express.json())
 
app.use('/stocks', stocksRoutes)

app.use(errorHandler)

export { app }
