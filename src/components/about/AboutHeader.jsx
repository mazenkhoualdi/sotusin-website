import React from 'react'
import { IMG } from '../../assets/images'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'
import { Eyebrow } from '../common/Eyebrow'
import { motion } from 'framer-motion'
import { Building2, Award, Users, Clock } from 'lucide-react'

export function AboutHeader() {
  const stats = [
    { icon: Building2, value: "10+", label: "Années d'expertise" },
    { icon: Award, value: "87+", label: "Projets réalisés" },
    { icon: Users, value: "30+", label: "Clients satisfaits" },
    { icon: Clock, value: "24/7", label: "Support technique" }
  ];

  return (
    <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
      <Reveal>
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2">
            <span className="text-xs font-semibold tracking-wider px-3 py-1 rounded-full" 
              style={{ background: `${T.accent}15`, color: T.accent }}>
              À PROPOS
            </span>
          </div>
          
          <Eyebrow>L'entreprise</Eyebrow>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl leading-[1.1]" style={{ 
            fontFamily: "'Sora', sans-serif", 
            fontWeight: 700, 
            color: T.navy 
          }}>
            Société Tunisienne de
            <br />
            <span className="relative inline-block mt-2">
              <span className="relative z-10">Services Industriels</span>
              <motion.span 
                className="absolute -bottom-2 left-0 h-1.5 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1, delay: 0.5 }}
                style={{ background: T.accent }}
              />
            </span>
          </h1>
          
          <p className="leading-relaxed text-[16px] md:text-[17px] max-w-xl" style={{ color: T.muted }}>
            Basée à Boumhal (Ben Arous), SOTUSIN accompagne les industriels tunisiens dans la
            conception, la fabrication et l'installation de leurs infrastructures techniques.
            Notre savoir-faire repose sur une solide expérience de terrain et une équipe capable
            d'intervenir sur des chantiers exigeants avec professionnalisme et précision.
          </p>

          {/* Mini statistiques */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center p-3 rounded-xl"
                style={{
                  background: T.fog,
                  border: `1px solid ${T.line}`
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <stat.icon size={18} style={{ color: T.accent }} className="mx-auto mb-1" />
                <div className="text-lg font-bold" style={{ color: T.navy }}>
                  {stat.value}
                </div>
                <div className="text-[10px]" style={{ color: T.muted }}>{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div className="relative">
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={IMG.team}
              alt="Équipe SOTUSIN sur un chantier industriel"
              className="w-full h-[420px] object-cover"
            />
            
            {/* Badge flottant */}
            <motion.div
              className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 flex items-center gap-4"
              style={{ border: `1px solid ${T.line}` }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: `${T.accent}15` }}>
                <Award size={24} style={{ color: T.accent }} />
              </div>
              <div>
                <div className="text-sm font-bold" style={{ color: T.navy }}>Qualité certifiée</div>
                <div className="text-xs" style={{ color: T.muted }}>ISO 9001</div>
              </div>
            </motion.div>

            {/* Badge de confiance */}
            <motion.div
              className="absolute -top-4 -right-4 bg-white rounded-full shadow-lg p-3"
              style={{ border: `2px solid ${T.accent}` }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.7, type: "spring" }}
            >
              <Users size={20} style={{ color: T.accent }} />
            </motion.div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}