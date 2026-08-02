 
import React from 'react'
import { PROJECTS } from '../../data/projects'
import { CATEGORY_LABEL, T } from '../../data/constants'

export function ProjectList({ filter }) {
  const filtered = filter === "ALL" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);

  return (
    <div className="border-t" style={{ borderColor: T.line }}>
      {filtered.map((p, i) => (
        <div key={i} className="flex flex-wrap items-center justify-between gap-2 py-5 border-b" style={{ borderColor: T.line }}>
          <div className="flex items-center gap-6">
            <span className="w-12 text-sm" style={{ fontFamily: "'JetBrains Mono', monospace", color: T.steel }}>
              {p.year}
            </span>
            <div>
              <div style={{ color: T.ink, fontWeight: 500 }}>{p.name}</div>
              <div className="text-xs mt-0.5" style={{ color: T.muted }}>{p.place}</div>
            </div>
          </div>
          <span className="text-[11px] uppercase tracking-widest px-3 py-1 rounded-full" 
                style={{ fontFamily: "'JetBrains Mono', monospace", color: T.steel, background: T.fog }}>
            {CATEGORY_LABEL[p.cat]}
          </span>
        </div>
      ))}
      {filtered.length === 0 && (
        <div className="py-10 text-sm" style={{ color: T.muted }}>Aucun projet dans cette catégorie.</div>
      )}
    </div>
  );
}