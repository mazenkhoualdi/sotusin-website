import React from 'react'
import { T } from '../../data/constants'
import { Reveal } from '../common/Reveal'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect } from 'react'

const StatCard = ({ value, label, delay }) => {
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });
  
  const count = useMotionValue(0);
  // Utiliser useMotionValue et non useTransform pour avoir une valeur directe
  const [displayValue, setDisplayValue] = React.useState(0);

  useEffect(() => {
    if (inView && typeof value === 'number') {
      const animation = animate(count, value, {
        duration: 2,
        ease: "easeOut"
      });
      
      // Mettre à jour l'affichage à chaque frame
      const unsubscribe = count.onChange((latest) => {
        setDisplayValue(Math.round(latest));
      });
      
      return () => {
        animation.stop();
        unsubscribe();
      };
    }
  }, [inView, value, count]);

  // Si la valeur est un nombre, afficher la valeur animée, sinon afficher la valeur statique
  const finalValue = typeof value === 'number' ? displayValue : value;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="group"
    >
      <div className="border-l-2 pl-5 py-2 hover:border-l-4 transition-all duration-300" style={{ borderColor: T.accent }}>
        <div className="text-4xl md:text-5xl" style={{ fontFamily: "'Sora', sans-serif", fontWeight: 700, color: T.navy }}>
          {finalValue}
        </div>
        <div className="text-[13px] mt-1.5 tracking-wide" style={{ color: T.muted }}>{label}</div>
        <motion.div
          className="h-0.5 mt-3 rounded-full"
          initial={{ width: 0 }}
          animate={inView ? { width: '100%' } : {}}
          transition={{ duration: 1.5, delay: delay + 0.3 }}
          style={{ background: `linear-gradient(90deg, ${T.accent}, ${T.accent}40)` }}
        />
      </div>
    </motion.div>
  );
};

export function Stats() {
  const stats = [
    { value: 10, label: "Années d'expérience", delay: 0 },
    { value: 87, label: "Projets réalisés", delay: 0.1 },
    { value: 30, label: "Clients industriels", delay: 0.2 },
    { value: 5, label: "Corps de métier", delay: 0.3 }
  ];

  return (
    <section className="py-24 relative overflow-hidden" style={{ background: T.fog }}>
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ 
          backgroundImage: `radial-gradient(circle at 2px 2px, ${T.navy} 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 relative z-10">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}