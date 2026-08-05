import React, { useState } from 'react'
import { MapPin, Phone, Mail, Clock, ArrowUpRight, Linkedin, Facebook, Youtube, Sparkles, Building2, ChevronRight } from 'lucide-react'
import { NAV } from '../../data/navigation'
import { T } from '../../data/constants'
import { motion } from 'framer-motion'

function FooterCol({ title, children, icon: Icon }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center gap-2 mb-4">
        {Icon && <Icon size={16} style={{ color: T.accent }} />}
        <div className="text-xs uppercase tracking-widest" style={{ 
          fontFamily: "'JetBrains Mono', monospace", 
          color: T.accent,
          letterSpacing: '0.15em'
        }}>
          {title}
        </div>
        <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${T.accent}30, transparent)` }} />
      </div>
      <div className="flex flex-col gap-3">{children}</div>
    </motion.div>
  );
}

function SocialLink({ href, icon: Icon, label }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
      style={{
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.08)',
        color: '#93A3AF'
      }}
      whileHover={{ 
        scale: 1.1,
        background: `${T.accent}20`,
        borderColor: T.accent,
        color: T.accent,
        y: -2
      }}
      whileTap={{ scale: 0.9 }}
      aria-label={label}
    >
      <Icon size={18} />
    </motion.a>
  );
}

export function Footer({ setPage }) {
  const [hoveredLink, setHoveredLink] = useState(null);
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ background: T.navyDeep }} className="relative overflow-hidden">
      {/* Décoration de fond */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full opacity-[0.03]" style={{ background: T.accent }} />
        <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full opacity-[0.03]" style={{ background: T.accent }} />
        
        {/* Grille de points décoratifs */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 1px)`,
            backgroundSize: '30px 30px'
          }} />
        </div>

        {/* Ligne de séparation animée */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background: `linear-gradient(90deg, transparent, ${T.accent}40, transparent)`
          }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8 relative">
        <div className="grid md:grid-cols-4 gap-10 lg:gap-12">
          {/* Colonne 1 - Logo et description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="relative">
                <svg width="36" height="36" viewBox="0 0 32 32" aria-hidden="true">
                  <rect x="1" y="1" width="30" height="30" rx="5" fill="none" stroke="#fff" strokeWidth="1.8" />
                  <path d="M9 21 L9 13 L16 13 L16 9 L23 9" stroke={T.accent} strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  <circle cx="16" cy="13" r="1.8" fill={T.accent} />
                </svg>
                <div className="absolute -inset-2 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl" style={{ background: T.accent }} />
              </div>
              <div>
                <span className="text-white text-xl block" style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700 }}>
                  SOTUSIN
                </span>
                <span className="text-[9px] tracking-[0.15em] uppercase opacity-50" style={{ color: '#93A3AF' }}>
                  Industries
                </span>
              </div>
            </div>
            
            <p className="text-sm leading-relaxed mb-4" style={{ color: '#93A3AF' }}>
              Société Tunisienne de Services Industriels. Tuyauterie, chaudronnerie, charpente
              métallique et réseaux PVC pour l'industrie tunisienne.
            </p>

            {/* Badge de qualité */}
            <motion.div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
              style={{
                background: `${T.accent}15`,
                border: `1px solid ${T.accent}20`
              }}
              whileHover={{ scale: 1.05 }}
            >
              <Sparkles size={12} style={{ color: T.accent }} />
              <span className="text-[10px] font-medium" style={{ color: T.accent }}>
                Certifié ISO 9001
              </span>
            </motion.div>

            {/* Réseaux sociaux */}
            <div className="flex gap-2 mt-4">
              <SocialLink href="#" icon={Linkedin} label="LinkedIn" />
              <SocialLink href="#" icon={Facebook} label="Facebook" />
              <SocialLink href="#" icon={Youtube} label="YouTube" />
            </div>
          </motion.div>

          {/* Colonne 2 - Navigation */}
          <FooterCol title="Navigation" icon={ChevronRight}>
            {NAV.map((n) => (
              <motion.button
                key={n.id}
                onClick={() => setPage(n.id)}
                className="group text-sm text-left transition-all duration-300 flex items-center gap-2"
                style={{ color: '#93A3AF' }}
                whileHover={{ x: 5 }}
                onMouseEnter={() => setHoveredLink(n.id)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                <motion.span
                  className="w-1 h-1 rounded-full"
                  style={{ background: T.accent }}
                  animate={{
                    opacity: hoveredLink === n.id ? 1 : 0,
                    scale: hoveredLink === n.id ? 1 : 0
                  }}
                />
                <span className="group-hover:text-white transition-colors">
                  {n.label}
                </span>
              </motion.button>
            ))}
          </FooterCol>

          {/* Colonne 3 - Contact */}
          <FooterCol title="Contact" icon={Phone}>
            <motion.a
              href="https://maps.google.com/?q=Rue+Gabès,+Cité+El+Bassatine,+Boumhal+2097+Ben+Arous"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-sm transition-all duration-300 hover:text-white group"
              style={{ color: '#93A3AF' }}
              whileHover={{ x: 3 }}
            >
              <MapPin size={16} className="mt-0.5 shrink-0" style={{ color: T.accent }} />
              <span>Rue Gabès, Cité El Bassatine, Boumhal — 2097 Ben Arous</span>
            </motion.a>

            <motion.a
              href="tel:+21698685673"
              className="flex items-center gap-3 text-sm transition-all duration-300 hover:text-white group"
              style={{ color: '#93A3AF' }}
              whileHover={{ x: 3 }}
            >
              <Phone size={16} style={{ color: T.accent }} />
              <span>+216 98 685 673</span>
            </motion.a>

            <motion.a
              href="mailto:sotusin@gmail.com"
              className="flex items-center gap-3 text-sm transition-all duration-300 hover:text-white group"
              style={{ color: '#93A3AF' }}
              whileHover={{ x: 3 }}
            >
              <Mail size={16} style={{ color: T.accent }} />
              <span>sotusin@gmail.com</span>
            </motion.a>

            {/* Bouton contact rapide */}
            <motion.button
              onClick={() => setPage("contact")}
              className="mt-2 flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-all duration-300"
              style={{
                background: `${T.accent}15`,
                color: T.accent,
                border: `1px solid ${T.accent}20`
              }}
              whileHover={{
                scale: 1.05,
                background: `${T.accent}25`
              }}
              whileTap={{ scale: 0.95 }}
            >
              Nous contacter
              <ArrowUpRight size={14} />
            </motion.button>
          </FooterCol>

          {/* Colonne 4 - Horaires */}
          <FooterCol title="Horaires" icon={Clock}>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm" style={{ color: '#93A3AF' }}>
                <Clock size={16} style={{ color: T.accent }} className="mt-0.5" />
                <div>
                  <div>Lun – Ven · 8h00 – 17h00</div>
                  <div >Sam · 8h00 – 13h00</div>
                </div>
              </div>

              <div className="pt-3 border-t" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                <div className="text-xs" style={{ fontFamily: "'JetBrains Mono', monospace", color: '#5C6B76' }}>
                  <span className="block">Code TVA : 1309209/H/A/M/000</span>
                  <span className="block mt-1">Matricule : 001</span>
                </div>
              </div>

              {/* Statut de disponibilité */}
              <motion.div
                className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                style={{
                  background: 'rgba(34, 197, 94, 0.1)',
                  border: '1px solid rgba(34, 197, 94, 0.2)'
                }}
                animate={{
                  opacity: [1, 0.7, 1]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <span className="text-[10px] font-medium" style={{ color: '#4ADE80' }}>
                  Disponible maintenant
                </span>
              </motion.div>
            </div>
          </FooterCol>
        </div>

        {/* Pied de page */}
        <motion.div
          className="mt-12 pt-6 border-t flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ borderColor: 'rgba(255,255,255,0.06)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex flex-wrap items-center gap-4 text-xs" style={{ color: '#5C6B76' }}>
            <span>© {currentYear} SOTUSIN — Tous droits réservés.</span>
            <span className="w-px h-3" style={{ background: 'rgba(255,255,255,0.1)' }} />
            <span>Conçu pour représenter le savoir-faire industriel tunisien.</span>
          </div>
          
          <div className="flex items-center gap-4 text-xs">
            <motion.button
              className="transition-colors hover:text-white"
              style={{ color: '#5C6B76' }}
              whileHover={{ color: T.accent }}
            >
              Mentions légales
            </motion.button>
            <span className="w-px h-3" style={{ background: 'rgba(255,255,255,0.1)' }} />
            <motion.button
              className="transition-colors hover:text-white"
              style={{ color: '#5C6B76' }}
              whileHover={{ color: T.accent }}
            >
              Politique de confidentialité
            </motion.button>
          </div>

          {/* Bouton retour en haut */}
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 px-3 py-1.5 text-xs rounded-lg transition-all duration-300"
            style={{
              background: 'rgba(255,255,255,0.05)',
              color: '#5C6B76',
              border: '1px solid rgba(255,255,255,0.06)'
            }}
            whileHover={{
              background: `${T.accent}15`,
              color: T.accent,
              borderColor: T.accent
            }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Haut de page</span>
            <ArrowUpRight size={12} />
          </motion.button>
        </motion.div>
      </div>
    </footer>
  );
}