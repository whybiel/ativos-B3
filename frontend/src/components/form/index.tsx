import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import SearchIcon from '@mui/icons-material/Search'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import CircularProgress from '@mui/material/CircularProgress'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { formSchema, type FormSchema } from './schema'
import type { FormProps } from './types'
import {
  PERIOD_PRESETS,
  getPeriodPresetLabel,
  resolvePeriodRange,
  type PeriodPreset,
} from './period'
import InputDate from '../input-date'
import MultipleSelect from '../multiple-select'

const options = [
  { label: 'PETR4', value: 'PETR4' },
  { label: 'VALE3', value: 'VALE3' },
  { label: 'ITUB4', value: 'ITUB4' },
]

export const Form = ({ onSubmit, isLoading = false }: FormProps) => {
  const [selectedPreset, setSelectedPreset] = useState<PeriodPreset | null>(null)

  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      stock: [],
      timeStart: '',
      timeEnd: '',
    },
  })

  function handlePeriodPreset(preset: PeriodPreset) {
    const range = resolvePeriodRange(preset)
    form.setValue('timeStart', range.startDate, {
      shouldDirty: true,
      shouldValidate: true,
    })
    form.setValue('timeEnd', range.endDate, {
      shouldDirty: true,
      shouldValidate: true,
    })
    setSelectedPreset(preset)
  }

  return (
    <Paper
      elevation={0}
      sx={{
        width: '100%',
        maxWidth: { xs: '100%', md: 380 },
        flexShrink: 0,
        p: { xs: 3, sm: 3.5 },
        borderRadius: 3,
        bgcolor: 'background.paper',
        boxShadow: '0 8px 24px rgba(75, 88, 66, 0.12)',
      }}
    >
      <FormProvider {...form}>
        <Box
          component="form"
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
        >
          <Typography variant="h6" component="h2" sx={{ mb: 0.75 }}>
            Parâmetros da consulta
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Escolha os ativos e o intervalo para montar o gráfico.
          </Typography>

          <Stack spacing={2.5}>
            <MultipleSelect
              name="stock"
              label="Ativos B3 (ex: PETR4, VALE3)"
              control={form.control}
              options={options}
            />

            <Box>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: 'block', mb: 1 }}
              >
                Atalhos de período
              </Typography>
              <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
                {PERIOD_PRESETS.map((preset) => (
                  <Chip
                    key={preset}
                    label={getPeriodPresetLabel(preset)}
                    clickable
                    disabled={isLoading}
                    color={selectedPreset === preset ? 'primary' : 'default'}
                    variant={selectedPreset === preset ? 'filled' : 'outlined'}
                    onClick={() => handlePeriodPreset(preset)}
                    sx={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 600,
                    }}
                  />
                ))}
              </Stack>
            </Box>

            <InputDate
              name="timeStart"
              label="Data Início"
              control={form.control}
              onValueChange={() => setSelectedPreset(null)}
            />
            <InputDate
              name="timeEnd"
              label="Data Fim"
              control={form.control}
              onValueChange={() => setSelectedPreset(null)}
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
              fullWidth
              disabled={isLoading}
              startIcon={
                isLoading ? (
                  <CircularProgress size={18} color="inherit" />
                ) : (
                  <SearchIcon />
                )
              }
              sx={{
                mt: 1,
                py: 1.25,
                bgcolor: 'var(--lime-moss)',
                '&:hover': {
                  bgcolor: 'var(--ebony)',
                },
              }}
            >
              {isLoading ? 'Consultando...' : 'Consultar Preços'}
            </Button>
          </Stack>
        </Box>
      </FormProvider>
    </Paper>
  )
}
