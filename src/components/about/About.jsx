 
import React from 'react'
import { ChevronRight } from 'lucide-react'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'
import { Eyebrow } from '../common/Eyebrow'
import { AboutHeader } from './AboutHeader'
import { Values } from './Values'
import { Milestones } from './Milestones'

export function About({ setPage }) {
  return (
    <div className="pt-40 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <AboutHeader />
        <Values />
        <Milestones />
        <Reveal delay={150}>
          <div className="mt-16">
            <button
              onClick={() => setPage("clients")}
              className="px-6 py-3.5 text-sm font-semibold border rounded-sm flex items-center gap-2 transition-colors hover:bg-[var(--fog)]"
              style={{ borderColor: T.line, color: T.navy }}
            >
              Voir nos clients <ChevronRight size={15} />
            </button>
          </div>
        </Reveal>
      </div>
    </div>
  );
}