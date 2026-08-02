import React from 'react'
import { ChevronRight, Sparkles, Play } from 'lucide-react'
import { IMG } from '../../assets/images'
import { T } from '../../data/constants'
import { Eyebrow } from '../common/Eyebrow'
import { motion } from 'framer-motion'

export function Hero({ loaded, setPage }) {
  return (
    <section className="relative min-h-[94vh] flex items-end overflow-hidden">
      {/* Background Image avec parallax */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.15 }}
        animate={{ scale: loaded ? 1.02 : 1.15 }}
        transition={{ duration: 3, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <img
          src={IMG.hero}
          alt="Structure métallique industrielle en construction, ciel bleu"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Gradient overlay amélioré */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(180deg, rgba(10,29,46,.3) 0%, rgba(10,29,46,.2) 30%, rgba(10,29,46,.7) 70%, rgba(10,29,46,.95) 100%)",
        }}
      />

      {/* Particle/aura effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse" />

      <div className="max-w-7xl mx-auto px-6 relative w-full pb-20 pt-40">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 30 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {/* Badge d'expertise */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: loaded ? 1 : 0, scale: loaded ? 1 : 0.95 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <Sparkles size={15} className="text-accent" style={{ color: T.accent }} />
              <span className="text-white/90 text-xs font-medium tracking-wider">EXPERTISE INDUSTRIELLE</span>
            </div>
          </motion.div>

          <Eyebrow >SOCIÉTÉ TUNISIENNE DE SERVICES INDUSTRIELS</Eyebrow>
          
          <motion.h1
            className="text-white leading-[1.08] max-w-3xl"
            style={{ fontFamily: "'Sora', sans-serif", fontSize: "clamp(2.6rem, 5.6vw, 4.5rem)", fontWeight: 700 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 20 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            La précision industrielle,<br />
            <span className="bg-gradient-to-r from-accent via-white to-accent bg-clip-text text-transparent bg-300% animate-gradient" style={{ '--bg-300': '300%' }}>
              du plan au chantier
            </span>
          </motion.h1>

          <motion.p
            className="text-[#D7E0E6] mt-6 max-w-lg text-[16px] md:text-[18px] leading-relaxed"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 15 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Tuyauterie, chaudronnerie, charpente métallique et réseaux PVC : depuis plus de dix
            ans, SOTUSIN conçoit et installe les infrastructures qui font tourner l'industrie
            tunisienne.
          </motion.p> 

          <motion.div
            className="flex flex-wrap gap-4 mt-9"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 20 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <button
              onClick={() => setPage("services")}
              className="group px-8 py-4 text-sm font-semibold flex items-center gap-2 rounded-full transition-all duration-300 hover:shadow-2xl hover:scale-105"
              style={{ background: T.accent, color: "#fff" }}
            >
              Notre savoir-faire 
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ChevronRight size={18} />
              </motion.div>
            </button>
            <button
              onClick={() => setPage("projects")}
              className="group px-8 py-4 text-sm font-semibold border rounded-full text-white transition-all duration-300 hover:bg-white/15 hover:scale-105 backdrop-blur-sm"
              style={{ borderColor: "rgba(255,255,255,0.3)" }}
            >
              <span className="flex items-center gap-2">
                Voir les réalisations
                <motion.span
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity }}
                >
                  <Play size={14} className="opacity-70" />
                </motion.span>
              </span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}