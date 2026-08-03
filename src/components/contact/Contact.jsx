 
import React, { useState } from 'react'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'
import { Eyebrow } from '../common/Eyebrow'
import { ContactInfo } from './ContactInfo'
import { ContactForm } from './ContactForm'

export function Contact() {
  const [form, setForm] = useState({ name: "", company: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="pt-40 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <Eyebrow>Contact</Eyebrow>
          <h1 className="text-4xl md:text-5xl max-w-2xl mb-4" style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: T.navy }}>
            Écrivez-nous, construisons ensemble
          </h1>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-14 mt-14">
          <ContactInfo />
          <ContactForm form={form} setForm={setForm} sent={sent} setSent={setSent} submit={submit} />
        </div>
      </div>
    </div>
  );
}