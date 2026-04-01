"use client"
import React, { useState } from 'react'
import ReservationList from '../components/ReservationList'
import KanbanView from '../components/KanbanView'
import PlanningView from '../components/PlanningView'

export default function Page() {
  const [tab, setTab] = useState('liste')

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Gestion des réservations</h2>
        <div className="space-x-2">
          <button onClick={() => setTab('liste')} className={`px-3 py-1 rounded ${tab==='liste' ? 'bg-slate-900 text-white' : 'bg-slate-100'}`}>
            Liste
          </button>
          <button onClick={() => setTab('kanban')} className={`px-3 py-1 rounded ${tab==='kanban' ? 'bg-slate-900 text-white' : 'bg-slate-100'}`}>
            Kanban
          </button>
          <button onClick={() => setTab('planning')} className={`px-3 py-1 rounded ${tab==='planning' ? 'bg-slate-900 text-white' : 'bg-slate-100'}`}>
            Planning
          </button>
        </div>
      </div>

      <div>
        {tab === 'liste' && <ReservationList />}
        {tab === 'kanban' && <KanbanView />}
        {tab === 'planning' && <PlanningView />}
      </div>
    </div>
  )
}
