import React from 'react'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'
import { Eyebrow } from '../common/Eyebrow'
import { ServicesList } from './ServicesList'
import { motion } from 'framer-motion'
import { Sparkles, ChevronRight } from 'lucide-react'

export function Services() {
  return (
    <div className="pt-32 pb-20 relative overflow-hidden">
      {/* Éléments décoratifs */}
      <div className="absolute -top-40 -right-40 w-[400px] h-[400px] rounded-full opacity-[0.02]" style={{ background: T.accent }} />
      <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full opacity-[0.02]" style={{ background: T.accent }} />
      
      <div className="max-w-6xl mx-auto px-6">
        {/* En-tête */}
        <div className="mb-14">
          <Reveal>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-[10px] font-semibold tracking-wider px-2.5 py-1 rounded-full" 
                style={{ background: `${T.accent}15`, color: T.accent }}>
                EXPERTISE
              </span>
              <span className="text-xs" style={{ color: T.muted }}>•</span>
              <span className="text-xs" style={{ color: T.muted }}>5 domaines</span>
            </div>
            
            <Eyebrow>Savoir-faire</Eyebrow>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl max-w-2xl leading-[1.15]" style={{ 
              fontFamily: "'Sora', sans-serif", 
              fontWeight: 700, 
              color: T.navy 
            }}>
              Cinq métiers pour
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">couvrir tout le chantier</span>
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

        {/* Liste des services */}
        <ServicesList />

        {/* CTA compact */}
        <Reveal delay={150}>
          <motion.div 
            className="mt-12 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4"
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
                  Un projet spécifique ?
                </p>
                <p className="text-xs" style={{ color: T.muted }}>
                  Étude personnalisée et devis gratuit
                </p>
              </div>
            </div>
            
            <motion.button
              onClick={() => setPage("contact")}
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
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </Reveal>
      </div>
    </div>
  );
}