import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  // ✅ Animations simplifiées (moins de stagger)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1, // ← Réduit de 0.2 à 0.1
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 }, // ← Réduit de 50 à 20
    visible: {
      opacity: 1,
      y: 0,
      transition: { 
        duration: 0.4, // ← Réduit de 0.6 à 0.4
        ease: "easeOut"
      },
    },
  }

  const features = [
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Vision Stratégique',
      description: 'Nous analysons votre marché et créons une stratégie digitale sur-mesure pour atteindre vos objectifs.',
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: 'Innovation Continue',
      description: 'Nous intégrons les dernières technologies (IA, automatisation) pour vous donner un avantage compétitif.',
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
      title: 'Excellence & Qualité',
      description: 'Chaque projet est traité avec le plus haut niveau d\'exigence pour garantir des résultats exceptionnels.',
    },
    {
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: 'Accompagnement Premium',
      description: 'Un interlocuteur unique dédié à votre projet du début à la fin, disponible 24/7.',
    },
  ]

  return (
    <section id="about" ref={ref} className="relative py-24 bg-dark overflow-hidden">
      
      {/* Effet de fond */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent opacity-50"></div>
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        
        {/* En-tête de section */}
        <motion.div variants={itemVariants} className="text-center mb-16">
          <motion.span
            className="inline-block font-body text-white text-sm uppercase tracking-widest mb-4"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          >
            Qui sommes-nous ?
          </motion.span>
          <h2 className="font-title text-4xl md:text-5xl lg:text-6xl font-bold text-light mb-6 text-gradient">
            Votre Partenaire 360° Digital
          </h2>
          <p className="font-body text-lg text-light/70 max-w-3xl mx-auto leading-relaxed">
            Nous accompagnons les entreprises dans leur transformation digitale 
            avec une approche globale et des solutions innovantes.
          </p>
        </motion.div>

        {/* Grille de features - Animations réduites */}
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }} // ← Animation au hover réduite
              className="relative bg-glass p-8 rounded-2xl backdrop-blur-sm border border-primary/20 hover:border-primary/40 transition-colors duration-300 overflow-hidden group"
            >
              {/* Contenu de la carte */}
              <div className="relative z-10">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center text-primary transition-all duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="font-title text-2xl font-bold text-light mt-2">
                    {feature.title}
                  </h3>
                </div>
                <p className="font-body text-light/70 leading-relaxed mt-4">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Section Carrousel - OPTIMISÉ */}
        <motion.div
          variants={itemVariants}
          className="mt-20"
        >
          <div className="text-center mb-8">
            <p className="font-body text-white text-sm mb-4">
              Nos collaborations !
            </p>
            <h3 className="font-title text-3xl md:text-4xl font-bold text-light mb-3 text-gradient">
              Ils Nous Font Confiance
            </h3>
          </div>
          
          {/* ✅ Carrousel optimisé avec will-change */}
          <div className="relative">
            <div className="border border-gray-500/40 rounded-xl overflow-hidden bg-dark/40 backdrop-blur-sm">
              
              {/* ✅ Animation plus fluide avec transform + will-change */}
              <motion.div
                animate={{ 
                  x: ["0%", "-50%"]  // ← Utilise des % au lieu de px
                }}
                transition={{
                  x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 25, // ← Ralenti de 18 à 25s pour plus de fluidité
                    ease: "linear",
                  },
                }}
                style={{ willChange: "transform" }} // ← Active l'accélération GPU
                className="flex gap-8 items-center py-2"
              >
                {/* Premier set de logos */}
                {[...Array(8)].map((_, index) => (
                  <div
                    key={`logo-1-${index}`}
                    className="flex-shrink-0 w-44 h-28 bg-glass backdrop-blur-md rounded-lg 
                               border border-gray-500/30 hover:border-primary/50 
                               transition-colors duration-300 flex items-center justify-center group"
                  >
                    <img
                      src={`/images/Client-${index + 1}.webp`}
                      alt={`Client ${index + 1}`}
                      className="max-w-full max-h-full object-contain p-3 
                                 filter grayscale group-hover:grayscale-0 
                                 transition-all duration-300"
                      width="176"
                      height="112"
                      loading="lazy"
                    />
                  </div>
                ))}

                {/* Deuxième set (loop seamless) */}
                {[...Array(8)].map((_, index) => (
                  <div
                    key={`logo-2-${index}`}
                    className="flex-shrink-0 w-44 h-28 bg-glass backdrop-blur-md rounded-lg 
                               border border-gray-500/30 hover:border-primary/50 
                               transition-colors duration-300 flex items-center justify-center group"
                  >
                    <img
                      src={`/images/Client-${index + 1}.webp`}
                      alt={`Client ${index + 1}`}
                      className="max-w-full max-h-full object-contain p-3 
                                 filter grayscale group-hover:grayscale-0 
                                 transition-all duration-300"
                      width="176"
                      height="112"
                      loading="lazy"
                    />
                  </div>
                ))}
              </motion.div>

            </div>
          </div>
        </motion.div>

      </motion.div>
      
    </section>
  )
}

export default About