import React, { useState, useEffect, useRef } from 'react'
import { Menu, X, ArrowUpRight, Phone, Mail } from 'lucide-react'
import { NAV } from '../../data/navigation'
import { T } from '../../data/constants'
import { motion, AnimatePresence } from 'framer-motion'

export function Nav({ page, setPage }) {
  const [open, setOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const menuRef = useRef(null);

  // Fermer le menu au clic extérieur
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [open]);

  const go = (id) => {
    setPage(id);
    setOpen(false);
    setHoveredItem(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      ref={menuRef}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: "rgba(10,29,46,0.92)",
        backdropFilter: "blur(16px) saturate(1.2)",
        boxShadow: "0 2px 24px rgba(0,0,0,0.3)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
        {/* Logo */}
        <button 
          onClick={() => go("home")} 
          className="flex items-center gap-3 group transition-transform hover:scale-105"
          aria-label="SOTUSIN — Accueil"
        >
          <div className="relative">
            <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
              <rect 
                x="1.5" y="1.5" width="31" height="31" rx="5" 
                fill="none" 
                stroke="#FFFFFF" 
                strokeWidth="1.8"
              />
              <path 
                d="M10 22 L10 13 L17.5 13 L17.5 9 L24.5 9" 
                stroke={T.accent} 
                strokeWidth="2.5" 
                fill="none" 
                strokeLinecap="round"
              />
              <circle cx="17.5" cy="13" r="2" fill={T.accent} />
            </svg>
            
            <div 
              className="absolute -inset-3 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl"
              style={{ background: T.accent }}
            />
          </div>

          <div className="flex flex-col items-start leading-none">
            <span
              className="tracking-tight"
              style={{
                fontFamily: "'Sora', sans-serif",
                fontSize: "19px",
                fontWeight: 700,
                color: "#FFFFFF",
              }}
            >
              SOTUSIN
            </span>
            <span 
              className="text-[8px] tracking-[0.15em] uppercase opacity-60"
              style={{ color: "#FFFFFF" }}
            >
              Industries
            </span>
          </div>
        </button>

        {/* Navigation desktop */}
        <nav className="hidden md:flex items-center gap-2" aria-label="Navigation principale">
          {NAV.map((n) => {
            const isActive = page === n.id;
            const isHovered = hoveredItem === n.id;

            return (
              <motion.button
                key={n.id}
                onClick={() => go(n.id)}
                onMouseEnter={() => setHoveredItem(n.id)}
                onMouseLeave={() => setHoveredItem(null)}
                aria-current={isActive ? "page" : undefined}
                className="relative px-4 py-2.5 text-[13px] tracking-wide transition-all duration-300 rounded-lg"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  color: isActive ? T.accent : "rgba(255,255,255,0.8)",
                  background: isActive ? `${T.accent}15` : 'transparent',
                }}
                whileHover={{ 
                  scale: 1.04,
                  background: isActive ? `${T.accent}25` : 'rgba(255,255,255,0.08)'
                }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10">{n.label}</span>

                {/* Indicateur actif */}
                {isActive && (
                  <motion.span
                    className="absolute -bottom-0.5 left-1/2 h-0.5 rounded-full"
                    style={{ background: T.accent }}
                    initial={{ width: 0, x: "-50%" }}
                    animate={{ width: "70%", x: "-50%" }}
                    transition={{ duration: 0.3 }}
                  />
                )}

                {/* Indicateur de survol */}
                {isHovered && !isActive && (
                  <motion.span
                    className="absolute inset-0 rounded-lg"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    style={{ background: 'rgba(255,255,255,0.05)' }}
                  />
                )}
              </motion.button>
            );
          })}
        </nav>

        {/* Actions desktop */}
        <div className="hidden md:flex items-center gap-3">
          <motion.a
            href="tel:+216XXXXXXXX"
            className="flex items-center gap-2 px-3 py-2 text-xs rounded-lg transition-all duration-300"
            style={{
              color: "rgba(255,255,255,0.6)",
              background: "rgba(255,255,255,0.05)",
            }}
            whileHover={{ 
              scale: 1.05,
              color: T.accent,
              background: "rgba(255,255,255,0.1)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            <Phone size={14} />
            <span className="hidden xl:inline">Appeler</span>
          </motion.a>

          <motion.button
            onClick={() => go("contact")}
            className="group relative px-6 py-2.5 text-[13px] font-semibold rounded-full transition-all duration-300 overflow-hidden"
            style={{ 
              fontFamily: "'Inter', sans-serif", 
              background: `linear-gradient(135deg, ${T.accent}, ${T.accent}dd)`,
              color: "#FFFFFF",
              boxShadow: `0 4px 16px ${T.accent}30`
            }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: `0 8px 32px ${T.accent}50`
            }}
            whileTap={{ scale: 0.95 }}
          >
            <span
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)`,
                transform: 'skewX(-20deg)',
                animation: 'shimmer 3s ease-in-out infinite'
              }}
            />
            <span className="relative z-10 flex items-center gap-2">
              Devis gratuit
              <ArrowUpRight size={15} className="group-hover:rotate-45 transition-transform duration-300" />
            </span>
          </motion.button>
        </div>

        {/* Bouton menu mobile */}
        <button
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg transition-colors"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          style={{
            background: open ? 'rgba(255,255,255,0.1)' : 'transparent'
          }}
        >
          {open ? (
            <X size={24} color="#FFFFFF" />
          ) : (
            <Menu size={24} color="#FFFFFF" />
          )}
        </button>
      </div>

      {/* Menu mobile */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="md:hidden bg-[#0A1D2E] border-t shadow-2xl max-h-[calc(100vh-72px)] overflow-y-auto"
            style={{ borderColor: 'rgba(255,255,255,0.05)' }}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {NAV.map((n, index) => {
                const isActive = page === n.id;
                return (
                  <motion.button
                    key={n.id}
                    onClick={() => go(n.id)}
                    className="flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-300"
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      color: isActive ? T.accent : "rgba(255,255,255,0.8)",
                      background: isActive ? `${T.accent}15` : "transparent",
                      fontWeight: isActive ? 600 : 400,
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ 
                      x: 5,
                      background: isActive ? `${T.accent}25` : 'rgba(255,255,255,0.05)'
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>{n.label}</span>
                    {isActive && (
                      <motion.span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: T.accent }}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      />
                    )}
                  </motion.button>
                );
              })}

              <div className="mt-4 pt-4 border-t space-y-3" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                <motion.button
                  onClick={() => go("contact")}
                  className="w-full px-6 py-4 text-sm font-semibold rounded-xl text-white transition-all duration-300 relative overflow-hidden"
                  style={{ 
                    background: `linear-gradient(135deg, ${T.accent}, ${T.accent}dd)`,
                    boxShadow: `0 4px 20px ${T.accent}30`
                  }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Demander un devis
                    <ArrowUpRight size={18} />
                  </span>
                </motion.button>

                <div className="flex gap-3">
                  <motion.a
                    href="tel:+216XXXXXXXX"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm transition-all duration-300"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      color: 'rgba(255,255,255,0.6)',
                      border: '1px solid rgba(255,255,255,0.05)'
                    }}
                    whileHover={{ 
                      background: `${T.accent}15`,
                      color: T.accent
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Phone size={16} />
                    Appeler
                  </motion.a>
                  <motion.a
                    href="mailto:contact@sotusin.tn"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm transition-all duration-300"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      color: 'rgba(255,255,255,0.6)',
                      border: '1px solid rgba(255,255,255,0.05)'
                    }}
                    whileHover={{ 
                      background: `${T.accent}15`,
                      color: T.accent
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Mail size={16} />
                    Email
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%) skewX(-20deg); }
          100% { transform: translateX(200%) skewX(-20deg); }
        }
      `}</style>
    </header>
  );
}