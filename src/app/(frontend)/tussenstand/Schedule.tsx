'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

type Row = Record<string, string>

const stages = ['Kwartfinale', 'Halve finale', 'Finale']
const rank = (pool: string) =>
  pool.includes('Halve finale') ? 2 : pool.includes('Kwartfinale') ? 1 : pool.includes('Finale') ? 3 : 0
const minutes = (time: string) => {
  const m = time.match(/(\d+)u\s*(\d+)?/)
  return m ? Number(m[1]) * 60 + Number(m[2] ?? 0) : 0
}

export default function Schedule({ initialRows }: { initialRows: Row[] }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const rows = initialRows
  const pool = searchParams.get('pool') ?? 'Alle'
  const [live, setLive] = useState(false)

  useEffect(() => {
    if (!live) return
    const id = setInterval(() => router.refresh(), 10000)
    return () => clearInterval(id)
  }, [live, router])

  const matches = rows.filter((r) => r.Time).sort((a, b) => minutes(a.Time) - minutes(b.Time))
  const points = new Map(rows.filter((r) => r.Ploegnaam).map((r) => [r.Ploegnaam.toLowerCase(), r['Totaal Punten']]))
  const pools = [
    'Alle',
    ...[...new Set(matches.map((m) => m.Pool).filter(Boolean))].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b)),
  ]
  const shown = pool === 'Alle' ? matches : matches.filter((m) => m.Pool === pool)
  const knockout = stages.some((s) => pool.toLowerCase().includes(s.toLowerCase()))
  const showPoints = pool !== 'Alle' && !knockout

  const select = (name: string) => {
    window.history.replaceState(null, '', `?pool=${encodeURIComponent(name)}`)
  }

  const team = (match: Row, side: 1 | 2) => {
    const score = match.Uitslag?.match(/(\d+)\s*[-–]\s*(\d+)/)
    const lost = knockout && score && Number(score[side]) < Number(score[3 - side])
    const name = match[`Team ${side}`]
    return (
      <td className={`px-4 py-3 ${lost ? 'text-red-800' : ''}`}>
        {name}
        {showPoints && <span className="ml-2 text-zinc-500">({points.get(name.toLowerCase()) || 0} ptn)</span>}
      </td>
    )
  }

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">Planning</h2>
        <button
          onClick={() => setLive(!live)}
          className={`rounded-md px-4 py-2 text-sm ${live ? 'bg-green-600 text-white' : 'bg-zinc-200'}`}
        >
          Live updates {live ? 'aan' : 'uit'}
        </button>
      </div>
      <div className="mb-6 flex gap-1 overflow-x-auto border-b">
        {pools.map((p) => (
          <button
            key={p}
            onClick={() => select(p)}
            className={`whitespace-nowrap px-4 py-2 text-sm ${p === pool ? 'border-b-2 border-zinc-900 font-medium' : 'text-zinc-600'}`}
          >
            {p}
          </button>
        ))}
      </div>
      <div className="overflow-x-auto rounded-lg border bg-white">
        <table className="w-full whitespace-nowrap text-left">
          <thead className="bg-zinc-50 text-xs text-zinc-500">
            <tr>
              {['Tijd', 'Pool', 'Team 1', 'Team 2', 'Score', 'Veld'].map((h) => (
                <th key={h} className="px-4 py-3">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {shown.map((m, i) => (
              <tr key={i}>
                <td className="px-4 py-3 font-medium">{m.Time}</td>
                <td className="px-4 py-3 text-zinc-500">{m.Pool}</td>
                {team(m, 1)}
                {team(m, 2)}
                <td className="px-4 py-3">{m.Uitslag || '—'}</td>
                <td className="px-4 py-3">{m.Field}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
