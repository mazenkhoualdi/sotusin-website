 
import React from 'react'
import { Filter } from 'lucide-react'
import { CATEGORY_LABEL, T } from '../../data/constants'

export function ProjectFilters({ filter, setFilter }) {
  return (
    <div className="flex items-center gap-2 flex-wrap mb-10" role="group" aria-label="Filtrer par métier">
      <Filter size={16} color={T.muted} className="mr-1" aria-hidden="true" />
      {Object.keys(CATEGORY_LABEL).map((k) => (
        <button
          key={k}
          onClick={() => setFilter(k)}
          aria-pressed={filter === k}
          className="px-4 py-2 text-[13px] font-medium border rounded-full transition-colors"
          style={{
            borderColor: filter === k ? T.accent : T.line,
            color: filter === k ? T.accent : T.muted,
            background: filter === k ? T.accentSoft : "transparent",
          }}
        >
          {CATEGORY_LABEL[k]}
        </button>
      ))}
    </div>
  );
}