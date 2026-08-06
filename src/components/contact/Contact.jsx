// src/components/contact/Contact.jsx
import React, { useState } from 'react'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'
import { Eyebrow } from '../common/Eyebrow'
import { ContactInfo } from './ContactInfo'
import { ContactForm } from './ContactForm'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export function Contact() {
  const [form, setForm] = useState({ 
    name: "", 
    company: "", 
    email: "", 
    phone: "",
    subject: "",
    message: "" 
  });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Mapping des sujets
    const subjectMap = {
      'Devis': 'Demande de Devis',
      'Projet': 'Nouveau Projet',
      'Information': "Demande d'Information",
      'Rendez-vous': 'Prise de Rendez-vous',
      'Autre': 'Demande Générale'
    };

    const formattedSubject = subjectMap[form.subject] || 'Demande de Contact';
    const currentDate = new Date().toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    // Construction du message structuré
    const structuredMessage = `
============================================
      📋 NOUVELLE DEMANDE DE CONTACT
============================================

👤 INFORMATIONS DU DEMANDEUR
--------------------------------------------
Nom complet    : ${form.name}
${form.company ? `Société        : ${form.company}` : ''}
Email          : ${form.email}
Téléphone      : ${form.phone}

📌 DÉTAILS DE LA DEMANDE
--------------------------------------------
Sujet          : ${formattedSubject}
Date d'envoi   : ${currentDate}

💬 MESSAGE
--------------------------------------------
${form.message}
--------------------------------------------

============================================
SOTUSIN — Services Industriels
📍 Rue Gabès, Cité El Bassatine, Boumhal — 2097 Ben Arous
📞 +216 98 685 673
✉️ sotusin@gmail.com
🌐 www.sotusin.tn
============================================

📅 Date d'envoi : ${currentDate}
📍 Source : Site Web SOTUSIN - Formulaire de Contact
    `;

    try {
      // 🎯 SOLUTION : Utiliser FormData avec un paramètre spécial
      const formData = new FormData();
      formData.append('access_key', import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'd4817432-bd47-4291-87c8-55e59786c199');
      
      // Envoyer le message complet dans 'text' pour éviter l'introduction
      formData.append('text', structuredMessage);
      
      // Champs individuels pour le suivi
      formData.append('name', form.name);
      formData.append('email', form.email);
      formData.append('phone', form.phone);
      formData.append('company', form.company || 'Non renseigné');
      formData.append('subject', formattedSubject);
      
      // En-tête de l'email
      formData.append('subject', `[SOTUSIN] ${formattedSubject} — ${form.name}`);
      
      // Réponse automatique
      formData.append('replyto', form.email);
      
      // ⚠️ TRUC : Ajouter un paramètre pour éviter l'introduction automatique
      formData.append('botcheck', ''); // Anti-spam
      
      // Métadonnées
      formData.append('timestamp', currentDate);
      formData.append('source', 'Site Web SOTUSIN - Formulaire de Contact');

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setSent(true);
        setForm({ name: "", company: "", email: "", phone: "", subject: "", message: "" });
        setError(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setError(data.message || "Une erreur est survenue lors de l'envoi.");
      }
    } catch (err) {
      setError("Erreur de connexion. Veuillez vérifier votre connexion internet.");
      console.error('Erreur d\'envoi:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-20 relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-[400px] h-[400px] rounded-full opacity-[0.02]" style={{ background: T.accent }} />
      <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full opacity-[0.02]" style={{ background: T.accent }} />
      
      <div className="max-w-6xl mx-auto px-6">
        {/* En-tête */}
        <div className="mb-14">
          <Reveal>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="text-[10px] font-semibold tracking-wider px-2.5 py-1 rounded-full" 
                style={{ background: `${T.accent}15`, color: T.accent }}>
                CONTACT
              </span>
              <span className="text-xs" style={{ color: T.muted }}>•</span>
              <span className="text-xs" style={{ color: T.muted }}>Disponible 7j/7</span>
            </div>
            
            <Eyebrow>Contact</Eyebrow>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl max-w-2xl leading-[1.15]" style={{ 
              fontFamily: "'Sora', sans-serif", 
              fontWeight: 700, 
              color: T.navy 
            }}>
              Écrivez-nous,
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">construisons ensemble</span>
                <motion.span 
                  className="absolute -bottom-1.5 left-0 h-1 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  style={{ background: T.accent }}
                />
              </span>
            </h1>
            
            <p className="mt-4 text-sm max-w-md" style={{ color: T.muted }}>
              Une question, un projet ? Notre équipe vous répond dans les meilleurs délais.
            </p>
          </Reveal>
        </div>

        {/* Grille Contact */}
        <div className="grid lg:grid-cols-5 gap-10 mt-10">
          <div className="lg:col-span-2">
            <ContactInfo />
          </div>
          <div className="lg:col-span-3">
            <ContactForm 
              form={form} 
              setForm={setForm} 
              sent={sent} 
              setSent={setSent} 
              submit={submit}
              loading={loading}
              error={error}
            />
          </div>
        </div>

        {/* Localisation */}
        <Reveal delay={100}>
          <motion.div 
            className="mt-16 pt-10 border-t"
            style={{ borderColor: T.line }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 rounded-full" style={{ background: T.accent }} />
              <h3 className="text-lg font-semibold" style={{ fontFamily: "'Sora', sans-serif", color: T.navy }}>
                Notre localisation
              </h3>
              <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${T.line}, transparent)` }} />
            </div>
            
            <div className="rounded-2xl overflow-hidden shadow-xl border relative" style={{ borderColor: T.line }}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d500.3189178600153!2d10.294238!3d36.723911!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd4ca79bffb2c1%3A0x0!2zMzbCsDQzJzI2LjEiTiAxMMKwMTcnMzkuMyJF!5e1!3m2!1sfr!2stn!4v1700000000000!5m2!1sfr!2stn"
                width="100%" 
                height="350" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="strict-origin-when-cross-origin"
                title="Localisation SOTUSIN"
                className="w-full"
              />
              
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg px-4 py-2.5 border flex items-center gap-4" style={{ borderColor: T.line }}>
                <div className="flex items-center gap-2">
                  <span className="text-lg">📍</span>
                  <span className="text-xs font-medium" style={{ color: T.navy }}>
                    36.723911, 10.294238
                  </span>
                </div>
                <div className="w-px h-6" style={{ background: T.line }} />
                <motion.a
                  href="https://maps.app.goo.gl/cqVFXuybLn31eo6D7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-semibold transition-colors hover:gap-2.5"
                  style={{ color: T.accent }}
                  whileHover={{ x: 3 }}
                >
                  <span>Ouvrir</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </motion.a>
              </div>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                <motion.div
                  className="relative"
                  animate={{
                    y: [0, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full border-2 border-accent/30 bg-accent/10 backdrop-blur-sm flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-accent/80 flex items-center justify-center shadow-lg">
                        <span className="text-white text-xl">📍</span>
                      </div>
                    </div>
                    <div className="absolute inset-0 rounded-full border-2 border-accent/20 animate-ping" />
                  </div>
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white/95 backdrop-blur-sm rounded-lg shadow-lg px-3 py-1 text-[10px] font-medium border" style={{ borderColor: T.line, color: T.navy }}>
                    ⬇️ SOTUSIN
                  </div>
                </motion.div>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
              <div className="flex items-center gap-3 text-sm" style={{ color: T.muted }}>
                <span>📍 Rue Gabès, Cité El Bassatine, Boumhal — C.P. 2097, Ben Arous</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: T.fog, color: T.steel }}>
                  Coordonnées exactes
                </span>
              </div>
              <div className="flex items-center gap-3">
                <motion.a
                  href="https://maps.app.goo.gl/cqVFXuybLn31eo6D7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium flex items-center gap-1.5 transition-all duration-300 px-3 py-1.5 rounded-full border"
                  style={{ 
                    color: T.accent,
                    borderColor: `${T.accent}30`,
                    background: `${T.accent}08`
                  }}
                  whileHover={{ 
                    scale: 1.02,
                    background: `${T.accent}15`
                  }}
                >
                  <Sparkles size={12} />
                  Voir sur Google Maps
                </motion.a>
                <motion.button
                  onClick={() => {
                    navigator.clipboard?.writeText('36.723911, 10.294238');
                  }}
                  className="text-[10px] px-2 py-1 rounded transition-colors hover:bg-fog"
                  style={{ color: T.muted }}
                  whileHover={{ color: T.accent }}
                >
                  Copier les coordonnées
                </motion.button>
              </div>
            </div>
          </motion.div>
        </Reveal>

        {/* CTA supplémentaire */}
        <Reveal delay={150}>
          <motion.div 
            className="mt-12 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4"
            style={{ borderColor: T.line }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: `${T.accent}15` }}>
                <Sparkles size={18} style={{ color: T.accent }} />
              </div>
              <div>
                <p className="text-sm font-medium" style={{ color: T.navy }}>
                  Réponse sous 24h
                </p>
                <p className="text-xs" style={{ color: T.muted }}>
                  Devis gratuit et étude personnalisée
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-xs" style={{ color: T.muted }}>
              <span>📞 +216 98 685 673</span>
              <span className="w-px h-4" style={{ background: T.line }} />
              <span>✉️ sotusin@gmail.com</span>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </div>
  );
}