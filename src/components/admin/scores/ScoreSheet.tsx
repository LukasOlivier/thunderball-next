'use client'

import { useState } from 'react'
import { findIssues } from '../../../lib/tournament/issues'
import { isConsolation, isPoule, sectionOf, sections } from '../../../lib/tournament/sections'
import ConfigCard from './ConfigCard'
import IssueList from './IssueList'
import { nextPouleName, withUsedNames } from './options'
import SectionCard from './SectionCard'
import type { OptionLists, StoredMatch } from './types'
import { useScoreSheet } from './useScoreSheet'
import './scores.css'

const tabs = [
  { id: 'poules', label: 'Poules' },
  { id: 'knockout', label: 'Knock-out' },
  { id: 'consolation', label: 'Verliezers' },
  { id: 'config', label: 'Configuratie' },
] as const

type TabId = (typeof tabs)[number]['id']

const consolationSections = sections.filter(isConsolation)
const knockoutSections = sections.filter((name) => !isPoule(name) && !isConsolation(name))

type Props = { matches: StoredMatch[]; options: OptionLists }

export default function ScoreSheet({ matches: storedMatches, options: storedOptions }: Props) {
  const [tab, setTab] = useState<TabId>('poules')
  const sheet = useScoreSheet(storedMatches, storedOptions)
  const { matches, options } = sheet

  const poules = withUsedNames(options.poules, matches.map((m) => sectionOf(m.pool)).filter(isPoule))
  const fields = withUsedNames(
    options.playFields,
    matches.map((m) => m.field),
  )
  const issues = findIssues(matches, options.teams)
  const flagged = new Set(issues.flatMap((issue) => issue.keys))

  const visibleSections: Record<TabId, string[]> = {
    poules: poules.map((poule) => poule.name),
    knockout: knockoutSections,
    consolation: consolationSections,
    config: [],
  }

  return (
    <div className="ws">
      <div className="ws-bar">
        <div className="ws-tabs">
          {tabs.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </div>
        <span className="ws-status" role="status">
          {sheet.status}
        </span>
      </div>
      <IssueList issues={issues} />
      {tab === 'config' && (
        <div className="ws-grid">
          <ConfigCard
            title="Ploegen"
            items={options.teams}
            isUsed={(team) => matches.some((m) => m.team1 === team.id || m.team2 === team.id)}
            onAdd={(name) => sheet.addOption('teams', name)}
            onRemove={(team) => sheet.removeOption('teams', team)}
            onRename={(team, name) => sheet.renameOption('teams', team, name)}
          />
          <ConfigCard
            title="Velden"
            items={fields}
            isUsed={(field) => matches.some((m) => m.field === field.name)}
            onAdd={(name) => sheet.addOption('playFields', name)}
            onRemove={(field) => sheet.removeOption('playFields', field)}
          />
          <ConfigCard
            title="Poules"
            items={poules}
            isUsed={(poule) => matches.some((m) => sectionOf(m.pool) === poule.name)}
            nextName={nextPouleName(poules)}
            onAdd={(name) => sheet.addOption('poules', name)}
            onRemove={(poule) => sheet.removeOption('poules', poule)}
          />
        </div>
      )}
      <div className="ws-grid">
        {visibleSections[tab].map((name) => (
          <SectionCard
            key={name}
            name={name}
            matches={matches.filter((m) => sectionOf(m.pool) === name)}
            savedMatches={sheet.savedMatches}
            teams={options.teams}
            fields={fields}
            flagged={flagged}
            onEdit={sheet.editMatch}
            onSave={sheet.saveMatch}
            onRemove={sheet.removeMatch}
            onAdd={() => sheet.addMatch(name)}
            onFill={() => sheet.fillRound(name, poules.length)}
          />
        ))}
      </div>
    </div>
  )
}
