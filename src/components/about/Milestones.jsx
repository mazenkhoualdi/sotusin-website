 
import React from 'react'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'

const MILESTONES = [
  { year: "2016", text: "Premiers grands chantiers" },
  { year: "2019", text: "Premier chantier à l'international (Sénégal)" },
  { year: "2022", text: "87ᵉ projet livré" },
]

function Milestone({ year, text }) {
  return (
    <div>
      <div className="text-4xl" style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: T.navy }}>
        {year}
      </div>
      <div className="text-[13px] mt-1.5" style={{ color: T.muted }}>{text}</div>
    </div>
  );
}

export function Milestones() {
  return (
    <Reveal delay={100}>
      <div className="mt-16 border-t pt-10 grid md:grid-cols-3 gap-8" style={{ borderColor: T.line }}>
        {MILESTONES.map((m) => (
          <Milestone key={m.year} year={m.year} text={m.text} />
        ))}
      </div>
    </Reveal>
  );
}