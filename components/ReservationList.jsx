'use client'
import React, { useState } from 'react'
import useSWR, { mutate } from 'swr'
import CreateReservationModal from './CreateReservationModal'
import EditReservationModal from './EditReservationModal'
import StatusBadge from './StatusBadge'

const fetcher = (url) => fetch(url).then((r) => r.json())

function todayISO() {
  const d = new Date()
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

export default function ReservationList() {
  const today = todayISO()
  const [pageSize] = useState(100)
  const [offset, setOffset] = useState(undefined)
  const [prevOffsets, setPrevOffsets] = useState([])
  const [editResa, setEditResa] = useState(null)
  const [openCreate, setOpenCreate] = useState(false)

  const key = `/api/reservations?date=${today}&pageSize=${pageSize}${offset ? `&offset=${encodeURIComponent(offset)}` : ''}`
  const { data, error, isLoading } = useSWR(key, fetcher)

  if (error) return <div className="p-4 bg-red-50 text-red-700">Erreur: {String(error.message || error)}</div>

  async function handleDelete(id) {
    if (!confirm('Êtes-vous sûr de supprimer cette réservation ?')) return
    try {
      const res = await fetch(`/api/reservations/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Erreur suppression')
      mutate(key)
    } catch (err) {
      alert(err?.message || 'Erreur')
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm text-gray-600">Vue Liste — réservations pour aujourd'hui</div>
        <div>
          <button onClick={() => setOpenCreate(true)} className="bg-[var(--color-gold)] text-white px-3 py-1 rounded">Nouvelle réservation</button>
        </div>
      </div>

      <div className="border rounded bg-white p-2">
        {isLoading && <div className="p-4 text-gray-500">Chargement…</div>}

        {!isLoading && data && Array.isArray(data.records) && data.records.length === 0 && (
          <div className="p-6 text-center text-gray-500">Aucune réservation pour aujourd'hui ({today}).</div>
        )}

        {!isLoading && data && Array.isArray(data.records) && data.records.length > 0 && (
          <>
            <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-600">
                <th className="p-2">Nom</th>
                <th className="p-2">Date</th>
                <th className="p-2">Heure</th>
                <th className="p-2">Couverts</th>
                <th className="p-2">Statut</th>
                <th className="p-2 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.records.map((r) => (
                <tr key={r.id} className="border-t hover:bg-gray-50">
                  <td className="p-2">{r.nom_resa}</td>
                  <td className="p-2">{r.date_resa}</td>
                  <td className="p-2">{r.heure_resa}</td>
                  <td className="p-2 font-semibold text-lg">{r.nb_personne}</td>
                  <td className="p-2"><StatusBadge status={r.status} /></td>
                  <td className="p-2 text-center">
                    <button onClick={() => setEditResa(r)} className="text-blue-600 hover:underline text-xs mr-2">Éditer</button>
                    <button onClick={() => handleDelete(r.id)} className="text-red-600 hover:underline text-xs">Supprimer</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
            <div className="flex items-center justify-between mt-3 px-2">
              <div>
                <button
                  onClick={() => {
                    const prev = [...prevOffsets]
                    const last = prev.pop()
                    setPrevOffsets(prev)
                    setOffset(last)
                  }}
                  disabled={prevOffsets.length === 0}
                  className="px-3 py-1 border rounded disabled:opacity-50 mr-2"
                >
                  Précédent
                </button>
                <button
                  onClick={() => {
                    if (!data?.offset) return
                    setPrevOffsets((p) => [...p, offset || ''])
                    setOffset(data.offset)
                  }}
                  disabled={!data?.offset}
                  className="px-3 py-1 bg-[var(--color-gold)] text-white rounded disabled:opacity-50"
                >
                  Suivant
                </button>
              </div>
              <div className="text-sm text-gray-600">
                Total couverts: <span className="font-bold text-lg">{data.records.reduce((sum, r) => sum + r.nb_personne, 0)}</span>
              </div>
            </div>
          </>
        )}
      </div>

      <CreateReservationModal open={openCreate} onClose={() => setOpenCreate(false)} />
      <EditReservationModal open={!!editResa} onClose={() => setEditResa(null)} reservation={editResa} />
    </div>
  )
}
