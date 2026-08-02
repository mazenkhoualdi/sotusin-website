 
import React from 'react'
import { Award, Users, ShieldCheck, Factory } from 'lucide-react'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'

const VALUES = [
  { icon: Award, title: "Expérience de terrain", text: "Plus de dix ans d'intervention sur des sites industriels exigeants, du pétrole à l'agroalimentaire." },
  { icon: Users, title: "Équipe qualifiée", text: "Des ouvriers professionnels formés aux normes de sécurité et à la précision d'exécution." },
  { icon: ShieldCheck, title: "Qualité garantie", text: "Un contrôle rigoureux à chaque étape, de l'étude à la mise en service." },
  { icon: Factory, title: "Multi-secteurs", text: "Agroalimentaire, pharmaceutique, automobile, énergie et bâtiments publics." },
]

export function Values() {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      {VALUES.map((v, i) => (
        <Reveal key={v.title} delay={i * 70}>
          <div className="border rounded-sm p-6 flex gap-4 h-full bg-white shadow-sm transition-shadow hover:shadow-md" style={{ borderColor: T.line }}>
            <v.icon size={22} color={T.accent} className="shrink-0 mt-1" />
            <div>
              <h3 className="mb-1" style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, color: T.navy }}>
                {v.title}
              </h3>
              <p className="text-[14px] leading-relaxed" style={{ color: T.muted }}>{v.text}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}