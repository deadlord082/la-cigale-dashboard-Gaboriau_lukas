'use client'
import React, { useState } from 'react'
import Modal from './Modal'
import { mutate } from 'swr'

function toDDMMYYYY(isoDate) {
  const d = new Date(isoDate)
  const dd = String(d.getDate()).padStart(2, '0')
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const yyyy = d.getFullYear()
  return `${dd}/${mm}/${yyyy}`
}

function toHHhMM(timeValue) {
  // timeValue like "09:30"
  const [hh, mm] = timeValue.split(':')
  return `${hh}h${mm}`
}

function todayISO() {
  const d = new Date()
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

export default function CreateReservationModal({ open, onClose }) {
  const [nomResa, setNomResa] = useState('')
  const [dateResa, setDateResa] = useState('')
  const [heureResa, setHeureResa] = useState('')
  const [nbPersonne, setNbPersonne] = useState(2)
  const [status, setStatus] = useState('en attentes')
  const [commentaire, setCommentaire] = useState('')
  const [loading, setLoading] = useState(false)

  const valid = nomResa.trim().length >= 2 && dateResa && heureResa && nbPersonne >= 1 && nbPersonne <= 20

  async function handleSave(e) {
    e.preventDefault()
    if (!valid) return
    setLoading(true)
    try {
      const payload = {
        nom_resa: nomResa.trim(),
        date_resa: toDDMMYYYY(dateResa),
        heure_resa: toHHhMM(heureResa),
        nb_personne: nbPersonne,
        status,
        commentaire: commentaire || undefined,
      }

      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        const err = await res.json().catch(() => null)
        throw new Error(err?.error || 'Erreur création')
      }

      // Refresh list for today's date
      mutate(`/api/reservations?date=${todayISO()}&pageSize=100`)
      onClose()
    } catch (err) {
      alert(err?.message || 'Erreur')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal open={open} onClose={onClose}>
      <form onSubmit={handleSave} className="space-y-3">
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
          <button type="submit" disabled={!valid || loading} className="px-4 py-1 bg-[var(--color-gold)] text-white rounded disabled:opacity-50">{loading ? 'Enregistrement...' : 'Enregistrer'}</button>
        </div>
      </form>
    </Modal>
  )
}
