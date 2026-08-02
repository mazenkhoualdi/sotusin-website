import React from 'react'
import { ArrowRight, MapPin, Calendar, Tag } from 'lucide-react'
import { PROJECTS } from '../../data/projects'
import { CATEGORY_LABEL, T } from '../../data/constants'
import { Reveal } from '../common/Reveal'
import { Eyebrow } from '../common/Eyebrow'
import { motion } from 'framer-motion'

export function FeaturedProjects({ setPage }) {
  return (
    <section className="py-28 relative overflow-hidden" style={{ background: T.fog }}>
      {/* Décoration de fond */}
      <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full opacity-5" style={{ background: T.accent }} />
      <div className="absolute -left-20 -bottom-20 w-96 h-96 rounded-full opacity-5" style={{ background: T.accent }} />

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-16">
          <Reveal>
            <Eyebrow>Dernières réalisations</Eyebrow>
            <h2 className="text-3xl md:text-4xl lg:text-5xl" style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: T.navy }}>
              Sur le terrain,<br />
              depuis 2016
            </h2>
          </Reveal>
          <motion.button
            onClick={() => setPage("projects")}
            className="group text-sm font-semibold flex items-center gap-2 pb-2 border-b-2 transition-all duration-300 hover:gap-4"
            style={{ color: T.accent, borderColor: T.accent }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Tous les projets <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>

        <div className="border-t rounded-t-2xl overflow-hidden" style={{ borderColor: T.line }}>
          {PROJECTS.slice(0, 5).map((p, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <motion.div 
                className="flex flex-col md:flex-row md:items-center justify-between py-6 px-4 md:px-6 border-b transition-all duration-300 hover:bg-white/50 cursor-pointer"
                style={{ borderColor: T.line }}
                whileHover={{ x: 5 }}
                onClick={() => setPage("projects")}
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8 flex-1">
                  <span className="text-sm font-medium w-16 opacity-60" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {p.year}
                  </span>
                  
                  <div className="flex-1">
                    <div className="font-semibold transition-colors group-hover:text-accent" style={{ color: T.ink }}>
                      {p.name}
                    </div>
                    <div className="flex items-center gap-4 mt-1">
                      <div className="flex items-center gap-1.5 text-xs" style={{ color: T.muted }}>
                        <MapPin size={12} />
                        {p.place}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs" style={{ color: T.muted }}>
                        <Tag size={12} />
                        {CATEGORY_LABEL[p.cat]}
                      </div>
                    </div>
                  </div>
                </div>

                <motion.div
                  className="mt-3 md:mt-0"
                  whileHover={{ scale: 1.1 }}
                >
                  <ArrowRight size={18} className="opacity-30 group-hover:opacity-100 transition-opacity" style={{ color: T.accent }} />
                </motion.div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* CTA supplémentaire */}
        <div className="mt-12 text-center">
          <motion.button
            onClick={() => setPage("projects")}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:shadow-xl hover:scale-105"
            style={{ background: T.accent, color: '#fff' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir tous les projets
            <ArrowRight size={18} />
          </motion.button>
        </div>
      </div>
    </section>
  );
}