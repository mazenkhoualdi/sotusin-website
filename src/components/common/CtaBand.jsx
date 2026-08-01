 
import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { T } from '../../data/constants'
import { Reveal } from './Reveal'

export function CtaBand({ setPage }) {
  return (
    <section className="relative py-20" style={{ background: T.navy }}>
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <Reveal>
          <h3 className="text-white text-2xl md:text-3xl max-w-lg" style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700 }}>
            Un projet industriel à lancer ? Parlons chantier.
          </h3>
        </Reveal>
        <Reveal delay={100}>
          <button
            onClick={() => setPage("contact")}
            className="px-7 py-3.5 text-sm font-semibold rounded-sm flex items-center gap-2 shrink-0 transition-all hover:-translate-y-0.5 hover:brightness-90"
            style={{ background: T.accent, color: "#fff" }}
          >
            Demander un devis <ArrowUpRight size={15} />
          </button>
        </Reveal>
      </div>
    </section>
  );
}