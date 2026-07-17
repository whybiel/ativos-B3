import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from 'react-hook-form'
import { useTheme, type Theme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import OutlinedInput from '@mui/material/OutlinedInput'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import FormControl from '@mui/material/FormControl'
import FormHelperText from '@mui/material/FormHelperText'
import Select, { type SelectChangeEvent } from '@mui/material/Select'
import type { MultipleSelectOption } from './types'

const ITEM_HEIGHT = 48
const ITEM_PADDING_TOP = 8

const MenuProps = {
  slotProps: {
    paper: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 250,
      },
    },
  },
}

function getStyles(value: string, selected: string[], theme: Theme) {
  return {
    fontWeight: selected.includes(value)
      ? theme.typography.fontWeightMedium
      : theme.typography.fontWeightRegular,
  }
}

export type MultipleSelectProps<T extends FieldValues> = {
  name: FieldPath<T>
  control: Control<T>
  label: string
  options: MultipleSelectOption[]
  disabled?: boolean
  fullWidth?: boolean
}

export default function MultipleSelect<T extends FieldValues>({
  name,
  control,
  label,
  options,
  disabled = false,
  fullWidth = true,
}: MultipleSelectProps<T>) {
  const theme = useTheme()
  const labelId = `${String(name)}-label`

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => {
        const selectedValues: string[] = Array.isArray(field.value)
          ? field.value
          : []

        const handleChange = (event: SelectChangeEvent<string[]>) => {
          const { value } = event.target
          field.onChange(typeof value === 'string' ? value.split(',') : value)
        }

        const handleDelete = (valueToDelete: string) => {
          field.onChange(selectedValues.filter((value) => value !== valueToDelete))
        }

        const getOptionLabel = (value: string) =>
          options.find((option) => option.value === value)?.label ?? value

        return (
          <FormControl
            fullWidth={fullWidth}
            error={!!fieldState.error}
            disabled={disabled}
          >
            <InputLabel id={labelId}>{label}</InputLabel>
            <Select<string[]>
              labelId={labelId}
              id={String(name)}
              multiple
              value={selectedValues}
              onChange={handleChange}
              onBlur={field.onBlur}
              inputRef={field.ref}
              input={<OutlinedInput label={label} />}
              MenuProps={MenuProps}
              renderValue={(selected) => (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {selected.map((value) => (
                    <Chip
                      key={value}
                      label={getOptionLabel(value)}
                      size="small"
                      onDelete={
                        disabled ? undefined : () => handleDelete(value)
                      }
                      onMouseDown={(event) => {
                        event.stopPropagation()
                        event.preventDefault()
                      }}
                    />
                  ))}
                </Box>
              )}
            >
              {options.map((option) => (
                <MenuItem
                  key={option.value}
                  value={option.value}
                  style={getStyles(option.value, selectedValues, theme)}
                >
                  {option.label}
                </MenuItem>
              ))}
            </Select>
            {fieldState.error?.message && (
              <FormHelperText>{fieldState.error.message}</FormHelperText>
            )}
          </FormControl>
        )
      }}
    />
  )
}

export type { MultipleSelectOption } from './types'
