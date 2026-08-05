import React from 'react'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'
import { motion } from 'framer-motion'
import { Calendar, MapPin, CheckCircle, TrendingUp } from 'lucide-react'

const MILESTONES = [
  { 
    year: "2016", 
    text: "Premiers grands chantiers",
    icon: Calendar,
    color: '#2563EB',
    description: "Début de l'aventure industrielle"
  },
  { 
    year: "2019", 
    text: "Premier chantier à l'international",
    icon: MapPin,
    color: '#DC2626',
    description: "Expansion au Sénégal"
  },
  { 
    year: "2022", 
    text: "87ᵉ projet livré",
    icon: CheckCircle,
    color: '#16A34A',
    description: "Un jalon important"
  },
]

function Milestone({ milestone, index }) {
  const Icon = milestone.icon;

  return (
    <motion.div
      className="relative group p-6 rounded-2xl bg-white transition-all duration-500"
      style={{
        border: `1px solid ${T.line}`,
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{
        y: -4,
        boxShadow: `0 20px 60px ${milestone.color}20`,
        borderColor: milestone.color
      }}
    >
      <div className="flex items-start gap-4">
        {/* Icône */}
        <motion.div
          className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: `${milestone.color}15` }}
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
          <Icon size={22} style={{ color: milestone.color }} />
        </motion.div>

        <div>
          <div className="flex items-center gap-3 mb-1">
            <span className="text-2xl font-bold" style={{ 
              fontFamily: "'Sora', sans-serif", 
              color: milestone.color 
            }}>
              {milestone.year}
            </span>
            {index < MILESTONES.length - 1 && (
              <span className="text-xs" style={{ color: T.muted }}>→</span>
            )}
          </div>
          <div className="text-sm font-medium" style={{ color: T.navy }}>
            {milestone.text}
          </div>
          <div className="text-xs mt-1" style={{ color: T.muted }}>
            {milestone.description}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Milestones() {
  return (
    <Reveal delay={100}>
      <div className="mt-16 pt-12 border-t" style={{ borderColor: T.line }}>
        <div className="flex items-center gap-3 mb-10">
          <h3 className="text-2xl font-semibold" style={{ 
            fontFamily: "'Sora', sans-serif", 
            color: T.navy 
          }}>
            Nos jalons
          </h3>
          <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${T.line}, transparent)` }} />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {MILESTONES.map((milestone, index) => (
            <Milestone key={milestone.year} milestone={milestone} index={index} />
          ))}
        </div>

        {/* Ligne de progression */}
        <div className="relative mt-10">
          <div className="flex justify-between items-center">
            {MILESTONES.map((_, index) => (
              <div key={index} className="flex flex-col items-center">
                <motion.div
                  className="w-3 h-3 rounded-full"
                  style={{ background: T.accent }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.2 }}
                />
              </div>
            ))}
            <motion.div
              className="absolute left-0 right-0 h-0.5 -z-10"
              style={{ background: T.line }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
            />
          </div>
        </div>
      </div>
    </Reveal>
  );
}