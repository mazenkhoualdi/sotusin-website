 
import React from 'react'
import { T } from '../../data/constants'

export function Eyebrow({ children, light = false }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="h-px w-9" style={{ background: T.accent }} />
      <span
        className="text-[13px] tracking-[0.46em] uppercase"
        style={{ 
          fontFamily: "'JetBrains Mono', monospace", 
          color: light ? T.accentLight : T.accent 
        }}
      >
        {children}
      </span>
    </div>
  );
}