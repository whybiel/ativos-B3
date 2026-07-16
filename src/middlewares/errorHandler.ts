import { NextFunction, Request, Response } from 'express'
import { ZodError } from 'zod'
import { AppError } from '../errors/AppError'

export function errorHandler(
  error: unknown,
  _request: Request,
  response: Response,
  _next: NextFunction
) {
  if (error instanceof ZodError) {
    return response.status(400).json({
      error: true,
      message: 'Dados inválidos',
      issues: error.issues.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message,
      })),
    })
  }

  if (error instanceof AppError) {
    return response.status(error.statusCode).json({
      error: true,
      message: error.message,
    })
  }

  console.error(error)

  return response.status(500).json({
    error: true,
    message: 'Erro interno do servidor',
  })
}
