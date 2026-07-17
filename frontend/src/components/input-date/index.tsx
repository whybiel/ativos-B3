import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from 'react-hook-form'
import TextField from '@mui/material/TextField'

export type InputDateProps<T extends FieldValues> = {
  name: FieldPath<T>
  control: Control<T>
  label: string
  disabled?: boolean
  fullWidth?: boolean
}

export default function InputDate<T extends FieldValues>({
  name,
  control,
  label,
  disabled = false,
  fullWidth = true,
}: InputDateProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <TextField
          {...field}
          value={field.value ?? ''}
          id={String(name)}
          type="date"
          label={label}
          disabled={disabled}
          fullWidth={fullWidth}
          error={!!fieldState.error}
          helperText={fieldState.error?.message}
          slotProps={{
            inputLabel: { shrink: true },
          }}
        />
      )}
    />
  )
}
