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
