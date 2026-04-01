'use client'
import React, { useEffect, useState } from 'react'

function formatDateISO(d = new Date()) {
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

function parseHour(heure) {
  // accept formats like HHhMM (19h30) or HH:MM (19:30)
  if (!heure) return null
  if (heure.includes(':')) {
    const hh = heure.split(':')[0]
    return parseInt(hh, 10)
  }
  const m = heure.match(/(\d{1,2})h(\d{1,2})/)
  if (m) return parseInt(m[1], 10)
  return null
}

export default function PlanningView({ initialDate }) {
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
      console.debug('Planning fetch result:', json)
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

  // hours 8..22
  const hours = Array.from({ length: 15 }, (_, i) => i + 8)

  const normalize = (s) =>
    String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .replace(/\s+/g, '')

  const byHour = hours.reduce((acc, h) => {
    acc[h] = records.filter((r) => {
      const time = r.iso_time || r.heure_resa || ''
      return parseHour(time) === h
    })
    return acc
  }, {})

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <div className="text-sm">Planning — réservations pour aujourd'hui</div>
        <div className="ml-auto text-sm text-gray-600">{loading ? 'Chargement...' : `${records.length} résas`}</div>
      </div>

      <div className="grid grid-cols-6 gap-2">
        <div className="col-span-1">
          {hours.map((h) => (
            <div key={h} className="h-16 border-b flex items-center justify-center text-sm text-gray-600">
              {String(h).padStart(2, '0')}:00
            </div>
          ))}
        </div>

        <div className="col-span-5">
          {hours.map((h) => (
            <div key={h} className="h-16 border-b relative">
              {byHour[h] && byHour[h].length > 0 ? (
                <div className="flex gap-2 p-2">
                  {byHour[h].map((r) => (
                    <div key={r.id} className="min-w-[180px] p-2 bg-white border rounded shadow-sm">
                      <div className="flex justify-between">
                        <div className="font-medium">{r.nom_resa}</div>
                        <div className="text-sm text-gray-600">{r.nb_personne}p</div>
                      </div>
                      <div className="text-sm text-gray-500">{r.heure_resa} • {r.status}</div>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
