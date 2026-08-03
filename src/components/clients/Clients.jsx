 
import React from 'react'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'
import { Eyebrow } from '../common/Eyebrow'
import { ClientsGrid } from './ClientsGrid'

export function Clients() {
  return (
    <div className="pt-40 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <Eyebrow>Ils nous font confiance</Eyebrow>
          <h1 className="text-4xl md:text-5xl max-w-2xl mb-4" style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: T.navy }}>
            Plus de 30 clients industriels
          </h1>
          <p className="max-w-2xl mb-14 text-[15.5px] leading-relaxed" style={{ color: T.muted }}>
            De l'agroalimentaire à l'automobile, en passant par la pharmacie et l'énergie —
            SOTUSIN intervient pour des groupes nationaux et internationaux.
          </p>
        </Reveal>
        <ClientsGrid />
      </div>
    </div>
  );
}