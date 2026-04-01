import './globals.css'
import React from 'react'

export const metadata = {
  title: 'La Cigale CRM',
  description: 'V0 - Gestion des réservations',
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <header className="bg-white shadow-sm py-3 px-4">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <h1 className="text-xl font-semibold text-[var(--color-anthracite)]">La Cigale — CRM</h1>
          </div>
        </header>
        <main className="max-w-5xl mx-auto p-4">{children}</main>
      </body>
    </html>
  )
}
