import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import SearchIcon from '@mui/icons-material/Search'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { formSchema, type FormSchema } from './schema'
import InputDate from '../input-date'
import MultipleSelect from '../multiple-select'

const options = [
  { label: 'PETR4', value: 'PETR4' },
  { label: 'VALE3', value: 'VALE3' },
  { label: 'ITUB4', value: 'ITUB4' },
]

export const Form = () => {
  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      stock: [],
      timeStart: '',
      timeEnd: '',
    },
  })

  const onSubmit = (data: FormSchema) => {
    console.log(data)
  }

  return (
    <Paper
      elevation={0}
      sx={{
        width: '100%',
        maxWidth: 420,
        p: { xs: 3, sm: 4 },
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
          <Typography variant="h5" component="h1" sx={{ mb: 3 }}>
            Consultar Preços de Ativos
          </Typography>

          <Stack spacing={2.5}>
            <MultipleSelect
              name="stock"
              label="Ativos B3 (ex: PETR4, VALE3)"
              control={form.control}
              options={options}
            />
            <InputDate
              name="timeStart"
              label="Data Início"
              control={form.control}
            />
            <InputDate
              name="timeEnd"
              label="Data Fim"
              control={form.control}
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="large"
              fullWidth
              startIcon={<SearchIcon />}
              sx={{
                mt: 1,
                py: 1.25,
                bgcolor: 'var(--lime-moss)',
                '&:hover': {
                  bgcolor: 'var(--ebony)',
                },
              }}
            >
              Consultar Preços
            </Button>
          </Stack>
        </Box>
      </FormProvider>
    </Paper>
  )
}
