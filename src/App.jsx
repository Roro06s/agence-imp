import { useState, useEffect, lazy, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import LiliaSection from './components/LiliaSection'
import Services from './components/Services'
import Realisations from './components/Realisations'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import MentionsLegales from './pages/MentionsLegales'
import PolitiqueConfidentialite from './pages/PolitiqueConfidentialite'
import BackgroundPalms from './components/BackgroundPalms'

// ✅ LAZY LOADING des pages services
const AuditStrategie = lazy(() => import('./pages/AuditStrategie'))
const CreationDesign = lazy(() => import('./pages/CreationDesign'))
const Developpement = lazy(() => import('./pages/Developpement'))
const IntelligenceArtificielle = lazy(() => import('./pages/IntelligenceArtificielle'))
const SEOSEA = lazy(() => import('./pages/SEOSEA'))
const MarketingDigital = lazy(() => import('./pages/MarketingDigital'))
const Formations = lazy(() => import('./pages/Formations'))
const AccompagnementPremium = lazy(() => import('./pages/AccompagnementPremium'))

import './App.css'

// 🍎 LOADER MINIMALISTE FAÇON APPLE
function ModernLoader() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 bg-dark flex items-center justify-center z-50"
    >
      {/* Simple spinner élégant */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-16 h-16 border-2 border-primary/20 border-t-primary rounded-full"
      />
    </motion.div>
  )
}

// 🔄 LOADER POUR LES PAGES LAZY (identique mais plus petit)
function PageLoader() {
  return (
    <div className="min-h-screen bg-dark flex items-center justify-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-12 h-12 border-2 border-primary/20 border-t-primary rounded-full"
      />
    </div>
  )
}
// Composant pour scroll to top
function ScrollToTop() {
  const { pathname } = useLocation()
  
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  
  return null
}

// Page d'accueil
function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <LiliaSection />
      <Services />
      <Realisations />
      <Testimonials />
      <Contact />
    </>
  )
}

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulation du chargement initial
    setTimeout(() => {
      setIsLoading(false)
    }, 500) // 2 secondes pour le loader initial
  }, [])

  return (
    <>
      {/* Loader initial au chargement du site */}
      <AnimatePresence>
        {isLoading && <ModernLoader />}
      </AnimatePresence>

      {/* Application principale */}
      {!isLoading && (
        <Router>
          <ScrollToTop />
          <div className="bg-dark text-light overflow-x-hidden">
            <Navbar />
<BackgroundPalms />
            <main>
              {/* Suspense pour le lazy loading des pages */}
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/services/audit-strategie" element={<AuditStrategie />} />
                  <Route path="/services/creation-design" element={<CreationDesign />} />
                  <Route path="/services/developpement" element={<Developpement />} />
                  <Route path="/services/intelligence-artificielle" element={<IntelligenceArtificielle />} />
                  <Route path="/services/seo-sea" element={<SEOSEA />} />
                  <Route path="/services/marketing-digital" element={<MarketingDigital />} />
                  <Route path="/services/formations" element={<Formations />} />
                  <Route path="/services/accompagnement-premium" element={<AccompagnementPremium />} />
                  <Route path="/mentions-legales" element={<MentionsLegales />} />
                  <Route path="/politique-confidentialite" element={<PolitiqueConfidentialite />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
          </div>
        </Router>
      )}
    </>
  )
}

export default App