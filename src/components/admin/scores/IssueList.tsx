import type { Issue } from '../../../lib/tournament/issues'

export default function IssueList({ issues }: { issues: Issue[] }) {
  return (
    <details className={`ws-card ws-issues${issues.length ? ' ws-has-issues' : ''}`}>
      <summary>
        {issues.length ? `${issues.length} aandachtspunten in het schema` : 'Geen problemen gevonden ✓'}
      </summary>
      <ul className="ws-list">
        {issues.map((issue, i) => (
          <li key={i}>{issue.message}</li>
        ))}
      </ul>
    </details>
  )
}
