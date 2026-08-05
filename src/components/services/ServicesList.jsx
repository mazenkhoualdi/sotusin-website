import React, { useState } from 'react'
import { SERVICES } from '../../data/services'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'
import { motion } from 'framer-motion'
import { ChevronRight, CheckCircle, ArrowRight } from 'lucide-react'

export function ServicesList() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Couleurs par catégorie
  const getColor = (code) => {
    const colors = {
      'TUY': { accent: '#2563EB', bg: '#2563EB10' },
      'CHA': { accent: '#DC2626', bg: '#DC262610' },
      'PVC': { accent: '#8B5CF6', bg: '#8B5CF610' },
      'MAI': { accent: '#F59E0B', bg: '#F59E0B10' }
    };
    return colors[code] || { accent: T.accent, bg: `${T.accent}10` };
  };

  // Caractéristiques par service
  const getFeatures = (code) => {
    const features = {
      'TUY': ['Soudure TIG/MIG', 'Montage réseaux', 'Contrôle qualité'],
      'CHA': ['Fabrication sur mesure', 'Assemblage', 'Contrôle non destructif'],
      'PVC': ['Réseaux d\'eau', 'Installation sanitaire', 'Maintenance'],
      'MAI': ['Maintenance préventive', 'Dépannage urgent', 'Optimisation']
    };
    return features[code] || ['Étude', 'Installation', 'Maintenance'];
  };

  return (
    <div className="mt-12 space-y-4">
      {SERVICES.map((service, index) => {
        const isHovered = hoveredIndex === index;
        const color = getColor(service.code);
        const features = getFeatures(service.code);

        return (
          <Reveal key={service.code} delay={index * 0.05}>
            <motion.div
              className="group relative bg-white rounded-xl transition-all duration-300 cursor-pointer"
              style={{
                border: `1px solid ${isHovered ? color.accent : T.line}`,
                boxShadow: isHovered ? `0 8px 30px ${color.accent}15` : '0 1px 2px rgba(0,0,0,0.04)',
                transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Fond au survol */}
              <motion.div
                className="absolute inset-0 rounded-xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: isHovered ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                style={{ background: `linear-gradient(135deg, ${color.bg}, transparent)` }}
              />

              <div className="relative z-10 p-4 md:p-5">
                <div className="grid md:grid-cols-12 gap-4 items-center">
                  {/* Code + Icône */}
                  <div className="md:col-span-2 flex items-center gap-4">
                    <motion.span 
                      className="text-sm font-mono font-bold w-10"
                      style={{ 
                        fontFamily: "'JetBrains Mono', monospace", 
                        color: isHovered ? color.accent : '#C3CBD1'
                      }}
                    >
                      {service.code}
                    </motion.span>
                    
                    <motion.div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ 
                        background: isHovered ? color.bg : T.fog,
                        border: isHovered ? `1px solid ${color.accent}25` : '1px solid transparent'
                      }}
                      animate={{
                        scale: isHovered ? 1.05 : 1,
                        rotate: isHovered ? 3 : 0
                      }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <service.icon 
                        size={18} 
                        style={{ 
                          color: isHovered ? color.accent : T.steel,
                          transition: 'color 0.3s ease'
                        }} 
                      />
                    </motion.div>
                  </div>

                  {/* Titre */}
                  <div className="md:col-span-3">
                    <h3 className="text-base font-semibold transition-colors duration-300" style={{ 
                      fontFamily: "'Sora', sans-serif", 
                      color: isHovered ? color.accent : T.navy 
                    }}>
                      {service.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <div className="md:col-span-5">
                    <p className="text-[13px] leading-relaxed" style={{ color: T.muted }}>
                      {service.text}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="md:col-span-2 flex items-center justify-end gap-3">
                    {/* Badges features (apparaissent au survol) */}
                    <motion.div 
                      className="hidden sm:flex items-center gap-1.5"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 10 }}
                      transition={{ duration: 0.3 }}
                    >
                      {features.slice(0, 2).map((feature, i) => (
                        <span 
                          key={i}
                          className="text-[9px] px-2 py-0.5 rounded-full whitespace-nowrap"
                          style={{
                            background: color.bg,
                            color: color.accent,
                            border: `1px solid ${color.accent}20`
                          }}
                        >
                          {feature}
                        </span>
                      ))}
                    </motion.div>
                  </div>
                </div>

                {/* Barre de progression */}
                <motion.div
                  className="absolute bottom-0 left-0 h-0.5 rounded-b-xl"
                  initial={{ width: 0 }}
                  animate={{ width: isHovered ? '100%' : 0 }}
                  transition={{ duration: 0.4 }}
                  style={{ background: `linear-gradient(90deg, ${color.accent}, ${color.accent}40)` }}
                />
              </div>
            </motion.div>
          </Reveal>
        );
      })}

      {/* Indicateur de fin */}
      <div className="flex justify-center pt-4">
        <span className="text-[10px] uppercase tracking-widest opacity-40" style={{ color: T.muted }}>
          {SERVICES.length} domaines d'expertise
        </span>
      </div>
    </div>
  );
}