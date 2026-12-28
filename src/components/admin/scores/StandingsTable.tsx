import { standings } from '../../../lib/tournament/standings'
import type { Match } from '../../../lib/tournament/types'
import type { Option } from './types'

/** The number of teams per poule that advance to the knockout stage. */
const QUALIFYING_TEAMS = 2

export default function StandingsTable({ matches, teams }: { matches: Match[]; teams: Option[] }) {
  return (
    <table className="ws-standings">
      <thead>
        <tr>
          <th>#</th>
          <th>Ploeg</th>
          <th>+/-</th>
          <th>Ptn</th>
        </tr>
      </thead>
      <tbody>
        {standings(matches).map(({ team, points, difference }, i) => (
          <tr key={team} className={i < QUALIFYING_TEAMS ? 'ws-top' : ''}>
            <td>{i + 1}</td>
            <td>{teams.find((t) => t.id === team)?.name}</td>
            <td>{difference > 0 ? `+${difference}` : difference}</td>
            <td>
              <strong>{points}</strong>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
