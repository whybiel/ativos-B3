export type PeriodPreset = '7D' | '1M' | '3M' | 'YTD'

export type PeriodRange = {
  startDate: string
  endDate: string
}

const PRESET_LABELS: Record<PeriodPreset, string> = {
  '7D': '7D',
  '1M': '1M',
  '3M': '3M',
  YTD: 'YTD',
}

export const PERIOD_PRESETS: PeriodPreset[] = ['7D', '1M', '3M', 'YTD']

export function getPeriodPresetLabel(preset: PeriodPreset): string {
  return PRESET_LABELS[preset]
}

export function resolvePeriodRange(
  preset: PeriodPreset,
  referenceDate = new Date(),
): PeriodRange {
  const end = startOfDay(referenceDate)
  const start = startOfDay(referenceDate)

  switch (preset) {
    case '7D':
      start.setDate(start.getDate() - 7)
      break
    case '1M':
      start.setMonth(start.getMonth() - 1)
      break
    case '3M':
      start.setMonth(start.getMonth() - 3)
      break
    case 'YTD':
      start.setMonth(0, 1)
      break
  }

  return {
    startDate: toIsoDate(start),
    endDate: toIsoDate(end),
  }
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function toIsoDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}
