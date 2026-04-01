import { z } from 'zod'

export type Status = 'en attentes' | 'en cours' | 'terminés'

export interface Reservation {
  id?: string
  nom_resa: string
  date_resa: string // dd/mm/yyyy
  heure_resa: string // HHhMM
  nb_personne: number
  status: Status
  commentaire?: string
  iso_date?: string // YYYY-MM-DD for sorting
  iso_time?: string // HH:MM for sorting
}

const reservationSchema = z.object({
  nom_resa: z.string().min(2),
  date_resa: z.string(),
  heure_resa: z.string(),
  nb_personne: z.number().int().min(1).max(20),
  status: z.enum(['en attentes', 'en cours', 'terminés']),
  commentaire: z.string().optional(),
})

const AIRTABLE_PAT = process.env.AIRTABLE_PAT
const AIRTABLE_BASE_ID = process.env.AIRTABLE_BASE_ID
const AIRTABLE_TABLE = process.env.AIRTABLE_TABLE_NAME || 'Reservations'

if (!AIRTABLE_PAT || !AIRTABLE_BASE_ID) {
  // Keep permissive at import time; explicit checks in functions below.
}

function airtableUrl(path = '') {
  return `https://api.airtable.com/v0/${AIRTABLE_BASE_ID}/${encodeURIComponent(AIRTABLE_TABLE)}${path}`
}

async function requestAirtable(method: string, path = '', body?: any) {
  if (!AIRTABLE_PAT || !AIRTABLE_BASE_ID) {
    throw new Error('Missing Airtable environment variables')
  }

  const headers: Record<string, string> = {
    Authorization: `Bearer ${AIRTABLE_PAT}`,
    'Content-Type': 'application/json',
  }

  const res = await fetch(airtableUrl(path), {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  })

  if (!res.ok) {
    const text = await res.text()
    const err: any = new Error(`Airtable error: ${res.status} ${res.statusText}`)
    err.status = res.status
    err.body = text
    throw err
  }

  return res.json()
}

type GetReservationsOpts = {
  /** date in ISO YYYY-MM-DD to filter on server-side (optional) */
  date?: string
  pageSize?: number
  offset?: string
}

export async function getReservations(opts: GetReservationsOpts = {}): Promise<{ records: Reservation[]; offset?: string }> {
  const { date, pageSize, offset } = opts

  const params: string[] = []
  if (pageSize) params.push(`pageSize=${Number(pageSize)}`)
  if (offset) params.push(`offset=${encodeURIComponent(offset)}`)

  if (date) {
    // convert ISO YYYY-MM-DD to dd/mm/yyyy to match stored format in Airtable
    const ddmm = formatISOToDDMMYYYY(date)
    // filterByFormula to match exact date_resa field
    const formula = `({date_resa} = '${ddmm}')`
    params.push(`filterByFormula=${encodeURIComponent(formula)}`)
  }

  const query = params.length ? `?${params.join('&')}` : ''
  const data = await requestAirtable('GET', query)
  const records = data.records || []

  const mapped = records.map((r: any) => {
    const fields = r.fields || {}
    const res: Reservation = { id: r.id, ...(fields as any) }

    if (fields.date_resa) {
      try {
        res.iso_date = parseDDMMYYYYToISO(String(fields.date_resa))
      } catch (e) {
        // leave undefined on parse error
      }
    }

    if (fields.heure_resa) {
      try {
        res.iso_time = parseHHhMMToISOTime(String(fields.heure_resa))
      } catch (e) {
        // leave undefined on parse error
      }
    }

    return res
  })

  return { records: mapped, offset: data.offset }
}

export function formatISOToDDMMYYYY(input: string): string {
  // expects YYYY-MM-DD
  const m = input.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!m) throw new Error('Invalid ISO date')
  const yyyy = m[1]
  const mm = m[2]
  const dd = m[3]
  return `${dd}/${mm}/${yyyy}`
}

export async function createReservation(input: Omit<Reservation, 'id'>): Promise<Reservation> {
  reservationSchema.parse({ ...input })
  const body = { fields: input }
  const data = await requestAirtable('POST', '', { records: [body] })
  const rec = data.records?.[0]
  return { id: rec.id, ...(rec.fields || {}) }
}

export async function updateReservation(input: Partial<Reservation> & { id: string }): Promise<Reservation> {
  const { id, ...fields } = input
  const body = { records: [{ id, fields }] }
  const data = await requestAirtable('PATCH', '', body)
  const rec = data.records?.[0]
  return { id: rec.id, ...(rec.fields || {}) }
}

export async function deleteReservation(id: string): Promise<boolean> {
  const data = await requestAirtable('DELETE', `/${id}`)
  return data.deleted === true
}

export async function updateStatus(id: string, status: Status): Promise<Reservation> {
  const data = await requestAirtable('PATCH', '', { records: [{ id, fields: { status } }] })
  const rec = data.records?.[0]
  return { id: rec.id, ...(rec.fields || {}) }
}

// Helpers for date/time conversions
export function parseDDMMYYYYToISO(input: string): string {
  // expects dd/mm/yyyy
  const m = input.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/)
  if (!m) throw new Error('Invalid date format')
  const dd = m[1].padStart(2, '0')
  const mm = m[2].padStart(2, '0')
  const yyyy = m[3]
  return `${yyyy}-${mm}-${dd}`
}

export function parseHHhMMToISOTime(input: string): string {
  // expects formats like "09h30" or "9h5" or "09:30"
  if (input.includes(':')) {
    const [hh, mm] = input.split(':')
    return `${hh.padStart(2, '0')}:${mm.padStart(2, '0')}`
  }
  const m = input.match(/^(\d{1,2})h(\d{1,2})$/)
  if (!m) throw new Error('Invalid time format')
  const hh = m[1].padStart(2, '0')
  const mm = m[2].padStart(2, '0')
  return `${hh}:${mm}`
}

export function combineToISODateTime(dateDDMMYYYY: string, timeHHhMM: string): string {
  const date = parseDDMMYYYYToISO(dateDDMMYYYY)
  const time = parseHHhMMToISOTime(timeHHhMM)
  // Return combined local datetime string: YYYY-MM-DDTHH:MM:00
  return `${date}T${time}:00`
}
