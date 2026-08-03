 
import React from 'react'
import { MapPin, Phone, Printer, Mail, Clock } from 'lucide-react'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'

function InfoRow({ icon: Icon, label, children }) {
  return (
    <div className="flex items-start gap-4">
      <div className="border rounded-sm p-2.5 shrink-0 bg-white shadow-sm" style={{ borderColor: T.line }}>
        <Icon size={18} color={T.accent} aria-hidden="true" />
      </div>
      <div>
        <div className="text-[11px] uppercase tracking-widest" style={{ fontFamily: "'JetBrains Mono', monospace", color: "#94A0A8" }}>
          {label}
        </div>
        <div className="text-sm mt-1" style={{ color: T.ink }}>{children}</div>
      </div>
    </div>
  );
}

export function ContactInfo() {
  return (
    <Reveal>
      <div className="space-y-6">
        <InfoRow icon={MapPin} label="Adresse">
          Rue Gabès, Cité El Bassatine, Boumhal — C.P. 2097, Ben Arous, Tunisie
        </InfoRow>
        <InfoRow icon={Phone} label="Téléphone">
          +216 98 685 673 · +216 55 776 781
        </InfoRow>
        <InfoRow icon={Printer} label="Fax">
          +216 71 464 165
        </InfoRow>
        <InfoRow icon={Mail} label="Email">
          sotusin@gmail.com
        </InfoRow>
        <InfoRow icon={Clock} label="Horaires">
          Lundi – Vendredi, 9h00 – 17h00
        </InfoRow>
        <div className="pt-4 text-xs" style={{ color: "#94A0A8", fontFamily: "'JetBrains Mono', monospace" }}>
          Code TVA : 1309209/H/A/M/000
        </div>
      </div>
    </Reveal>
  );
}