type Relation<T> = number | T | null | undefined

/** Narrows a Payload relationship to its document, or undefined when empty or not populated. */
export function populated<T extends object>(relation: Relation<T>): T | undefined {
  return typeof relation === 'object' && relation ? relation : undefined
}

/** The id of a Payload relationship as a string, whether or not it is populated. */
export function relationId(relation: Relation<{ id: number }>): string {
  return String(populated(relation)?.id ?? relation ?? '')
}
