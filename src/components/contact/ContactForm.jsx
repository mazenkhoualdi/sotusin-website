// src/components/contact/ContactForm.jsx
import React, { useState } from 'react'
import { CheckCircle2, ArrowUpRight, Send, User, Building2, Mail, MessageSquare, Sparkles, Phone, Tag, AlertCircle, Loader2 } from 'lucide-react'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'
import { motion, AnimatePresence } from 'framer-motion'

// Composant de champ de formulaire
function Field({ label, value, onChange, type = "text", required = false, icon: Icon, placeholder }) {
  const id = `field-${label.replace(/\s+/g, "-").toLowerCase()}`;
  const [isFocused, setIsFocused] = useState(false);

  return (
    <motion.div 
      className="relative"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <label htmlFor={id} className="text-[11px] font-medium flex items-center gap-1.5" style={{ color: T.muted }}>
        {Icon && <Icon size={13} />}
        {label}
        {required && <span className="text-red-400">*</span>}
      </label>
      <div className="relative mt-1.5">
        <input
          id={id}
          type={type}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className="w-full bg-white border px-4 py-2.5 text-sm rounded-xl outline-none transition-all duration-300"
          style={{ 
            borderColor: isFocused ? T.accent : T.line,
            color: T.ink,
            boxShadow: isFocused ? `0 0 0 3px ${T.accent}15` : 'none'
          }}
        />
        {value && (
          <motion.div
            className="absolute right-3 top-1/2 -translate-y-1/2"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            <CheckCircle2 size={14} style={{ color: T.accent }} />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

// Composant Select pour le sujet
function SubjectSelect({ value, onChange }) {
  const [isFocused, setIsFocused] = useState(false);
  const subjects = [
    { value: '', label: 'Sélectionnez un sujet' },
    { value: 'Devis', label: 'Demande de devis' },
    { value: 'Projet', label: 'Nouveau projet' },
    { value: 'Information', label: "Demande d'information" },
    { value: 'Rendez-vous', label: 'Prise de rendez-vous' },
    { value: 'Autre', label: 'Autre' }
  ];

  return (
    <motion.div 
      className="relative"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <label className="text-[11px] font-medium flex items-center gap-1.5" style={{ color: T.muted }}>
        <Tag size={13} />
        Sujet de la demande
        <span className="text-red-400">*</span>
      </label>
      <div className="relative mt-1.5">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          required
          className="w-full bg-white border px-4 py-2.5 text-sm rounded-xl outline-none transition-all duration-300 appearance-none"
          style={{ 
            borderColor: isFocused ? T.accent : T.line,
            color: T.ink,
            boxShadow: isFocused ? `0 0 0 3px ${T.accent}15` : 'none'
          }}
        >
          {subjects.map((s) => (
            <option key={s.value} value={s.value} style={{ color: s.value ? T.ink : T.muted }}>
              {s.label}
            </option>
          ))}
        </select>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
          <svg className="w-4 h-4" style={{ color: T.muted }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
        {value && (
          <motion.div
            className="absolute right-8 top-1/2 -translate-y-1/2"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            <CheckCircle2 size={14} style={{ color: T.accent }} />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

export function ContactForm({ form, setForm, sent, setSent, submit, loading, error }) {
  const [focused, setFocused] = useState(false);

  // État de succès - Message envoyé
  if (sent) {
    return (
      <Reveal delay={90}>
        <motion.div 
          className="rounded-2xl p-8 bg-white shadow-xl"
          style={{ border: `1px solid ${T.line}` }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="flex flex-col items-center text-center gap-4">
            <motion.div
              className="w-20 h-20 rounded-full flex items-center justify-center"
              style={{ background: `${T.accent}15` }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
            >
              <CheckCircle2 size={40} style={{ color: T.accent }} />
            </motion.div>
            
            <h3 className="text-2xl font-bold" style={{ fontFamily: "'Sora', sans-serif", color: T.navy }}>
              Message envoyé ! 🎉
            </h3>
            
            <p className="text-sm max-w-sm" style={{ color: T.muted }}>
              Merci, <strong style={{ color: T.navy }}>{form.name || "votre message"}</strong> a bien été pris en compte. 
              Notre équipe vous recontactera au plus vite.
            </p>

            <div className="flex items-center gap-2 text-xs px-4 py-2 rounded-full" style={{ background: T.fog }}>
              <Sparkles size={12} style={{ color: T.accent }} />
              <span style={{ color: T.steel }}>Réponse sous 24h</span>
            </div>

            <motion.button
              onClick={() => { 
                setSent(false); 
                setForm({ name: "", company: "", email: "", phone: "", subject: "", message: "" }); 
              }}
              className="mt-2 px-6 py-2.5 text-sm font-semibold rounded-full transition-all duration-300"
              style={{ 
                background: T.fog,
                color: T.navy,
                border: `1px solid ${T.line}`
              }}
              whileHover={{ 
                scale: 1.02,
                background: `${T.accent}10`,
                borderColor: T.accent
              }}
              whileTap={{ scale: 0.95 }}
            >
              Nouveau message
            </motion.button>
          </div>
        </motion.div>
      </Reveal>
    );
  }

  // Formulaire
  return (
    <Reveal delay={90}>
      <motion.div 
        className="rounded-2xl p-6 bg-white shadow-sm"
        style={{ border: `1px solid ${T.line}` }}
      >
        <div className="flex items-center gap-2 mb-5">
          <div className="w-1 h-6 rounded-full" style={{ background: T.accent }} />
          <h3 className="text-lg font-semibold" style={{ fontFamily: "'Sora', sans-serif", color: T.navy }}>
            Envoyez-nous un message
          </h3>
          <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: T.fog, color: T.muted }}>
            Formulaire
          </span>
        </div>

        {/* Message d'erreur */}
        <AnimatePresence>
          {error && (
            <motion.div
              className="mb-4 p-3 rounded-xl flex items-start gap-3"
              style={{
                background: '#FEF2F2',
                border: '1px solid #FECACA',
                color: '#DC2626'
              }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <AlertCircle size={18} className="shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">Erreur d'envoi</p>
                <p className="text-xs mt-0.5" style={{ color: '#DC262680' }}>{error}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={submit} className="space-y-4" noValidate>
          {/* Nom et Société */}
          <div className="grid sm:grid-cols-2 gap-4">
            <Field 
              label="Nom complet" 
              value={form.name} 
              onChange={(v) => setForm({ ...form, name: v })} 
              required 
              icon={User}
              placeholder="Jean Dupont"
            />
            <Field 
              label="Société" 
              value={form.company} 
              onChange={(v) => setForm({ ...form, company: v })} 
              icon={Building2}
              placeholder="Votre société"
            />
          </div>

          {/* Email et Téléphone */}
          <div className="grid sm:grid-cols-2 gap-4">
            <Field 
              label="Email" 
              type="email" 
              value={form.email} 
              onChange={(v) => setForm({ ...form, email: v })} 
              required 
              icon={Mail}
              placeholder="contact@entreprise.com"
            />
            <Field 
              label="Téléphone" 
              type="tel" 
              value={form.phone} 
              onChange={(v) => setForm({ ...form, phone: v })} 
              required 
              icon={Phone}
              placeholder="+216 XX XXX XXX"
            />
          </div>

          {/* Sujet */}
          <SubjectSelect 
            value={form.subject} 
            onChange={(v) => setForm({ ...form, subject: v })} 
          />

          {/* Message */}
          <div>
            <label htmlFor="message" className="text-[11px] font-medium flex items-center gap-1.5" style={{ color: T.muted }}>
              <MessageSquare size={13} />
              Décrivez votre besoin
              <span className="text-red-400">*</span>
            </label>
            <textarea
              id="message"
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="Décrivez votre projet ou votre demande en détail..."
              className="w-full mt-1.5 bg-white border px-4 py-2.5 text-sm rounded-xl outline-none transition-all duration-300 resize-none"
              style={{ 
                borderColor: focused ? T.accent : T.line,
                color: T.ink,
                boxShadow: focused ? `0 0 0 3px ${T.accent}15` : 'none'
              }}
            />
            <div className="flex justify-end mt-1">
              <span className="text-[10px]" style={{ color: T.muted }}>
                {form.message.length} caractères
              </span>
            </div>
          </div>

          {/* Bouton d'envoi */}
          <motion.button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3.5 text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
            style={{ 
              background: `linear-gradient(135deg, ${T.accent}, ${T.accent}dd)`,
              color: "#fff",
              boxShadow: `0 4px 16px ${T.accent}30`
            }}
            whileHover={{ 
              scale: loading ? 1 : 1.02,
              boxShadow: loading ? undefined : `0 8px 24px ${T.accent}50`
            }}
            whileTap={{ scale: loading ? 1 : 0.98 }}
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Envoi en cours...
              </>
            ) : (
              <>
                <Send size={16} />
                Envoyer la demande
                <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform" />
              </>
            )}
          </motion.button>

          <p className="text-[10px] text-center" style={{ color: T.muted }}>
            Nous nous engageons à traiter votre demande dans les plus brefs délais.
          </p>
        </form>
      </motion.div>
    </Reveal>
  );
}