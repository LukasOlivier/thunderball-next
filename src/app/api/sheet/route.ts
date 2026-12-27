export const dynamic = 'force-dynamic'

export async function GET() {
  const { GOOGLE_SHEETS_SPREADSHEET_ID: id, GOOGLE_SHEETS_API_KEY: key } = process.env
  if (!id || !key) return Response.json({ error: 'Missing environment variables' }, { status: 500 })
  const res = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${id}/values/${encodeURIComponent('wedstrijdblad!A:Z')}?key=${key}`, { cache: 'no-store' })
  if (!res.ok) return Response.json({ error: 'Sheets API error' }, { status: 502 })
  return Response.json(await res.json())
}
