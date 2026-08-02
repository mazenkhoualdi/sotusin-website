 
import React from 'react'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'
import { Eyebrow } from '../common/Eyebrow'
import { ServicesList } from './ServicesList'

export function Services() {
  return (
    <div className="pt-40 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <Eyebrow>Savoir-faire</Eyebrow>
          <h1 className="text-4xl md:text-5xl max-w-2xl" style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: T.navy }}>
            Cinq métiers pour couvrir tout le chantier
          </h1>
        </Reveal>
        <ServicesList />
      </div>
    </div>
  );
}