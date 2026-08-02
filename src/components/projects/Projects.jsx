 
import React, { useState } from 'react'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'
import { Eyebrow } from '../common/Eyebrow'
import { ProjectFilters } from './ProjectFilters'
import { ProjectList } from './ProjectList'

export function Projects() {
  const [filter, setFilter] = useState("ALL");

  return (
    <div className="pt-40 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <Eyebrow>Réalisations</Eyebrow>
          <h1 className="text-4xl md:text-5xl max-w-2xl mb-10" style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: T.navy }}>
            25 chantiers, 2016 – 2022
          </h1>
        </Reveal>
        <ProjectFilters filter={filter} setFilter={setFilter} />
        <ProjectList filter={filter} />
      </div>
    </div>
  );
}