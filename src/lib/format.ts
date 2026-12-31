const asOfFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
})

export const formatAsOf = (isoDate: string): string =>
  asOfFormat.format(new Date(`${isoDate}T00:00:00Z`))
