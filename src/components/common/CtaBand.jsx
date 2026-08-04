import React, { useState, useEffect } from 'react'
import { ArrowUpRight, Phone, Mail, Sparkles, ChevronRight, MessageSquare, Building2, Clock } from 'lucide-react'
import { T } from '../../data/constants'
import { Reveal } from './Reveal'
import { motion, useAnimation } from 'framer-motion'

export function CtaBand({ setPage }) {
  const [isHovered, setIsHovered] = useState(false);
  const controls = useAnimation();

  // Animation de pulsation pour les éléments décoratifs
  useEffect(() => {
    controls.start({
      scale: [1, 1.05, 1],
      transition: { duration: 3, repeat: Infinity, ease: "easeInOut" }
    });
  }, [controls]);

  return (
    <section className="relative py-24 overflow-hidden" style={{ background: T.navy }}>
      {/* Effet de fond dynamique */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient radial animé */}
        <motion.div
          className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-20"
          style={{ background: T.accent }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Deuxième gradient */}
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full opacity-20"
          style={{ background: '#3B82F6' }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />

        {/* Grille de points décoratifs */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }} />
        </div>

        {/* Lignes décoratives */}
        <div className="absolute top-0 left-0 w-1/3 h-px" style={{
          background: `linear-gradient(90deg, ${T.accent}60, transparent)`
        }} />
        <div className="absolute bottom-0 right-0 w-1/3 h-px" style={{
          background: `linear-gradient(270deg, ${T.accent}60, transparent)`
        }} />
      </div>

      {/* Contenu principal */}
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Partie gauche - Texte */}
          <Reveal className="flex-1">
            <div className="space-y-6">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5">
                  <Sparkles size={14} style={{ color: T.accent }} />
                  <span className="text-white/80 text-xs font-medium tracking-wider">
                    PRÊT À CONSTRUIRE
                  </span>
                </div>
              </motion.div>

              {/* Titre principal */}
              <motion.h2
                className="text-3xl md:text-4xl lg:text-5xl max-w-2xl"
                style={{ 
                  fontFamily: "'Sora', sans-serif", 
                  fontWeight: 700, 
                  color: '#FFFFFF' 
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                Un projet industriel à lancer ?
                <br />
                <span className="relative inline-block mt-2">
                  <span className="relative z-10" style={{ color: T.accent }}>
                    Parlons chantier.
                  </span>
                  {/* Soulignement animé */}
                  <motion.span
                    className="absolute -bottom-2 left-0 h-1 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1, delay: 0.5 }}
                    style={{ background: T.accent }}
                  />
                </span>
              </motion.h2>

              {/* Description */}
              <motion.p
                className="text-white/70 text-base md:text-lg max-w-xl leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                De l'étude à la réalisation, notre équipe vous accompagne dans 
                tous vos projets d'infrastructures industrielles.
              </motion.p>

              {/* Indicateurs de disponibilité */}
              <motion.div
                className="flex flex-wrap items-center gap-6 pt-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="flex items-center gap-2 text-white/60 text-sm">
                  <Clock size={16} style={{ color: T.accent }} />
                  <span>Réponse sous 24h</span>
                </div>
                <div className="flex items-center gap-2 text-white/60 text-sm">
                  <Building2 size={16} style={{ color: T.accent }} />
                  <span>Équipe expérimentée</span>
                </div>
              </motion.div>
            </div>
          </Reveal>

          {/* Partie droite - Actions */}
          <Reveal delay={100} className="flex-shrink-0 w-full lg:w-auto">
            <div className="flex flex-col sm:flex-row lg:flex-col gap-4 w-full">
              {/* Bouton principal */}
              <motion.button
                onClick={() => setPage("contact")}
                className="group relative px-8 py-5 rounded-2xl font-semibold text-white transition-all duration-300 overflow-hidden w-full sm:w-auto lg:w-full"
                style={{ 
                  background: `linear-gradient(135deg, ${T.accent}, ${T.accent}cc)`,
                  boxShadow: `0 8px 32px ${T.accent}40`
                }}
                whileHover={{ 
                  scale: 1.03,
                  boxShadow: `0 12px 48px ${T.accent}60`
                }}
                whileTap={{ scale: 0.97 }}
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
              >
                {/* Effet de brillance */}
                <motion.span
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)`,
                    transform: 'skewX(-20deg)'
                  }}
                  animate={{
                    x: isHovered ? '150%' : '-150%'
                  }}
                  transition={{
                    duration: 0.8,
                    ease: "easeInOut"
                  }}
                />

                <span className="relative z-10 flex items-center justify-center gap-3 text-base">
                  <MessageSquare size={20} className="group-hover:rotate-12 transition-transform" />
                  Demander un devis
                  <motion.div
                    animate={{ 
                      x: isHovered ? 5 : 0,
                      rotate: isHovered ? -45 : 0
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <ArrowUpRight size={20} />
                  </motion.div>
                </span>

                {/* Effet de ripple au clic */}
                <motion.span
                  className="absolute inset-0 rounded-2xl"
                  whileTap={{
                    scale: 2,
                    opacity: 0,
                    transition: { duration: 0.6 }
                  }}
                  style={{
                    background: `radial-gradient(circle, white 10%, transparent 70%)`,
                    transform: 'scale(0)',
                    transformOrigin: 'center'
                  }}
                />
              </motion.button>

              {/* Boutons secondaires */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full">
                <motion.button
                  onClick={() => setPage("contact")}
                  className="group px-6 py-3.5 rounded-xl text-sm font-medium transition-all duration-300 border backdrop-blur-sm hover:bg-white/10 w-full"
                  style={{ 
                    borderColor: 'rgba(255,255,255,0.15)',
                    color: 'rgba(255,255,255,0.8)'
                  }}
                  whileHover={{ 
                    scale: 1.02,
                    borderColor: T.accent,
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="flex items-center justify-center gap-2">
                    <Phone size={16} />
                    Appeler SOTUSIN
                    <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </span>
                </motion.button>

                <motion.button
                  onClick={() => setPage("contact")}
                  className="group px-6 py-3.5 rounded-xl text-sm font-medium transition-all duration-300 border backdrop-blur-sm hover:bg-white/10 w-full"
                  style={{ 
                    borderColor: 'rgba(255,255,255,0.15)',
                    color: 'rgba(255,255,255,0.8)'
                  }}
                  whileHover={{ 
                    scale: 1.02,
                    borderColor: T.accent,
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="flex items-center justify-center gap-2">
                    <Mail size={16} />
                    Nous écrire
                    <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </span>
                </motion.button>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Pied de section */}
        <motion.div
          className="mt-16 pt-8 border-t flex flex-wrap items-center justify-between gap-4"
          style={{ borderColor: 'rgba(255,255,255,0.06)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex items-center gap-6 text-white/40 text-xs">
            <span>Disponible 7j/7</span>
            <span className="w-px h-4 bg-white/10" />
            <span>Devis gratuit</span>
            <span className="w-px h-4 bg-white/10" />
            <span>Étude personnalisée</span>
          </div>
          
          {/* Indicateur de confiance */}
          <div className="flex items-center gap-2">
            <div className="flex -space-x-1">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-6 h-6 rounded-full border-2"
                  style={{ 
                    borderColor: T.navy,
                    background: `linear-gradient(135deg, ${T.accent}80, ${T.accent}30)`
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                />
              ))}
            </div>
            <span className="text-white/40 text-xs">
              +30 clients satisfaits
            </span>
          </div>
        </motion.div>
      </div>

      {/* Effet de particules flottantes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 4 + 2,
              height: Math.random() * 4 + 2,
              background: T.accent,
              opacity: 0.1 + Math.random() * 0.1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 10, 0],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>
    </section>
  );
}