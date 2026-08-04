import React, { useState } from 'react'
import { ArrowRight, MapPin, Calendar, Tag, Building2, Clock, ChevronRight, Sparkles, Briefcase, Users } from 'lucide-react'
import { PROJECTS } from '../../data/projects'
import { CATEGORY_LABEL, T } from '../../data/constants'
import { Reveal } from '../common/Reveal'
import { Eyebrow } from '../common/Eyebrow'
import { motion } from 'framer-motion'

// Composant de carte de projet amélioré
const ProjectCard = ({ project, index, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Couleurs par catégorie
  const categoryColors = {
    'tuyaute': '#2563EB',
    'chaudron': '#DC2626',
    'charpente': '#16A34A',
    'pvc': '#8B5CF6',
    'maintenance': '#F59E0B'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.08,
        ease: [0.25, 0.1, 0.25, 1]
      }}
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="relative bg-white rounded-2xl p-7 shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden"
        style={{ 
          border: `1px solid ${T.line}`,
        }}
        onClick={onClick}
        whileHover={{ 
          y: -6,
          transition: { type: "spring", stiffness: 300, damping: 25 }
        }}
      >
        {/* Effet de fond au survol */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 30% 0%, ${T.accent}06, transparent 70%)`
          }}
        />

        {/* Icône décorative en arrière-plan */}
        <motion.div
          className="absolute -right-8 -bottom-8 opacity-5"
          animate={{ 
            rotate: isHovered ? 180 : 0,
            scale: isHovered ? 1.1 : 1
          }}
          transition={{ duration: 0.8 }}
        >
          <Building2 size={80} />
        </motion.div>

        {/* En-tête avec année et catégorie */}
        <div className="flex items-start justify-between mb-5 relative z-10">
          <div className="flex items-center gap-3 flex-wrap">
            <span 
              className="text-xs font-mono font-semibold px-3 py-1.5 rounded-lg"
              style={{
                background: T.fog,
                color: T.steel
              }}
            >
              {project.year}
            </span>
            <span 
              className="text-xs font-medium px-3 py-1.5 rounded-lg"
              style={{
                background: `${categoryColors[project.cat] || T.accent}15`,
                color: categoryColors[project.cat] || T.accent
              }}
            >
              {CATEGORY_LABEL[project.cat]}
            </span>
          </div>
          <motion.div
            animate={{ x: isHovered ? 5 : 0 }}
            transition={{ duration: 0.3 }}
            className="opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <ChevronRight size={20} style={{ color: T.accent }} />
          </motion.div>
        </div>

        {/* Nom du projet */}
        <h3 className="text-xl font-bold mb-2 relative z-10" style={{ 
          color: T.navy, 
          fontFamily: "'Sora', sans-serif" 
        }}>
          {project.name}
        </h3>

        {/* Description courte si disponible */}
        {project.description && (
          <p className="text-sm mb-4 line-clamp-2 relative z-10" style={{ color: T.muted }}>
            {project.description}
          </p>
        )}

        {/* Métadonnées */}
        <div className="flex flex-wrap items-center gap-4 text-xs relative z-10">
          <div className="flex items-center gap-1.5" style={{ color: T.muted }}>
            <MapPin size={14} />
            <span>{project.place}</span>
          </div>
          {project.client && (
            <div className="flex items-center gap-1.5" style={{ color: T.muted }}>
              <Users size={14} />
              <span>{project.client}</span>
            </div>
          )}
          {project.duration && (
            <div className="flex items-center gap-1.5" style={{ color: T.muted }}>
              <Clock size={14} />
              <span>{project.duration}</span>
            </div>
          )}
        </div>

        {/* Barre de séparation animée */}
        <motion.div
          className="absolute bottom-0 left-0 h-0.5"
          initial={{ width: 0 }}
          animate={{ width: isHovered ? '100%' : 0 }}
          transition={{ duration: 0.4 }}
          style={{ background: `linear-gradient(90deg, ${T.accent}, ${T.accent}30)` }}
        />

        {/* Élément de décoration d'angle */}
        <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-accent/5 to-transparent" 
            style={{ background: `linear-gradient(225deg, ${T.accent}10, transparent)` }} 
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

// Composant principal
export function FeaturedProjects({ setPage }) {

  // Limiter à 6 projets pour l'affichage
  const displayProjects = PROJECTS.slice(0, 6);

  return (
    <section className="py-28 relative overflow-hidden" style={{ background: T.fog }}>
      {/* Décoration de fond animée */}
      <motion.div 
        className="absolute -right-32 -top-32 w-80 h-80 rounded-full opacity-[0.08] blur-3xl"
        style={{ background: T.accent }}
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360]
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      <motion.div 
        className="absolute -left-32 -bottom-32 w-[400px] h-[400px] rounded-full opacity-[0.08] blur-3xl"
        style={{ background: T.accent }}
        animate={{
          scale: [1, 1.15, 1],
          rotate: [360, 180, 0]
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear"
        }}
      />

      {/* Lignes décoratives */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px" style={{ 
          background: `linear-gradient(90deg, transparent, ${T.accent}20, transparent)` 
        }} />
        <div className="absolute bottom-0 left-0 w-full h-px" style={{ 
          background: `linear-gradient(90deg, transparent, ${T.accent}20, transparent)` 
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* En-tête amélioré */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 mb-16">
          <Reveal>
            <div>
              <div className="inline-flex items-center gap-2 mb-4">
                <span className="text-xs font-semibold tracking-wider px-3 py-1 rounded-full" 
                  style={{ background: `${T.accent}15`, color: T.accent }}>
                  PORTFOLIO
                </span>                
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl" style={{ 
                fontFamily: "'Sora', sans-serif", 
                fontWeight: 700, 
                color: T.navy 
              }}>
                Nos réalisations
                <br />
                <span className="relative inline-block mt-1">
                  <span className="relative" style={{ color: T.accent }}>
                    en vedette
                  </span>
                  <motion.span
                    className="absolute -bottom-2 left-0 h-1 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1, delay: 0.5 }}
                    style={{ background: T.accent }}
                  />
                </span>
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-col items-start lg:items-end gap-4">
              <p className="text-base max-w-md" style={{ color: T.muted }}>
                Découvrez une sélection de nos projets réalisés pour l'industrie tunisienne.
              </p>
              <motion.button
                onClick={() => setPage("projects")}
                className="group inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300"
                style={{ color: T.accent }}
                whileHover={{ x: 5 }}
              >
                Voir tous les projets
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </Reveal>
        </div>

       

        {/* Grille de projets */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayProjects.map((project, index) => (
            <ProjectCard
              key={project.id || index}
              project={project}
              index={index}
              onClick={() => {
                // Navigation vers la page de détail ou ouverture d'un modal
                console.log('Projet sélectionné:', project);
                setPage("projects");
              }}
            />
          ))}
        </div>

        {/* CTA principal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <motion.button
            onClick={() => setPage("projects")}
            className="group inline-flex items-center gap-3 px-10 py-5 rounded-full font-semibold text-white transition-all duration-300 relative overflow-hidden shadow-lg"
            style={{ 
              background: `linear-gradient(135deg, ${T.accent}, ${T.accent}cc)`,
              boxShadow: `0 8px 32px ${T.accent}40`
            }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: `0 12px 48px ${T.accent}60`
            }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Effet de brillance */}
            <motion.span
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)`,
                transform: 'skewX(-20deg)'
              }}
              animate={{
                x: ['-150%', '150%']
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "linear",
                repeatDelay: 0.5
              }}
            />
            <span className="relative z-10 flex items-center gap-3">
              Explorer tous nos projets
              <Sparkles size={18} className="group-hover:rotate-12 transition-transform" />
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </motion.button>

         
        </motion.div>
      </div>
    </section>
  );
}