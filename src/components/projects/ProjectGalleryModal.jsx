// src/components/projects/ProjectGalleryModal.jsx
import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, MapPin, Calendar } from 'lucide-react'
import { CATEGORY_LABEL, T } from '../../data/constants'

export function ProjectGalleryModal({ project, onClose }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = original;
    };
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setActiveIndex((i) => (i + 1) % project.images.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((i) => (i - 1 + project.images.length) % project.images.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const goPrev = () =>
    setActiveIndex((i) => (i - 1 + project.images.length) % project.images.length);
  const goNext = () =>
    setActiveIndex((i) => (i + 1) % project.images.length);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center p-3 md:p-6"
        style={{ background: 'rgba(10, 20, 30, 0.88)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative w-full max-w-5xl max-h-[92vh] rounded-2xl overflow-hidden flex flex-col bg-white"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Fermeture */}
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:scale-105"
            style={{ background: 'rgba(15, 42, 67, 0.85)' }}
          >
            <X size={18} color="#FFFFFF" />
          </button>

          <div className="overflow-y-auto">
            {/* Image principale */}
            <div
              className="relative w-full flex items-center justify-center"
              style={{ background: T.navyDeep, minHeight: '260px' }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeIndex}
                  src={project.images[activeIndex]}
                  alt={`${project.name} — photo ${activeIndex + 1}`}
                  className="w-full max-h-[52vh] object-contain"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                />
              </AnimatePresence>

              {project.images.length > 1 && (
                <>
                  <button
                    onClick={goPrev}
                    aria-label="Photo précédente"
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:scale-105"
                    style={{ background: 'rgba(255,255,255,0.15)' }}
                  >
                    <ChevronLeft size={20} color="#FFFFFF" />
                  </button>
                  <button
                    onClick={goNext}
                    aria-label="Photo suivante"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:scale-105"
                    style={{ background: 'rgba(255,255,255,0.15)' }}
                  >
                    <ChevronRight size={20} color="#FFFFFF" />
                  </button>

                  <div
                    className="absolute bottom-3 right-3 text-[11px] font-mono px-2 py-1 rounded-full"
                    style={{ background: 'rgba(0,0,0,0.5)', color: '#FFFFFF' }}
                  >
                    {activeIndex + 1} / {project.images.length}
                  </div>
                </>
              )}
            </div>

            {/* Vignettes */}
            {project.images.length > 1 && (
              <div
                className="flex gap-2 p-3 overflow-x-auto"
                style={{ borderBottom: `1px solid ${T.line}`, background: T.fog }}
              >
                {project.images.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className="shrink-0 rounded-lg overflow-hidden transition-all duration-200"
                    style={{
                      width: 76,
                      height: 76,
                      border: `2px solid ${i === activeIndex ? T.accent : 'transparent'}`,
                      opacity: i === activeIndex ? 1 : 0.65,
                    }}
                  >
                    <img
                      src={src}
                      alt={`Vignette ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Infos */}
            <div className="p-5 md:p-7">
              <div className="flex items-center gap-2 flex-wrap mb-3">
                <span
                  className="text-[10px] uppercase tracking-widest font-mono px-2.5 py-1 rounded-full"
                  style={{ background: `${T.accent}15`, color: T.accent }}
                >
                  {CATEGORY_LABEL[project.cat]}
                </span>
                <span className="flex items-center gap-1 text-xs" style={{ color: T.muted }}>
                  <Calendar size={12} />
                  {project.year}
                </span>
                <span className="flex items-center gap-1 text-xs" style={{ color: T.muted }}>
                  <MapPin size={12} />
                  {project.place}
                </span>
              </div>

              <h3
                className="text-xl md:text-2xl mb-3"
                style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: T.navy }}
              >
                {project.name}
              </h3>

              <p className="text-sm leading-relaxed" style={{ color: T.muted }}>
                {project.description}
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
