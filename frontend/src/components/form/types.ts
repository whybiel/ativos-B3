import type { FormSchema } from './schema'

export type FormProps = {
  onSubmit: (data: FormSchema) => void | Promise<void>
  isLoading?: boolean
}
