import React, { useState } from 'react'
import { Award, Users, ShieldCheck, Factory, Sparkles, Zap, Heart, Target } from 'lucide-react'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'
import { motion } from 'framer-motion'

const VALUES = [
  { 
    icon: Award, 
    title: "Expérience de terrain", 
    text: "Plus de dix ans d'intervention sur des sites industriels exigeants, du pétrole à l'agroalimentaire.",
    color: '#2563EB',
    bg: '#2563EB10'
  },
  { 
    icon: Users, 
    title: "Équipe qualifiée", 
    text: "Des ouvriers professionnels formés aux normes de sécurité et à la précision d'exécution.",
    color: '#DC2626',
    bg: '#DC262610'
  },
  { 
    icon: ShieldCheck, 
    title: "Qualité garantie", 
    text: "Un contrôle rigoureux à chaque étape, de l'étude à la mise en service.",
    color: '#16A34A',
    bg: '#16A34A10'
  },
  { 
    icon: Factory, 
    title: "Multi-secteurs", 
    text: "Agroalimentaire, pharmaceutique, automobile, énergie et bâtiments publics.",
    color: '#8B5CF6',
    bg: '#8B5CF610'
  },
]

function ValueCard({ value, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = value.icon;

  return (
    <motion.div
      className="group relative p-7 rounded-2xl bg-white transition-all duration-500"
      style={{
        border: `2px solid ${isHovered ? value.color : T.line}`,
        boxShadow: isHovered ? `0 20px 60px ${value.color}20` : '0 1px 3px rgba(0,0,0,0.05)',
        transform: isHovered ? 'translateY(-6px)' : 'translateY(0)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      {/* Effet de fond au survol */}
      <motion.div
        className="absolute inset-0 rounded-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        style={{ background: `linear-gradient(135deg, ${value.bg}, transparent)` }}
      />

      <div className="relative z-10">
        {/* Icône avec animation */}
        <motion.div
          className="w-14 h-14 rounded-xl flex items-center justify-center mb-5"
          style={{ background: value.bg }}
          animate={{
            scale: isHovered ? 1.1 : 1,
            rotate: isHovered ? 5 : 0,
          }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Icon size={26} style={{ color: value.color }} />
        </motion.div>

        <h3 className="text-xl mb-2 transition-colors duration-300" style={{ 
          fontFamily: "'Sora', sans-serif", 
          fontWeight: 600, 
          color: isHovered ? value.color : T.navy 
        }}>
          {value.title}
        </h3>
        
        <p className="text-[14px] leading-relaxed" style={{ color: T.muted }}>
          {value.text}
        </p>

        {/* Ligne décorative */}
        <motion.div
          className="mt-4 h-0.5 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: isHovered ? '40%' : 0 }}
          transition={{ duration: 0.4 }}
          style={{ background: `linear-gradient(90deg, ${value.color}, ${value.color}40)` }}
        />
      </div>
    </motion.div>
  );
}

export function Values() {
  return (
    <div className="py-16">
      <Reveal>
        <div className="flex items-center gap-3 mb-12">
          <h2 className="text-3xl md:text-4xl" style={{ 
            fontFamily: "'Sora', sans-serif", 
            fontWeight: 700, 
            color: T.navy 
          }}>
            Nos valeurs
          </h2>
          <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${T.line}, transparent)` }} />
        </div>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-6">
        {VALUES.map((value, index) => (
          <Reveal key={value.title} delay={index * 70}>
            <ValueCard value={value} index={index} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}