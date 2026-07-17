import axios, { type AxiosError } from 'axios'
import type { ApiErrorBody } from '../types/stocks'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
})

export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiErrorBody>
    return axiosError.response?.data?.message ?? axiosError.message
  }

  if (error instanceof Error) {
    return error.message
  }

  return 'Erro inesperado ao consultar a API'
}
