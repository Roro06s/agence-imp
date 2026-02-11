import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const Hero = () => {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  })

  // Animations de l'avion
  const planeX = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.7], [-100, 200, 600, 1400])
  const planeY = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.7], [-50, 150, -100, -400])
  const planeRotate = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.7], [45, 10, -30, -60])
  const planeOpacity = useTransform(scrollYProgress, [0, 0.05, 0.6, 0.7], [0, 1, 1, 0])

  return (
    <section 
      ref={heroRef}
      id="hero" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      
      {/* Image de fond FIXE */}
      <div className="fixed inset-0 z-0">
        <img 
          src="/images/accompagnement-workspace.webp" 
          alt="Background" 
          className="w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
          width="1920"
          height="1080"
        />
        {/* Overlay sombre pour la lisibilité */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/65 to-black"></div>
        {/* Overlay noir pur en bas pour masquer les artefacts */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent"></div>
      </div>

      {/* Avion en papier avec trainée */}
      <motion.div
        style={{ 
          x: planeX, 
          y: planeY, 
          rotate: planeRotate,
          opacity: planeOpacity,
        }}
        className="fixed top-0 left-0 z-50 pointer-events-none"
      >
        {/* Trainée de l'avion */}
        <motion.div
          className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-primary via-primary/50 to-transparent blur-sm"
          style={{
            width: useTransform(scrollYProgress, [0, 0.05, 0.5], [0, 300, 300]),
            opacity: useTransform(scrollYProgress, [0, 0.05, 0.5, 0.7], [0, 0.8, 0.8, 0])
          }}
        />
        
        {/* SVG Avion en papier */}
        <svg width="100" height="100" viewBox="0 0 24 24" fill="none" className="drop-shadow-2xl">
          <path 
            d="M2 21L23 12L2 3V10L17 12L2 14V21Z" 
            fill="#D4AF37"
            stroke="#D4AF37"
            strokeWidth="0.5"
          />
          <path 
            d="M2 21L23 12L2 3V10L17 12L2 14V21Z" 
            fill="url(#shine)"
            opacity="0.5"
          />
          <defs>
            <linearGradient id="shine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="white" stopOpacity="0.8"/>
              <stop offset="100%" stopColor="white" stopOpacity="0"/>
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Contenu principal */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-32 pb-20">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center space-x-2 bg-glass px-6 py-3 rounded-full mb-8 border border-primary/30 backdrop-blur-xl"
          >
            <motion.span 
              className="w-2 h-2 bg-primary rounded-full"
              animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="font-body text-sm text-primary font-semibold">Agence 360°</span>
          </motion.div>

          {/* Titre principal - POLICE CINZEL */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="font-title text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold mb-6 leading-tight pb-4"
          >
            Transformez Votre{' '}
            <motion.span 
              className="text-gradient block"
              animate={{ 
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            >
              Présence Digitale
            </motion.span>
          </motion.h1>

          {/* Sous-titre */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="font-body text-lg sm:text-xl md:text-2xl text-light/90 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            De l'audit stratégique à l'intelligence artificielle, 
            nous créons des expériences digitales exceptionnelles 
            qui propulsent votre entreprise vers le succès.
          </motion.p>

          {/* Boutons CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20"
          >
            {/* Bouton doré PLUS GROS */}
            <motion.button
              whileHover={{ 
                scale: 1.05, 
                boxShadow: '0 20px 50px rgba(212, 175, 55, 0.6)',
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth'});
                }
              }}
              className="bg-gradient-gold text-dark font-body font-bold px-10 py-[18px] rounded-full text-lg shadow-gold hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
            >
              <span className="relative z-10">Démarrer un Projet</span>
              <motion.div
                className="absolute inset-0 bg-white/20"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.5 }}
              />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const servicesSection = document.getElementById('services');
                if (servicesSection) {
                  servicesSection.scrollIntoView({ behavior: 'smooth'});
                }
              }}
              className="bg-transparent border-2 border-primary text-primary font-body font-semibold px-10 py-4 rounded-full text-lg hover:bg-primary/10 backdrop-blur-sm transition-all duration-300"
            >
              Découvrir nos Services
            </motion.button>
          </motion.div>

        </motion.div>

      </div>

      {/* Indicateur de scroll - BIEN ESPACÉ */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-30"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-primary/70"
        >
          <span className="text-sm font-body">Scroll pour découvrir</span>
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 5v14M19 12l-7 7-7-7"/>
          </svg>
        </motion.div>
      </motion.div>

    </section>
  )
}

export default Hero