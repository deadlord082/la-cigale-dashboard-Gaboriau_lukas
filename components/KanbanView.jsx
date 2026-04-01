'use client'
import React, { useEffect, useState } from 'react'

function formatDateISO(d = new Date()) {
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

export default function KanbanView({ initialDate }) {
  const dateISO = initialDate || formatDateISO()
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchRecords()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dateISO])

  async function fetchRecords() {
    setLoading(true)
    try {
      const res = await fetch(`/api/reservations?date=${dateISO}&pageSize=100`)
      const json = await res.json()
      console.debug('Kanban fetch result:', json)
      if (json?.error) {
        console.error('API error:', json.error)
        setRecords([])
        return
      }
      setRecords(json.records || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  function handleDragStart(e, id) {
    e.dataTransfer.setData('text/plain', id)
  }

  async function handleDrop(e, newStatus) {
    e.preventDefault()
    const id = e.dataTransfer.getData('text/plain')
    if (!id) return
    try {
      await fetch(`/api/reservations/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      })
      await fetchRecords()
    } catch (err) {
      console.error(err)
    }
  }

  function allowDrop(e) {
    e.preventDefault()
  }

  function normalizeStatusRaw(s) {
    const raw = String(s || '').toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
    if (raw.includes('attent')) return 'en attentes'
    if (raw.includes('encour')) return 'en cours'
    if (raw.includes('termin')) return 'terminés'
    return raw
  }

  const columns = [
    { key: 'en attentes', title: 'En attente', bg: 'bg-amber-100' },
    { key: 'en cours', title: 'En cours', bg: 'bg-emerald-100' },
    { key: 'terminés', title: 'Terminés', bg: 'bg-gray-100' },
  ]

  return (
    <div className="w-full">
      <div className="mb-4 flex items-center gap-3">
        <div className="text-sm">Réservations pour aujourd'hui</div>
        <div className="ml-auto text-sm text-gray-600">{loading ? 'Chargement...' : `${records.length} résas`}</div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {columns.map((col) => (
          <div
            key={col.key}
            onDragOver={allowDrop}
            onDrop={(e) => handleDrop(e, col.key)}
            className={`${col.bg} p-3 rounded border min-h-[300px]`}
          >
            <h3 className="font-semibold mb-2">{col.title}</h3>
            <div className="space-y-2">
              {records
                .filter((r) => {
                  const rs = normalizeStatusRaw(r.status)
                  return rs === col.key
                })
                .map((r) => (
                  <div
                    key={r.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, r.id)}
                    className="p-2 bg-white rounded shadow-sm border cursor-grab"
                  >
                    <div className="flex justify-between">
                      <div className="font-medium">{r.nom_resa}</div>
                      <div className="text-sm text-gray-600">{r.nb_personne}p</div>
                    </div>
                    <div className="text-sm text-gray-500">{r.date_resa} • {r.heure_resa}</div>
                    {r.commentaire ? <div className="text-xs mt-1 text-gray-600">{r.commentaire}</div> : null}
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
