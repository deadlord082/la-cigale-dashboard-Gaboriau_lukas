'use client'
import React, { useState, useEffect } from 'react'
import Modal from './Modal'
import { mutate } from 'swr'

function todayISO() {
  const d = new Date()
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

function toDDMMYYYY(isoDate) {
  const d = new Date(isoDate)
  const dd = String(d.getDate()).padStart(2, '0')
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const yyyy = d.getFullYear()
  return `${dd}/${mm}/${yyyy}`
}

function toHHhMM(timeValue) {
  if (!timeValue) return ''
  if (timeValue.includes('h')) return timeValue
  const [hh, mm] = timeValue.split(':')
  return `${hh}h${mm}`
}

function fromDDMMYYYY(ddmmyyyy) {
  const parts = ddmmyyyy.split('/')
  const yyyy = parts[2]
  const mm = parts[1]
  const dd = parts[0]
  return `${yyyy}-${mm}-${dd}`
}

function fromHHhMM(hhhmm) {
  if (!hhhmm) return ''
  const m = hhhmm.match(/(\d{1,2})h(\d{1,2})/)
  if (m) return `${m[1].padStart(2, '0')}:${m[2].padStart(2, '0')}`
  return hhhmm
}

export default function EditReservationModal({ open, onClose, reservation }) {
  const [nomResa, setNomResa] = useState('')
  const [dateResa, setDateResa] = useState('')
  const [heureResa, setHeureResa] = useState('')
  const [nbPersonne, setNbPersonne] = useState(2)
  const [status, setStatus] = useState('en attentes')
  const [commentaire, setCommentaire] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (reservation) {
      setNomResa(reservation.nom_resa || '')
      setDateResa(fromDDMMYYYY(reservation.date_resa) || '')
      setHeureResa(fromHHhMM(reservation.heure_resa) || '')
      setNbPersonne(reservation.nb_personne || 2)
      setStatus(reservation.status || 'en attentes')
      setCommentaire(reservation.commentaire || '')
    }
  }, [reservation, open])

  const valid = nomResa.trim().length >= 2 && dateResa && heureResa && nbPersonne >= 1 && nbPersonne <= 20

  async function handleSave(e) {
    e.preventDefault()
    if (!valid || !reservation?.id) return
    setLoading(true)
    setError('')

    try {
      const payload = {
        nom_resa: nomResa.trim(),
        date_resa: toDDMMYYYY(dateResa),
        heure_resa: toHHhMM(heureResa),
        nb_personne: nbPersonne,
        status,
        commentaire: commentaire || undefined,
      }

      const res = await fetch(`/api/reservations/${reservation.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        const err = await res.json().catch(() => null)
        throw new Error(err?.error || 'Erreur mise à jour')
      }

      mutate(`/api/reservations?date=${todayISO()}&pageSize=100`)
      onClose()
    } catch (err) {
      setError(err?.message || 'Erreur')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose}>
      <form onSubmit={handleSave} className="space-y-3">
        {error && <div className="p-2 bg-red-50 text-red-700 text-sm rounded">{error}</div>}

        <div>
          <label className="block text-sm">Nom</label>
          <input value={nomResa} onChange={(e) => setNomResa(e.target.value)} className="w-full border rounded p-2" />
        </div>

        <div className="flex gap-2">
          <div className="flex-1">
            <label className="block text-sm">Date</label>
            <input type="date" value={dateResa} onChange={(e) => setDateResa(e.target.value)} className="w-full border rounded p-2" />
          </div>
          <div className="w-36">
            <label className="block text-sm">Heure</label>
            <input type="time" value={heureResa} onChange={(e) => setHeureResa(e.target.value)} className="w-full border rounded p-2" />
          </div>
        </div>

        <div className="flex gap-2 items-end">
          <div>
            <label className="block text-sm">Couverts</label>
            <input type="number" value={nbPersonne} onChange={(e) => setNbPersonne(Number(e.target.value))} min={1} max={20} className="w-24 border rounded p-2" />
          </div>
          <div className="flex-1">
            <label className="block text-sm">Statut</label>
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full border rounded p-2">
              <option value="en attentes">en attentes</option>
              <option value="en cours">en cours</option>
              <option value="terminés">terminés</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm">Commentaire</label>
          <textarea value={commentaire} onChange={(e) => setCommentaire(e.target.value)} className="w-full border rounded p-2" rows={3} />
        </div>

        <div className="flex items-center justify-end gap-2">
          <button type="button" onClick={onClose} className="px-3 py-1 border rounded">Annuler</button>
          <button type="submit" disabled={!valid || loading} className="px-4 py-1 bg-[var(--color-gold)] text-white rounded disabled:opacity-50">{loading ? 'Mise à jour...' : 'Enregistrer'}</button>
        </div>
      </form>
    </Modal>
  )
}
