import React from 'react'
import { ChevronRight, Sparkles } from 'lucide-react'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'
import { Eyebrow } from '../common/Eyebrow'
import { AboutHeader } from './AboutHeader'
import { Values } from './Values'
import { Milestones } from './Milestones'
import { motion } from 'framer-motion'

export function About({ setPage }) {
  return (
    <div className="pt-32 pb-24 relative overflow-hidden">
      {/* Éléments décoratifs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-[0.02]" style={{ background: T.accent }} />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-[0.02]" style={{ background: T.accent }} />
      
      <div className="max-w-7xl mx-auto px-6">
        <AboutHeader />
        <Values />
        <Milestones />
        
        {/* CTA section */}
        <Reveal delay={150}>
          <motion.div 
            className="mt-20 pt-12 border-t flex flex-col md:flex-row items-center justify-between gap-6"
            style={{ borderColor: T.line }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: `${T.accent}15` }}>
                <Sparkles size={24} style={{ color: T.accent }} />
              </div>
              <div>
                <p className="text-sm font-medium" style={{ color: T.navy }}>
                  Découvrez nos partenaires et clients
                </p>
                <p className="text-xs" style={{ color: T.muted }}>
                  +30 entreprises nous font confiance
                </p>
              </div>
            </div>
            
            <motion.button
              onClick={() => setPage("clients")}
              className="group px-8 py-4 text-sm font-semibold rounded-full flex items-center gap-3 transition-all duration-300"
              style={{ 
                border: `2px solid ${T.line}`,
                color: T.navy,
                background: 'white'
              }}
              whileHover={{ 
                scale: 1.05,
                borderColor: T.accent,
                boxShadow: `0 8px 32px ${T.accent}20`
              }}
              whileTap={{ scale: 0.95 }}
            >
              Voir nos clients 
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        </Reveal>
      </div>
    </div>
  );
}