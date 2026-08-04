 
import React from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { NAV } from '../../data/navigation'
import { T } from '../../data/constants'

function FooterCol({ title, children }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-widest mb-4" style={{ fontFamily: "'JetBrains Mono', monospace", color: T.accent }}>
        {title}
      </div>
      <div className="flex flex-col gap-2.5">{children}</div>
    </div>
  );
}

export function Footer({ setPage }) {
  return (
    <footer style={{ background: T.navyDeep }} className="pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
              <rect x="1" y="1" width="30" height="30" rx="4" fill="none" stroke="#fff" strokeWidth="1.6" />
              <path d="M9 21 L9 13 L16 13 L16 9 L23 9" stroke={T.accent} strokeWidth="2" fill="none" strokeLinecap="round" />
            </svg>
            <span className="text-white text-lg" style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700 }}>
              SOTUSIN
            </span>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: "#93A3AF" }}>
            Société Tunisienne de Services Industriels. Tuyauterie, chaudronnerie, charpente
            métallique et réseaux PVC pour l'industrie tunisienne.
          </p>
        </div>
        <FooterCol title="Navigation">
          {NAV.map((n) => (
            <button key={n.id} onClick={() => setPage(n.id)} className="text-sm text-left w-fit transition-colors hover:text-white" style={{ color: "#93A3AF" }}>
              {n.label}
            </button>
          ))}
        </FooterCol>
        <FooterCol title="Contact">
          <span className="flex items-start gap-2 text-sm" style={{ color: "#93A3AF" }}>
            <MapPin size={15} className="mt-0.5 shrink-0" /> Rue Gabès, Cité El Bassatine, Boumhal — 2097 Ben Arous
          </span>
          <span className="flex items-center gap-2 text-sm" style={{ color: "#93A3AF" }}>
            <Phone size={15} /> +216 98 685 673
          </span>
          <span className="flex items-center gap-2 text-sm" style={{ color: "#93A3AF" }}>
            <Mail size={15} /> sotusin@gmail.com
          </span>
        </FooterCol>
        <FooterCol title="Horaires">
          <span className="flex items-center gap-2 text-sm" style={{ color: "#93A3AF" }}>
            <Clock size={15} /> Lun – Ven · 8h00 – 17h00
          </span>
          <span className="flex items-center gap-2 text-sm" style={{ color: "#93A3AF" }}>
            <Clock size={15} /> Sam · 8h00 – 13h00
          </span>
          <span className="text-xs mt-2" style={{ color: "#5C6B76", fontFamily: "'JetBrains Mono', monospace" }}>
            Code TVA 1309209/H/A/M/000
          </span>
        </FooterCol>
      </div>
      <div className="max-w-6xl mx-auto px-6 mt-10 pt-6 border-t text-xs flex flex-col md:flex-row justify-between gap-2" 
           style={{ borderColor: "#1C3348", color: "#5C6B76" }}>
        <span>© {new Date().getFullYear()} SOTUSIN — Tous droits réservés.</span>
        <span>Conçu pour représenter le savoir-faire industriel tunisien.</span>
      </div>
    </footer>
  );
}