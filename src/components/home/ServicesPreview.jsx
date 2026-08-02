import React from 'react'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { SERVICES } from '../../data/services'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'
import { Eyebrow } from '../common/Eyebrow'
import { motion } from 'framer-motion'

export function ServicesPreview({ setPage }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-28">
      <div className="grid lg:grid-cols-2 gap-12 items-end mb-16">
        <Reveal>
          <Eyebrow>Domaines d'activité</Eyebrow>
          <h2 className="text-3xl md:text-4xl lg:text-5xl" style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: T.navy }}>
            Cinq métiers,<br />
            <span className="relative inline-block">
              un même standard d'exigence
              <motion.span 
                className="absolute -bottom-2 left-0 h-1 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1, delay: 0.5 }}
                style={{ background: T.accent }}
              />
            </span>
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <div className="flex flex-col items-start lg:items-end gap-4">
            <p className="text-[15px] md:text-[16px] leading-relaxed max-w-md lg:text-right" style={{ color: T.muted }}>
              De l'étude à la mise en service, notre équipe intervient sur l'ensemble de la chaîne
              technique de vos installations industrielles.
            </p>
            <button
              onClick={() => setPage("services")}
              className="group text-sm font-semibold flex items-center gap-2 transition-all hover:gap-4"
              style={{ color: T.accent }}
            >
              Découvrir tous les services
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </Reveal>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {SERVICES.map((s, i) => (
          <Reveal key={s.code} delay={i * 0.1}>
            <motion.div
              className="group relative p-8 h-full rounded-2xl bg-white shadow-sm transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
              style={{ border: `1px solid ${T.line}` }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setPage("services")}
            >
              {/* Gradient hover effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
                style={{ 
                  background: `linear-gradient(135deg, ${T.accent}05, ${T.accent}10)`,
                }} 
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <motion.div
                    className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                    style={{ background: T.fog }}
                    whileHover={{ rotate: 5 }}
                  >
                    <s.icon size={24} style={{ color: T.steel }} />
                  </motion.div>
                  <span className="text-xs opacity-30 group-hover:opacity-70 transition-opacity" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {s.code}
                  </span>
                </div>

                <h3 className="text-xl mb-3" style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, color: T.navy }}>
                  {s.title}
                </h3>
                <p className="text-[14px] leading-relaxed" style={{ color: T.muted }}>{s.text}</p>

                {/* Lien d'exploration */}
                <motion.div
                  className="mt-6 flex items-center gap-2 text-sm font-medium"
                  style={{ color: T.accent }}
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                >
                  En savoir plus
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </motion.div>
              </div>

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-accent/10 to-transparent" style={{ background: `linear-gradient(135deg, ${T.accent}30, transparent)` }} />
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}