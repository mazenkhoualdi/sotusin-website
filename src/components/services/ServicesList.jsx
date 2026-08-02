 
import React from 'react'
import { SERVICES } from '../../data/services'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'

export function ServicesList() {
  return (
    <div className="mt-16 divide-y border-t border-b" style={{ borderColor: T.line }}>
      {SERVICES.map((s) => (
        <Reveal key={s.code}>
          <div className="grid md:grid-cols-12 gap-6 py-10 items-start" style={{ borderColor: T.line }}>
            <div className="md:col-span-1">
              <span className="text-2xl" style={{ fontFamily: "'JetBrains Mono', monospace", color: "#C3CBD1" }}>
                {s.code}
              </span>
            </div>
            <div className="md:col-span-1">
              <div className="w-11 h-11 rounded-sm flex items-center justify-center" style={{ background: T.fog }}>
                <s.icon size={22} color={T.steel} />
              </div>
            </div>
            <div className="md:col-span-4">
              <h3 className="text-xl" style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, color: T.navy }}>
                {s.title}
              </h3>
            </div>
            <div className="md:col-span-6">
              <p className="text-[15px] leading-relaxed" style={{ color: T.muted }}>{s.text}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}