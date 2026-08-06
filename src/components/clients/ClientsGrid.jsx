// src/components/clients/ClientsGrid.jsx
import React, { useState } from 'react'
import { CLIENTS, CLIENT_CATEGORIES } from '../../data/clients'
import { T } from '../../data/constants'
import { motion } from 'framer-motion'
import { Building2, ChevronRight, Sparkles } from 'lucide-react'

// Fonction pour trouver la catégorie d'un client
const getClientCategory = (clientName) => {
  for (const [category, clients] of Object.entries(CLIENT_CATEGORIES)) {
    if (clients.includes(clientName)) {
      return category;
    }
  }
  return 'Autre';
};

// Composant de carte client : nom à gauche, logo petit à droite
function ClientCard({ client, index, isHovered, onHover }) {
  const category = getClientCategory(client.name);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
    >
      <motion.div
        className="relative flex items-center justify-between gap-4 px-4 py-3 rounded-xl bg-white transition-all duration-300 group cursor-default overflow-hidden"
        style={{
          border: `2px solid ${isHovered ? T.accent : T.line}`,
          boxShadow: isHovered ? `0 8px 30px ${T.accent}15` : '0 1px 2px rgba(0,0,0,0.04)',
          transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
        }}
      >
        {/* Effet de fond au survol */}
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ background: `linear-gradient(135deg, ${T.accent}06, transparent)` }}
        />

        {/* Nom + catégorie (gauche) */}
        <div className="relative z-10 flex flex-col min-w-0">
          <span
            className="text-sm font-medium truncate"
            style={{ color: isHovered ? T.accent : T.navy }}
          >
            {client.name}
          </span>
          <span
            className="text-[10px] mt-0.5"
            style={{ color: T.muted }}
          >
            {category}
          </span>
        </div>

        {/* Logo, petit, à droite */}
        <div className="relative z-10 flex items-center justify-end flex-shrink-0 w-[56px] h-[56px]">
          {client.logo ? (
            <motion.img
              src={client.logo}
              alt={`Logo ${client.name}`}
              className="max-h-[56px] max-w-[56px] object-contain"
              animate={{ scale: isHovered ? 1.08 : 1 }}
              transition={{ duration: 0.3 }}
              style={{
                filter: isHovered ? 'none' : 'grayscale(20%)',
                transition: 'filter 0.3s ease'
              }}
            />
          ) : (
            <div
              className="w-full h-full rounded-lg flex items-center justify-center"
              style={{ background: T.fog }}
            >
              <Building2 size={20} style={{ color: T.muted }} />
            </div>
          )}
        </div>

        {/* Barre de progression en bas */}
        <motion.div
          className="absolute bottom-0 left-0 h-0.5 rounded-b-xl"
          initial={{ width: 0 }}
          animate={{ width: isHovered ? '100%' : 0 }}
          transition={{ duration: 0.4 }}
          style={{ background: `linear-gradient(90deg, ${T.accent}, ${T.accent}40)` }}
        />
      </motion.div>
    </motion.div>
  );
}

export function ClientsGrid() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [viewMode, setViewMode] = useState('grid');

  return (
    <div>
      {/* En-tête */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium" style={{ color: T.navy }}>
            {CLIENTS.length} entreprises partenaires
          </span>
          <span className="text-[10px] px-2.5 py-1 rounded-full" style={{ background: `${T.accent}15`, color: T.accent }}>
            En activité
          </span>
        </div>

        {/* Vue mode (optionnel) */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('grid')}
            className="p-1.5 rounded transition-colors"
            style={{ background: viewMode === 'grid' ? T.fog : 'transparent' }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: viewMode === 'grid' ? T.accent : T.muted }}>
              <rect x="3" y="3" width="7" height="7" rx="1" strokeWidth="2" />
              <rect x="14" y="3" width="7" height="7" rx="1" strokeWidth="2" />
              <rect x="3" y="14" width="7" height="7" rx="1" strokeWidth="2" />
              <rect x="14" y="14" width="7" height="7" rx="1" strokeWidth="2" />
            </svg>
          </button>
          <button
            onClick={() => setViewMode('list')}
            className="p-1.5 rounded transition-colors"
            style={{ background: viewMode === 'list' ? T.fog : 'transparent' }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: viewMode === 'list' ? T.accent : T.muted }}>
              <line x1="3" y1="6" x2="21" y2="6" strokeWidth="2" />
              <line x1="3" y1="12" x2="21" y2="12" strokeWidth="2" />
              <line x1="3" y1="18" x2="21" y2="18" strokeWidth="2" />
            </svg>
          </button>
        </div>
      </div>

      {/* Grille */}
      <div className={viewMode === 'grid' 
        ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" 
        : "flex flex-col gap-2"
      }>
        {CLIENTS.map((client, index) => (
          <ClientCard
            key={client.name}
            client={client}
            index={index}
            isHovered={hoveredIndex === index}
            onHover={setHoveredIndex}
          />
        ))}
      </div>

      {/* Indicateur de fin */}
      <div className="flex justify-center mt-8">
        <motion.div 
          className="flex items-center gap-3 text-xs"
          style={{ color: T.muted }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <span className="w-8 h-px" style={{ background: T.line }} />
          <span className="w-8 h-px" style={{ background: T.line }} />
        </motion.div>
      </div>
    </div>
  );
}
