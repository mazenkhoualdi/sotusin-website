 
import React from 'react'
import { IMG } from '../../assets/images'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'
import { Eyebrow } from '../common/Eyebrow'

export function AboutHeader() {
  return (
    <div className="grid md:grid-cols-2 gap-14 items-center mb-20">
      <Reveal>
        <Eyebrow>L'entreprise</Eyebrow>
        <h1 className="text-4xl md:text-5xl mb-6" style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: T.navy }}>
          Société Tunisienne de Services Industriels
        </h1>
        <p className="leading-relaxed text-[15.5px]" style={{ color: T.muted }}>
          Basée à Boumhal (Ben Arous), SOTUSIN accompagne les industriels tunisiens dans la
          conception, la fabrication et l'installation de leurs infrastructures techniques.
          Notre savoir-faire repose sur une solide expérience de terrain et une équipe capable
          d'intervenir sur des chantiers exigeants avec professionnalisme et précision.
        </p>
      </Reveal>
      <Reveal delay={100}>
        <div className="rounded-sm overflow-hidden">
          <img
            src={IMG.team}
            alt="Équipe SOTUSIN sur un chantier industriel"
            className="w-full h-[340px] object-cover"
          />
        </div>
      </Reveal>
    </div>
  );
}