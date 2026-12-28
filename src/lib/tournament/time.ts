/** Strictly parses times such as `9u` and `9u35` to minutes since midnight. */
export function parseTime(time: string): number | null {
  const match = time.trim().match(/^([01]?\d|2[0-3])u([0-5]\d)?$/)
  return match ? Number(match[1]) * 60 + Number(match[2] ?? 0) : null
}

/** Lenient variant for sorting: anything that does not contain a time sorts first. */
export function timeToMinutes(time: string): number {
  const match = time.match(/(\d+)u\s*(\d+)?/)
  return match ? Number(match[1]) * 60 + Number(match[2] ?? 0) : 0
}

const pad = (value: number) => String(value).padStart(2, '0')

/** Rewrites times such as `9:00` or `11u00` to `9u` and `11u`, and leaves anything else as it is. */
export function normalizeTime(time: string): string {
  const match = time.trim().match(/^([01]?\d|2[0-3])[u:.]([0-5]\d)?$/)
  if (!match) return time
  const [, hours, minutes = '00'] = match
  return `${Number(hours)}u${minutes === '00' ? '' : minutes}`
}

/** The `hh:mm` value of a time input, or an empty string without a valid time. */
export function toClock(time: string): string {
  const total = parseTime(time)
  return total === null ? '' : `${pad(Math.floor(total / 60))}:${pad(total % 60)}`
}
