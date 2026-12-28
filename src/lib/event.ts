/** Whether the event has begun. Without a start date it never has. */
export function hasStarted(eventStart: string | null | undefined): boolean {
  return Boolean(eventStart) && Date.now() >= Date.parse(eventStart as string)
}
