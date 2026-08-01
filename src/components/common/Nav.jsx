 
import React, { useState, useEffect } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { NAV } from '../../data/navigation'
import { T } from '../../data/constants'

export function Nav({ page, setPage }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id) => {
    setPage(id);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const dark = scrolled || open;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: dark ? "rgba(240,241,243,0.94)" : "transparent",
        backdropFilter: dark ? "blur(10px)" : "none",
        boxShadow: dark ? "0 1px 0 rgba(15,42,67,0.08)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-[72px] flex items-center justify-between">
        <button onClick={() => go("home")} className="flex items-center gap-2.5" aria-label="SOTUSIN — accueil">
          <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
            <rect x="1" y="1" width="30" height="30" rx="4" fill="none" stroke={dark ? T.navy : "#FFFFFF"} strokeWidth="1.6" />
            <path d="M9 21 L9 13 L16 13 L16 9 L23 9" stroke={T.accent} strokeWidth="2" fill="none" strokeLinecap="round" />
            <circle cx="16" cy="13" r="1.6" fill={T.accent} />
          </svg>
          <span
            className="tracking-wide"
            style={{
              fontFamily: "'Sora', sans-serif",
              fontSize: "18px",
              fontWeight: 700,
              color: dark ? T.navy : "#FFFFFF",
            }}
          >
            SOTUSIN
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-8" aria-label="Navigation principale">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => go(n.id)}
              aria-current={page === n.id ? "page" : undefined}
              className="relative text-[13px] tracking-wide transition-colors py-2"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 500,
                color: page === n.id ? T.accent : dark ? T.ink : "#F2F5F7",
              }}
            >
              {n.label}
              {page === n.id && (
                <span className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full" style={{ background: T.accent }} />
              )}
            </button>
          ))}
        </nav>

        <button
          onClick={() => go("contact")}
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold rounded-sm transition-all hover:-translate-y-0.5 hover:brightness-90"
          style={{ fontFamily: "'Inter', sans-serif", background: T.accent, color: "#FFFFFF" }}
        >
          Demander un devis <ArrowUpRight size={15} />
        </button>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
        >
          {open ? <X size={26} color={T.ink} /> : <Menu size={26} color={dark ? T.ink : "#fff"} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t px-6 py-5 flex flex-col gap-1 shadow-lg" style={{ borderColor: T.line }}>
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => go(n.id)}
              className="text-left text-[15px] py-2.5 border-b"
              style={{
                fontFamily: "'Inter', sans-serif",
                color: page === n.id ? T.accent : T.ink,
                borderColor: T.line,
                fontWeight: page === n.id ? 600 : 400,
              }}
            >
              {n.label}
            </button>
          ))}
          <button
            onClick={() => go("contact")}
            className="mt-4 px-5 py-3 text-sm font-semibold text-center rounded-sm transition-all hover:brightness-90"
            style={{ background: T.accent, color: "#fff" }}
          >
            Demander un devis
          </button>
        </div>
      )}
    </header>
  );
}