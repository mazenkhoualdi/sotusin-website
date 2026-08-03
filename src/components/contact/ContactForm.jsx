 
import React from 'react'
import { CheckCircle2, ArrowUpRight } from 'lucide-react'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'

function Field({ label, value, onChange, type = "text", required = false }) {
  const id = `field-${label.replace(/\s+/g, "-").toLowerCase()}`;
  return (
    <div>
      <label htmlFor={id} className="text-[12px] font-medium" style={{ color: T.muted }}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full mt-2 bg-white border px-4 py-3 text-sm rounded-sm outline-none transition-shadow focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]"
        style={{ borderColor: T.line, color: T.ink }}
      />
    </div>
  );
}

export function ContactForm({ form, setForm, sent, setSent, submit }) {
  if (sent) {
    return (
      <Reveal delay={90}>
        <div className="border rounded-sm p-8 flex flex-col items-start gap-3 bg-white shadow-sm" style={{ borderColor: T.line }}>
          <CheckCircle2 color={T.accent} size={30} aria-hidden="true" />
          <h3 className="text-lg" style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, color: T.navy }}>
            Message enregistré
          </h3>
          <p className="text-sm" style={{ color: T.muted }}>
            Merci, {form.name || "votre message"} a bien été pris en compte. Notre équipe vous
            recontactera au plus vite.
          </p>
          <button
            onClick={() => { setSent(false); setForm({ name: "", company: "", email: "", message: "" }); }}
            className="text-sm font-semibold mt-2"
            style={{ color: T.accent }}
          >
            Nouveau message
          </button>
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal delay={90}>
      <form onSubmit={submit} className="space-y-5" noValidate>
        <Field label="Nom complet" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
        <Field label="Société" value={form.company} onChange={(v) => setForm({ ...form, company: v })} />
        <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
        <div>
          <label htmlFor="message" className="text-[12px] font-medium" style={{ color: T.muted }}>
            Décrivez votre besoin
          </label>
          <textarea
            id="message"
            required
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full mt-2 bg-white border px-4 py-3 text-sm rounded-sm outline-none transition-shadow focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]"
            style={{ borderColor: T.line, color: T.ink }}
          />
        </div>
        <button
          type="submit"
          className="px-6 py-3.5 text-sm font-semibold rounded-sm flex items-center gap-2 transition-all hover:-translate-y-0.5 hover:brightness-90"
          style={{ background: T.accent, color: "#fff" }}
        >
          Envoyer la demande <ArrowUpRight size={15} />
        </button>
      </form>
    </Reveal>
  );
}