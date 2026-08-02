import React, { useState, useEffect } from 'react'
import { T } from '../../data/constants'
import { Hero } from './Hero'
import { Stats } from './Stats'
import { ServicesPreview } from './ServicesPreview'
import { FeaturedProjects } from './FeaturedProjects'
import { CtaBand } from '../common/CtaBand'
import { motion, AnimatePresence } from 'framer-motion'

export function Home({ setPage }) {
  const [loaded, setLoaded] = useState(false);
  
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Hero loaded={loaded} setPage={setPage} />
        <Stats loaded={loaded} />
        <ServicesPreview setPage={setPage} />
        <FeaturedProjects setPage={setPage} />
        <CtaBand setPage={setPage} />
      </motion.div>
    </AnimatePresence>
  );
}