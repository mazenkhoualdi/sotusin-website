// src/components/projects/ProjectFilters.jsx
import React, { useState } from 'react'
import { Filter, X, ChevronDown } from 'lucide-react'
import { CATEGORY_LABEL, T } from '../../data/constants'
import { motion, AnimatePresence } from 'framer-motion'

export function ProjectFilters({ filter, setFilter }) {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredFilter, setHoveredFilter] = useState(null);

  const getActiveLabel = () => {
    if (filter === 'ALL') return 'Tous les projets';
    return CATEGORY_LABEL[filter] || filter;
  };

  return (
    <div className="mb-10">
      {/* Version desktop */}
      <div className="hidden md:block">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 mr-2">
            <Filter size={16} style={{ color: T.muted }} />
            <span className="text-xs font-medium" style={{ color: T.muted }}>
              Filtrer par :
            </span>
          </div>
          
          <motion.button
            onClick={() => setFilter("ALL")}
            className="px-4 py-2 text-[13px] font-medium rounded-full transition-all duration-300"
            style={{
              border: `2px solid ${filter === 'ALL' ? T.accent : T.line}`,
              color: filter === 'ALL' ? '#FFFFFF' : T.muted,
              background: filter === 'ALL' ? T.accent : 'transparent',
              boxShadow: filter === 'ALL' ? `0 4px 16px ${T.accent}30` : 'none'
            }}
            whileHover={{ 
              scale: 1.04,
              boxShadow: filter === 'ALL' ? `0 8px 24px ${T.accent}40` : 'none'
            }}
            whileTap={{ scale: 0.95 }}
          >
            Tous
          </motion.button>

          {Object.keys(CATEGORY_LABEL).map((k) => {
            const isActive = filter === k;
            const isHovered = hoveredFilter === k;

            return (
              <motion.button
                key={k}
                onClick={() => setFilter(k)}
                onMouseEnter={() => setHoveredFilter(k)}
                onMouseLeave={() => setHoveredFilter(null)}
                className="relative px-4 py-2 text-[13px] font-medium rounded-full transition-all duration-300"
                style={{
                  border: `2px solid ${isActive ? T.accent : T.line}`,
                  color: isActive ? '#FFFFFF' : T.muted,
                  background: isActive ? T.accent : 'transparent',
                  boxShadow: isActive ? `0 4px 16px ${T.accent}30` : 'none'
                }}
                whileHover={{ 
                  scale: 1.04,
                  borderColor: isActive ? T.accent : T.accent,
                  color: isActive ? '#FFFFFF' : T.accent,
                  boxShadow: isActive ? `0 8px 24px ${T.accent}40` : `0 4px 16px ${T.accent}20`
                }}
                whileTap={{ scale: 0.95 }}
              >
                {CATEGORY_LABEL[k]}
                
                {isHovered && !isActive && (
                  <motion.span
                    className="absolute -top-1 -right-1 w-2 h-2 rounded-full"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    style={{ background: T.accent }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Version mobile */}
      <div className="md:hidden">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-4 py-3 rounded-xl flex items-center justify-between transition-all duration-300"
          style={{
            border: `2px solid ${T.line}`,
            background: 'white'
          }}
          whileHover={{ borderColor: T.accent }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center gap-3">
            <Filter size={18} style={{ color: T.accent }} />
            <span className="text-sm font-medium" style={{ color: T.navy }}>
              {getActiveLabel()}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {filter !== 'ALL' && (
              <span className="w-2 h-2 rounded-full" style={{ background: T.accent }} />
            )}
            <motion.div
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown size={18} style={{ color: T.muted }} />
            </motion.div>
          </div>
        </motion.button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="mt-2 p-2 bg-white rounded-xl shadow-xl overflow-hidden"
              style={{ border: `1px solid ${T.line}` }}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex flex-col gap-1">
                <motion.button
                  onClick={() => {
                    setFilter("ALL");
                    setIsOpen(false);
                  }}
                  className="px-4 py-3 text-sm rounded-lg transition-all duration-300 flex items-center justify-between"
                  style={{
                    background: filter === 'ALL' ? `${T.accent}10` : 'transparent',
                    color: filter === 'ALL' ? T.accent : T.ink,
                    fontWeight: filter === 'ALL' ? 600 : 400
                  }}
                  whileHover={{ background: `${T.accent}08` }}
                >
                  <span>Tous les projets</span>
                  {filter === 'ALL' && (
                    <div className="w-2 h-2 rounded-full" style={{ background: T.accent }} />
                  )}
                </motion.button>

                {Object.keys(CATEGORY_LABEL).map((k) => (
                  <motion.button
                    key={k}
                    onClick={() => {
                      setFilter(k);
                      setIsOpen(false);
                    }}
                    className="px-4 py-3 text-sm rounded-lg transition-all duration-300 flex items-center justify-between"
                    style={{
                      background: filter === k ? `${T.accent}10` : 'transparent',
                      color: filter === k ? T.accent : T.ink,
                      fontWeight: filter === k ? 600 : 400
                    }}
                    whileHover={{ background: `${T.accent}08` }}
                  >
                    <span>{CATEGORY_LABEL[k]}</span>
                    {filter === k && (
                      <div className="w-2 h-2 rounded-full" style={{ background: T.accent }} />
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Indicateur */}
      <div className="flex items-center gap-3 mt-4 text-xs">
        <span style={{ color: T.muted }}>
          {filter === 'ALL' ? (
            `Affiche tous les projets (${Object.keys(CATEGORY_LABEL).length} catégories)`
          ) : (
            `Filtre : ${getActiveLabel()}`
          )}
        </span>
        {filter !== 'ALL' && (
          <motion.button
            onClick={() => setFilter("ALL")}
            className="flex items-center gap-1 px-2 py-0.5 rounded-full transition-colors"
            style={{ color: T.accent, background: `${T.accent}10` }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <X size={12} />
            Réinitialiser
          </motion.button>
        )}
      </div>
    </div>
  );
}
