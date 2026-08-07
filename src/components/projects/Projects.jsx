// src/components/projects/Projects.jsx
import React, { useState } from 'react'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'
import { Eyebrow } from '../common/Eyebrow'
import { ProjectFilters } from './ProjectFilters'
import { ProjectList } from './ProjectList'
import { motion } from 'framer-motion'
import { Sparkles, Building2, TrendingUp, Award } from 'lucide-react'
import { PROJECTS } from '../../data/projects'

export function Projects({ setPage }) {
  const [filter, setFilter] = useState("ALL");

  const projectCount = PROJECTS.length;
  const firstYear = PROJECTS.length
    ? Math.min(...PROJECTS.map((p) => p.year))
    : "";
  const lastYear = PROJECTS.length
    ? Math.max(...PROJECTS.map((p) => p.year))
    : "";

  // Statistiques des projets
  const stats = [
    { icon: Building2, value: String(projectCount), label: "Projets réalisés" },
    { icon: TrendingUp, value: `${firstYear} - ${lastYear}`, label: "Période" },
    { icon: Award, value: "95%", label: "Satisfaction client" }
  ];

  return (
    <div className="pt-32 pb-20 relative overflow-hidden">
      {/* Éléments décoratifs */}
      <div className="absolute -top-40 -right-40 w-[400px] h-[400px] rounded-full opacity-[0.02]" style={{ background: T.accent }} />
      <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full opacity-[0.02]" style={{ background: T.accent }} />
      
      <div className="max-w-7xl mx-auto px-6">
        {/* En-tête */}
        <div className="mb-8">
          <Reveal>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="text-[10px] font-semibold tracking-wider px-2.5 py-1 rounded-full" 
                style={{ background: `${T.accent}15`, color: T.accent }}>
                PORTFOLIO
              </span>
            </div>
            
            <Eyebrow>Réalisations</Eyebrow>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl max-w-2xl leading-[1.15]" style={{ 
              fontFamily: "'Sora', sans-serif", 
              fontWeight: 700, 
              color: T.navy 
            }}>
              Nos réalisations
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">industrielles</span>
                <motion.span 
                  className="absolute -bottom-1.5 left-0 h-1 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  style={{ background: T.accent }}
                />
              </span>
            </h1>
          </Reveal>
        </div>
        {/* Filtres */}
        <ProjectFilters filter={filter} setFilter={setFilter} />

        {/* Liste des projets */}
        <ProjectList filter={filter} />

        {/* CTA */}
        <Reveal delay={200}>
          <motion.div 
            className="mt-12 pt-10 border-t flex flex-col sm:flex-row items-center justify-between gap-4"
            style={{ borderColor: T.line }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: `${T.accent}15` }}>
                <Sparkles size={18} style={{ color: T.accent }} />
              </div>
              <div>
                <p className="text-sm font-medium" style={{ color: T.navy }}>
                  Un projet similaire ?
                </p>
                <p className="text-xs" style={{ color: T.muted }}>
                  Contactez-nous pour discuter de vos besoins
                </p>
              </div>
            </div>
            
            <motion.button
              onClick={() => setPage && setPage("contact")}
              className="group px-6 py-3 text-sm font-semibold rounded-full flex items-center gap-2 transition-all duration-300"
              style={{ 
                background: `linear-gradient(135deg, ${T.accent}, ${T.accent}dd)`,
                color: '#FFFFFF',
                boxShadow: `0 4px 16px ${T.accent}30`
              }}
              whileHover={{ 
                scale: 1.03,
                boxShadow: `0 8px 24px ${T.accent}50`
              }}
              whileTap={{ scale: 0.95 }}
            >
              Demander un devis
              <Sparkles size={14} />
            </motion.button>
          </motion.div>
        </Reveal>
      </div>
    </div>
  );
}
