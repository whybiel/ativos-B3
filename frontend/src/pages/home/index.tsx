import Box from '@mui/material/Box'
import { Form } from '../../components/form'
import type { FormSchema } from '../../components/form/schema'
import { GraphPanel } from '../../components/graph-panel'
import { PageShell } from '../page-shell'
import { useStockHistory } from '../../hooks/useStockHistory'

export default function Home() {
  const { data, error, isLoading, fetchHistory } = useStockHistory()

  async function handleSubmit(formData: FormSchema) {
    await fetchHistory({
      symbols: formData.stock,
      startDate: formData.timeStart,
      endDate: formData.timeEnd,
    })
  }

  return (
    <PageShell>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: { xs: 2, sm: 2.5 },
          alignItems: 'stretch',
        }}
      >
        <Form onSubmit={handleSubmit} isLoading={isLoading} />
        <GraphPanel
          data={data}
          error={error}
          isLoading={isLoading}
          height={360}
        />
      </Box>
    </PageShell>
  )
}
