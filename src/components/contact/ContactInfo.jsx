// src/components/contact/ContactInfo.jsx
import React, { useState } from 'react'
import { MapPin, Phone, Printer, Mail, Clock, Building2, Globe, MessageCircle } from 'lucide-react'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'
import { motion } from 'framer-motion'

function InfoRow({ icon: Icon, label, children, href, delay = 0 }) {
  const [isHovered, setIsHovered] = useState(false);

  const content = (
    <motion.div 
      className="flex items-start gap-4 p-3 rounded-xl transition-all duration-300"
      style={{
        background: isHovered ? `${T.accent}05` : 'transparent',
        border: isHovered ? `1px solid ${T.accent}15` : '1px solid transparent',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
    >
      <div 
        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300"
        style={{ 
          background: isHovered ? `${T.accent}12` : T.fog,
          border: isHovered ? `1px solid ${T.accent}25` : '1px solid transparent'
        }}
      >
        <Icon size={18} style={{ color: isHovered ? T.accent : T.steel }} />
      </div>
      <div>
        <div className="text-[10px] uppercase tracking-wider font-medium" style={{ color: '#94A0A8' }}>
          {label}
        </div>
        <div className="text-sm mt-0.5 font-medium" style={{ color: T.ink }}>
          {children}
        </div>
      </div>
    </motion.div>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        className="block no-underline"
      >
        {content}
      </motion.a>
    );
  }

  return content;
}

export function ContactInfo() {
  return (
    <Reveal>
      <div className="space-y-1">
        {/* Badge de disponibilité */}
        <motion.div 
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4"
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

        {/* Informations de contact avec liens */}
        <InfoRow 
          icon={MapPin} 
          label="Adresse" 
          delay={0.1}
          href="https://maps.app.goo.gl/cqVFXuybLn31eo6D7"
        >
          Rue Gabès, Cité El Bassatine, Boumhal — C.P. 2097, Ben Arous, Tunisie
          <span className="block text-xs font-normal" style={{ color: T.muted }}>
            Coordonnées GPS: 36.723911, 10.294238
          </span>
        </InfoRow>

        <InfoRow 
          icon={Phone} 
          label="Téléphone" 
          delay={0.15}
          href="tel:+21698685673"
        >
          +216 98 685 673
          <span className="block text-xs font-normal" style={{ color: T.muted }}>
            +216 55 776 781
          </span>
        </InfoRow>

        <InfoRow 
          icon={Printer} 
          label="Fax" 
          delay={0.2}
        >
          +216 71 464 165
        </InfoRow>

        <InfoRow 
          icon={Mail} 
          label="Email" 
          delay={0.25}
          href="mailto:sotusin@gmail.com"
        >
          sotusin@gmail.com
        </InfoRow>

        <InfoRow 
          icon={Clock} 
          label="Horaires" 
          delay={0.3}
        >
          <div>Lundi – Vendredi, 9h00 – 17h00</div>
          <div className="text-xs font-normal" style={{ color: T.muted }}>
            Samedi, 9h00 – 13h00
          </div>
        </InfoRow>

        {/* Informations légales */}
        <motion.div 
          className="mt-6 pt-6 border-t space-y-2"
          style={{ borderColor: T.line }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-3 text-xs" style={{ color: '#94A0A8' }}>
            <Building2 size={14} />
            <span>Code TVA : 1309209/H/A/M/000</span>
          </div>
          <div className="flex items-center gap-3 text-xs" style={{ color: '#94A0A8' }}>
            <Globe size={14} />
            <span>Matricule : 001</span>
          </div>
        </motion.div>

        {/* Bouton WhatsApp */}
        <motion.a
          href="https://wa.me/21698685673"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full mt-4 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2"
          style={{
            background: '#25D366',
            color: 'white',
            border: '1px solid #25D366'
          }}
          whileHover={{
            scale: 1.02,
            boxShadow: '0 8px 24px rgba(37, 211, 102, 0.3)'
          }}
          whileTap={{ scale: 0.98 }}
        >
          <MessageCircle size={16} />
          Nous contacter via WhatsApp
        </motion.a>
      </div>
    </Reveal>
  );
}