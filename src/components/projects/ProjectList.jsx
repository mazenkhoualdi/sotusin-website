// src/components/projects/ProjectList.jsx
import React, { useState } from 'react'
import { PROJECTS } from '../../data/projects'
import { CATEGORY_LABEL, T } from '../../data/constants'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Calendar, Image, ArrowUpRight } from 'lucide-react'
import { ProjectGalleryModal } from './ProjectGalleryModal'

// Couleurs par catégorie
const CATEGORY_COLORS = {
  'tuyaute': { border: '#2563EB', bg: '#2563EB10' },
  'chaudron': { border: '#DC2626', bg: '#DC262610' },
  'charpente': { border: '#16A34A', bg: '#16A34A10' },
  'pvc': { border: '#8B5CF6', bg: '#8B5CF610' },
  'maintenance': { border: '#F59E0B', bg: '#F59E0B10' }
};

const getCategoryColor = (cat) => CATEGORY_COLORS[cat] || { border: T.accent, bg: `${T.accent}10` };

export function ProjectList({ filter }) {
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered = filter === "ALL"
    ? PROJECTS
    : PROJECTS.filter((p) => p.cat === filter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <div>
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filtered.map((p) => {
            const colors = getCategoryColor(p.cat);
            return (
              <motion.div
                key={p.id}
                variants={itemVariants}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="group cursor-pointer rounded-2xl overflow-hidden bg-white"
                style={{ border: `1px solid ${T.line}`, boxShadow: '0 1px 3px rgba(15,42,67,0.06)' }}
                onClick={() => setSelectedProject(p)}
              >
                {/* Photo de couverture */}
                <div className="relative w-full aspect-[4/3] overflow-hidden" style={{ background: T.fog }}>
                  <motion.img
                    src={p.images?.[0] || '/placeholder-project.jpg'}
                    alt={p.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.5 }}
                  />
                  
                  <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, transparent 25%, transparent 70%, rgba(0,0,0,0.45) 100%)' }}
                  />

                  {/* Badge catégorie */}
                  <span
                    className="absolute top-3 left-3 text-[10px] uppercase tracking-widest font-mono px-2.5 py-1 rounded-full"
                    style={{ background: 'rgba(255,255,255,0.92)', color: colors.border }}
                  >
                    {CATEGORY_LABEL[p.cat]}
                  </span>

                  {/* Nombre de photos */}
                  {p.images && p.images.length > 1 && (
                    <span
                      className="absolute top-3 right-3 flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full"
                      style={{ background: 'rgba(15,42,67,0.65)', color: '#FFFFFF' }}
                    >
                      <Image size={12} />
                      {p.images.length}
                    </span>
                  )}

                  {/* Icône d'ouverture */}
                  <motion.div
                    className="absolute bottom-3 right-3 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: T.accent }}
                  >
                    <ArrowUpRight size={16} color="#FFFFFF" />
                  </motion.div>
                </div>

                {/* Contenu */}
                <div className="p-5">
                  <div className="flex flex-wrap items-center gap-3 mb-2 text-xs" style={{ color: T.muted }}>
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {p.year}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={12} />
                      {p.place}
                    </span>
                  </div>
                  <h3
                    className="text-base font-semibold mb-1.5 transition-colors duration-300 group-hover:opacity-80"
                    style={{ color: T.navy, fontFamily: "'Sora', sans-serif" }}
                  >
                    {p.name}
                  </h3>
                  <p className="text-sm line-clamp-2" style={{ color: T.muted }}>
                    {p.summary || p.description?.slice(0, 80) + '...' || ''}
                  </p>
                </div>

                {/* Barre animée */}
                <motion.div
                  className="h-0.5"
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  style={{ background: `linear-gradient(90deg, ${colors.border}, ${colors.border}40)` }}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Message si aucun projet */}
      <AnimatePresence>
        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="py-16 text-center"
          >
            <div className="text-4xl mb-4">🔍</div>
            <p className="text-sm font-medium" style={{ color: T.navy }}>
              Aucun projet dans cette catégorie
            </p>
            <p className="text-xs mt-1" style={{ color: T.muted }}>
              Essayez de modifier votre filtre
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compteur */}
      {filtered.length > 0 && (
        <div className="flex justify-center py-6">
          <div className="flex items-center gap-3 text-xs" style={{ color: T.muted }}>
            <span className="w-8 h-px" style={{ background: T.line }} />
            <span className="w-8 h-px" style={{ background: T.line }} />
          </div>
        </div>
      )}

      {/* Modale */}
      <ProjectGalleryModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
