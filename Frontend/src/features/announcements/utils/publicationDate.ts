const PUBLICATION_DATE_PATTERN =
  /^(\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2})$/

export function parsePublicationDate(value: string): Date | null {
  const match = PUBLICATION_DATE_PATTERN.exec(value)

  if (!match) {
    return null
  }

  const [, monthText, dayText, yearText, hourText, minuteText] =
    match

  const month = Number(monthText)
  const day = Number(dayText)
  const year = Number(yearText)
  const hour = Number(hourText)
  const minute = Number(minuteText)

  const date = new Date(
    year,
    month - 1,
    day,
    hour,
    minute,
    0,
    0,
  )

  const isValid =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day &&
    date.getHours() === hour &&
    date.getMinutes() === minute

  return isValid ? date : null
}

export function formatPublicationDateInput(
  isoDate: string,
): string {
  const date = new Date(isoDate)

  if (Number.isNaN(date.getTime())) {
    return ''
  }

  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const year = date.getFullYear()
  const hour = String(date.getHours()).padStart(2, '0')
  const minute = String(date.getMinutes()).padStart(2, '0')

  return `${month}/${day}/${year} ${hour}:${minute}`
}