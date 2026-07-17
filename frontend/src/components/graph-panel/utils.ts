export function formatPeriodLabel(startDate: string, endDate: string): string {
  return `${formatDatePtBr(startDate)} — ${formatDatePtBr(endDate)}`
}

function formatDatePtBr(isoDate: string): string {
  const [year, month, day] = isoDate.split('-')

  if (!year || !month || !day) {
    return isoDate
  }

  return `${day}/${month}/${year}`
}
