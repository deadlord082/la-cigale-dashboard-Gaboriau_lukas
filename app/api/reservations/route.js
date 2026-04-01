import { NextResponse } from 'next/server'
import { getReservations, createReservation } from '../../../lib/airtable.js'
import { z } from 'zod'

const createSchema = z.object({
  nom_resa: z.string().min(2),
  date_resa: z.string(),
  heure_resa: z.string(),
  nb_personne: z.number().int().min(1).max(20),
  status: z.enum(['en attentes', 'en cours', 'terminés']).optional().default('en attentes'),
  commentaire: z.string().optional(),
})

export async function GET(req) {
  try {
    const url = new URL(req.url)
    const date = url.searchParams.get('date') || undefined // expected YYYY-MM-DD
    const pageSize = url.searchParams.get('pageSize') ? Number(url.searchParams.get('pageSize')) : undefined
    const offset = url.searchParams.get('offset') || undefined

    const { records, offset: nextOffset } = await getReservations({ date, pageSize, offset })
    return NextResponse.json({ records, offset: nextOffset })
  } catch (err) {
    return NextResponse.json({ error: err.message || 'Unknown' }, { status: err.status || 500 })
  }
}

export async function POST(req) {
  try {
    const body = await req.json()
    const parsed = createSchema.parse(body)
    const created = await createReservation(parsed)
    return NextResponse.json(created, { status: 201 })
  } catch (err) {
    const status = err?.status || 400
    return NextResponse.json({ error: err?.message || 'Invalid payload' }, { status })
  }
}
