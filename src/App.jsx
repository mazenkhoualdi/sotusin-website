import React, { useState } from 'react'
import { Nav } from './components/common/Nav'
import { Footer } from './components/common/Footer'
import { Home } from './components/home/Home'
import { About } from './components/about/About'
import { Services } from './components/services/Services'
import { Projects } from './components/projects/Projects'
import { Clients } from './components/clients/Clients'
import { Contact } from './components/contact/Contact'
import { T } from './data/constants'

function App() {
  const [page, setPage] = useState("home")

  return (
    <div className="min-h-screen" style={{ fontFamily: "'Inter', sans-serif", background: T.canvas }}>
      <style>{`
        a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible {
          outline: 2px solid ${T.accent};
          outline-offset: 2px;
        }
      `}</style>

      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:px-4 focus:py-2 focus:rounded-sm" style={{ color: T.navy }}>
        Aller au contenu
      </a>

      <Nav page={page} setPage={setPage} />

      <main id="main">
        {page === "home" && <Home setPage={setPage} />}
        {page === "about" && <About setPage={setPage} />}
        {page === "services" && <Services />}
        {page === "projects" && <Projects />}
        {page === "clients" && <Clients />}
        {page === "contact" && <Contact />}
      </main>

      <Footer setPage={setPage} />
    </div>
  )
}

export default App
