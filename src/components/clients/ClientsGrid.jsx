 
import React from 'react'
import { CLIENTS } from '../../data/clients'
import { T } from '../../data/constants'

export function ClientsGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
      {CLIENTS.map((c) => (
        <div
          key={c}
          className="border px-4 py-6 flex items-center justify-center text-center rounded-sm bg-white shadow-sm transition-all hover:border-[var(--accent)] hover:shadow-md"
          style={{ borderColor: T.line }}
        >
          <span className="text-[13.5px]" style={{ color: T.navy, fontWeight: 500 }}>{c}</span>
        </div>
      ))}
    </div>
  );
}