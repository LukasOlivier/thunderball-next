import { APIError, type CollectionBeforeValidateHook } from 'payload'
import { knockoutSize, sectionOf } from '../../lib/tournament/sections'
import type { Match } from '../../payload-types'

/** Prevents adding more matches to a knockout round than the bracket allows. */
export const limitKnockoutRound: CollectionBeforeValidateHook<Match> = async ({ data, originalDoc, req }) => {
  if (!data?.pool) return data

  const round = sectionOf(data.pool)
  const limit = knockoutSize(round)
  const staysInRound = originalDoc?.pool && sectionOf(originalDoc.pool) === round
  if (!limit || staysInRound) return data

  const { docs } = await req.payload.find({ collection: 'matches', depth: 0, pagination: false, req })
  const others = docs.filter((match) => sectionOf(match.pool) === round && match.id !== originalDoc?.id)
  if (others.length >= limit) {
    throw new APIError(`${round} mag maximaal ${limit} wedstrijd(en) hebben`, 400, undefined, true)
  }
  return data
}
