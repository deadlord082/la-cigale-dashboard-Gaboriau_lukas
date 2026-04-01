import { NextResponse } from 'next/server'
import { updateReservation, deleteReservation } from '../../../../lib/airtable.js'
import { z } from 'zod'

const updateSchema = z.object({
  id: z.string(),
  nom_resa: z.string().min(2).optional(),
  date_resa: z.string().optional(),
  heure_resa: z.string().optional(),
  nb_personne: z.number().int().min(1).max(20).optional(),
  status: z.enum(['en attentes', 'en cours', 'terminés']).optional(),
  commentaire: z.string().optional(),
})

export async function PUT(req, { params }) {
  try {
    const body = await req.json()
    const payload = { ...body, id: params.id }
    updateSchema.parse(payload)
    const updated = await updateReservation(payload)
    return NextResponse.json(updated)
  } catch (err) {
    return NextResponse.json({ error: err?.message || 'Bad request' }, { status: err?.status || 400 })
  }
}

export async function DELETE(_req, { params }) {
  try {
    const ok = await deleteReservation(params.id)
    return NextResponse.json({ ok })
  } catch (err) {
    return NextResponse.json({ error: err?.message || 'Delete failed' }, { status: err?.status || 500 })
  }
}
