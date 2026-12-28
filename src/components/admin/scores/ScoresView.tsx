import { DefaultTemplate } from '@payloadcms/next/templates'
import { Gutter } from '@payloadcms/ui'
import { redirect } from 'next/navigation'
import type { AdminViewServerProps, Payload } from 'payload'
import { relationId } from '../../../lib/relations'
import { byTime } from '../../../lib/tournament/knockout'
import { normalizeTime } from '../../../lib/tournament/time'
import type { Match } from '../../../payload-types'
import ScoreSheet from './ScoreSheet'
import type { Option, OptionCollection, StoredMatch } from './types'

async function getOptions(payload: Payload, collection: OptionCollection): Promise<Option[]> {
  const { docs } = await payload.find({ collection, pagination: false, sort: 'name' })
  return docs.map(({ id, name }) => ({ id: String(id), name }))
}

const toStoredMatch = (match: Match): StoredMatch => ({
  id: match.id,
  time: normalizeTime(match.time ?? ''),
  slot: match.slot ?? undefined,
  pool: match.pool,
  field: match.field ?? '',
  score: match.score ?? '',
  team1: relationId(match.team1),
  team2: relationId(match.team2),
})

export default async function ScoresView({ initPageResult, params, searchParams }: AdminViewServerProps) {
  const { req, locale, permissions, visibleEntities } = initPageResult
  if (!req.user) redirect('/admin/login')

  const [matches, teams, poules, playFields] = await Promise.all([
    req.payload.find({ collection: 'matches', depth: 0, pagination: false }),
    getOptions(req.payload, 'teams'),
    getOptions(req.payload, 'poules'),
    getOptions(req.payload, 'playFields'),
  ])

  return (
    <DefaultTemplate
      i18n={req.i18n}
      locale={locale}
      params={params}
      payload={req.payload}
      permissions={permissions}
      searchParams={searchParams}
      user={req.user}
      visibleEntities={visibleEntities}
    >
      <Gutter>
        <h1>Wedstrijdblad</h1>
        <ScoreSheet matches={matches.docs.map(toStoredMatch).sort(byTime)} options={{ teams, poules, playFields }} />
      </Gutter>
    </DefaultTemplate>
  )
}
