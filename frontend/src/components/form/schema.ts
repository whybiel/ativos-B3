import { z } from 'zod'

const dateStringSchema = z
  .string()
  .min(1, 'Campo obrigatório')
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Data inválida')

export const formSchema = z
  .object({
    stock: z.array(z.string()),
    timeStart: dateStringSchema,
    timeEnd: dateStringSchema,
  })
  .refine((data) => data.timeStart <= data.timeEnd, {
    message: 'A data de início deve ser anterior ou igual à data de fim',
    path: ['timeEnd'],
  })
  .refine((data) => data.stock.length > 0, {
    message: 'Selecione ao menos um ativo',
    path: ['stock'],
  })

export type FormSchema = z.infer<typeof formSchema>
