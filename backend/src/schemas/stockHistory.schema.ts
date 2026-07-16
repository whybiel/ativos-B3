import { z } from 'zod'

const dateStringSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Data deve estar no formato YYYY-MM-DD')
  .refine((value) => !Number.isNaN(Date.parse(value)), 'Data inválida')

export const stockHistorySchema = z
  .object({
    symbols: z
      .array(
        z
          .string()
          .trim()
          .min(1, 'Ticker não pode ser vazio')
          .transform((value) => value.toUpperCase())
      )
      .min(1, 'Informe ao menos um ativo')
      .transform((symbols) => [...new Set(symbols)]),
    startDate: dateStringSchema,
    endDate: dateStringSchema,
  })
  .refine((data) => data.startDate <= data.endDate, {
    message: 'A data de início deve ser anterior ou igual à data de fim',
    path: ['startDate'],
  })

export type StockHistoryInput = z.infer<typeof stockHistorySchema>
