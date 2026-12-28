import { DefaultTemplate } from '@payloadcms/next/templates'
import { Gutter } from '@payloadcms/ui'
import { redirect } from 'next/navigation'
import type { AdminViewServerProps } from 'payload'
import Scores from './Scores'

const minutes = (time: string) => {
  const m = time.match(/(\d+)u\s*(\d+)?/)
  return m ? Number(m[1]) * 60 + Number(m[2] ?? 0) : 0
}

export default async function ScoresView({ initPageResult, params, searchParams }: AdminViewServerProps) {
  const { req, locale, permissions, visibleEntities } = initPageResult
  if (!req.user) redirect('/admin/login')
  const { docs } = await req.payload.find({
    collection: 'matches',
    depth: 1,
    pagination: false,
  })
  const found = await req.payload.find({
    collection: 'teams',
    pagination: false,
    sort: 'name',
  })
  const teams = found.docs.map((team) => ({
    id: String(team.id),
    name: team.name,
  }))
  const list = async (collection: 'poules' | 'playFields') => {
    const result = await req.payload.find({
      collection,
      pagination: false,
      sort: 'name',
    })
    return result.docs.map((doc) => ({
      id: String(doc.id),
      name: doc.name,
    }))
  }
  const [poules, playFields] = await Promise.all([list('poules'), list('playFields')])
  const matches = docs
    .map((m) => ({
      id: m.id,
      time: (m.time ?? '') as string,
      slot: (m.slot ?? undefined) as number | undefined,
      pool: m.pool as string,
      field: (m.field ?? '') as string,
      score: (m.score ?? '') as string,
      team1: String((typeof m.team1 === 'object' && m.team1 ? m.team1.id : m.team1) ?? ''),
      team2: String((typeof m.team2 === 'object' && m.team2 ? m.team2.id : m.team2) ?? ''),
    }))
    .sort((a, b) => minutes(a.time) - minutes(b.time) || a.field.localeCompare(b.field))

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
        <Scores matches={matches} teams={teams} poules={poules} playFields={playFields} />
      </Gutter>
    </DefaultTemplate>
  )
}
