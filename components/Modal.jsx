'use client'
import React from 'react'

export default function Modal({ open, onClose, children }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="fixed inset-0 bg-black/40 pointer-events-none" />
      <aside className="ml-auto w-full max-w-md bg-white h-full shadow-xl p-4 pointer-events-auto relative z-10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Nouvelle réservation</h3>
          <button onClick={onClose} className="text-gray-600">Fermer</button>
        </div>
        <div>{children}</div>
      </aside>
    </div>
  )
}
