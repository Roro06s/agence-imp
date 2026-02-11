import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const Realisations = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  // Gestion du curseur personnalisé
  const handleMouseMove = (e) => {
    setCursorPosition({
      x: e.clientX,
      y: e.clientY,
    })
  }

  const realisations = [
    {
      id: 1,
      title: 'E-commerce',
      image: '/images/projet1.webp',
      link: 'https://pizzagaresaintisidore.framer.website/',
      category: 'Développement Web',
      year: '2025',
      stats: [
        { label: 'Taux de conversion', value: '+156%' },
        { label: 'Temps de chargement', value: '-68%' },
      ],
      tags: ['React', 'Node.js', 'Stripe'],
    },
    {
      id: 2,
      title: 'Application SaaS',
      image: '/images/projet2.webp',
      category: 'Design & Dev',
      year: '2026',
      stats: [
        { label: 'Utilisateurs actifs', value: '55+' },
        { label: 'Satisfaction client', value: '98%' },
      ],
      tags: ['Next.js', 'PostgreSQL', 'AWS'],
    },
    {
      id: 3,
      title: 'Branding Startup',
      category: 'Identité Visuelle',
      year: '2023',
      stats: [
        { label: 'Notoriété', value: '+240%' },
        { label: 'Engagement social', value: '+189%' },
      ],
      tags: ['Branding', 'UI/UX', 'Motion Design'],
    },
    {
      id: 4,
      title: 'Automatisation IA',
      category: 'Intelligence Artificielle',
      year: '2023',
      stats: [
        { label: 'Automatisation', value: '85%' },
        { label: 'ROI', value: '+320%' },
      ],
      tags: ['Python', 'TensorFlow', 'API'],
    },
  ]

  // Animation de la carte
  const cardVariants = {
    hidden: { opacity: 0, y: 100 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
        ease: 'easeOut',
      },
    }),
  }

  return (
    <section id="realisations" ref={ref} className="relative py-24 bg-dark overflow-hidden">
      
      {/* Effet de fond */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent"></div>

      {/* Curseur personnalisé (affiché uniquement au survol d'une carte) */}
      {isHovering && (
        <div
          className="fixed w-24 h-24 rounded-full bg-primary/90 backdrop-blur-sm border-2 border-white/30 flex items-center justify-center text-dark font-bold text-sm pointer-events-none z-50 mix-blend-difference"
          style={{
            left: cursorPosition.x,
            top: cursorPosition.y,
            transform: 'translate(-50%, -50%)',
          }}
        >
          VIEW
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block font-body text-primary text-sm uppercase tracking-widest mb-4">
            Portfolio
          </span>
          <h2 className="font-title text-4xl md:text-5xl lg:text-6xl font-bold text-light mb-6">
            Nos{' '}
            <span className="text-gradient">Réalisations</span>
          </h2>
          <p className="font-body text-lg text-light/70 max-w-3xl mx-auto leading-relaxed">
            Découvrez nos projets les plus emblématiques et les résultats concrets obtenus pour nos clients
          </p>
        </motion.div>

        {/* Grille de réalisations avec layout décalé */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          
          {realisations.map((realisation, index) => (
            <motion.div
              key={realisation.id}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className={`${
                index % 2 === 1 ? 'lg:mt-32' : ''
              }`}
            >
              {/* Lien qui entoure la carte */}
              <a 
                href={realisation.link || '#'} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block"
              >
                {/* Carte image principale avec effet glassmorphism */}
                <motion.div
                  whileHover={{ scale: 1.02, y: -10 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  onMouseMove={handleMouseMove}
                  className="relative group cursor-none"
                >
                  {/* Carte glassmorphism */}
                  <div className="relative h-[600px] rounded-3xl overflow-hidden bg-glass2 backdrop-blur-lg group-hover:border-primary/50 transition-all duration-500">
                    
                    {/* Overlay gradient au survol */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      initial={false}
                    />

                    {/* Badge catégorie */}
                    <div className="absolute top-6 left-6 z-10">
                      <span className="px-4 py-2 bg-dark/80 backdrop-blur-sm rounded-full text-primary text-xs font-body font-semibold border border-primary/30">
                        {realisation.category}
                      </span>
                    </div>

                    {/* Badge année */}
                    <div className="absolute top-6 right-6 z-10">
                      <span className="px-4 py-2 bg-dark/80 backdrop-blur-sm rounded-full text-light/80 text-xs font-body font-semibold border border-light/20">
                        {realisation.year}
                      </span>
                    </div>

                    {/* Image ou placeholder */}
                    {realisation.image ? (
                      <div className="absolute inset-0">
                        <img 
                          src={realisation.image} 
                          alt={realisation.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        {/* Overlay sombre pour garder la lisibilité */}
                        <div className="absolute inset-0 bg-dark/40 group-hover:bg-dark/20 transition-colors duration-500"></div>
                      </div>
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center space-y-4 opacity-30 group-hover:opacity-50 transition-opacity duration-300">
                          <div className="w-20 h-20 mx-auto border-4 border-primary/30 rounded-2xl rotate-45"></div>
                          <p className="font-body text-sm text-light/60 -rotate-0">
                            Image du projet
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Effet de brillance au survol */}
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                      style={{
                        background: 'radial-gradient(circle at center, rgba(212, 175, 55, 0.15) 0%, transparent 70%)',
                      }}
                      animate={{
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />

                    {/* Titre au survol (bottom overlay) */}
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-dark/95 via-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"
                      initial={false}
                    >
                      <h3 className="font-title text-3xl font-bold text-light mb-2">
                        {realisation.title}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {realisation.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-primary/20 text-primary text-xs font-body rounded-full border border-primary/30"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </a>

              {/* Carte de stats en dessous */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: index * 0.2 + 0.3, duration: 0.5 }}
                className="mt-6"
              >
                <div className="bg-glass backdrop-blur-lg border border-primary/20 rounded-2xl p-6 hover:border-primary/40 transition-all duration-300">
                  <div className="grid grid-cols-2 gap-6">
                    {realisation.stats.map((stat, i) => (
                      <div key={i} className="text-center">
                        <motion.div
                          className="text-5xl font-bold text-primary mb-1"
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.5, opacity: 0 }}
                          transition={{ delay: index * 0.2 + 0.5 + i * 0.1, duration: 0.5 }}
                        >
                          {stat.value}
                        </motion.div>
                        <div className="text-xs font-body text-light/60">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                  
               {/* Barre de progression décorative */}
                  <motion.div
                    className="mt-4 h-1 bg-primary/20 rounded-full overflow-hidden"
                    initial={{ width: 0 }}
                    animate={isInView ? { width: '100%' } : { width: 0 }}
                    transition={{ delay: index * 0.2 + 0.7, duration: 1 }}
                  >
                    <motion.div
                      className="h-full"
                      initial={{ x: '-100%' }}
                      animate={isInView ? { x: 0 } : { x: '-100%' }}
                      transition={{ delay: index * 0.2 + 0.8, duration: 1.5, ease: 'easeOut' }}
                    />
                  </motion.div>
                </div>
              </motion.div>
            </motion.div> 
          ))}

        </div>
{/* CTA en bas */}
<motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
  transition={{ duration: 0.6, delay: 1 }}
  className="text-center mt-20"
>
  <p className="font-body text-light/70 mb-6 text-lg">
    Envie de voir votre projet prendre vie ?
  </p>
  <motion.a
    href="/#contact"
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="inline-block bg-gradient-gold text-dark font-body font-bold px-10 py-4 rounded-full text-lg shadow-gold hover:shadow-2xl transition-all duration-300"
  >
    Démarrer Votre Projet
  </motion.a>
</motion.div>

      </div>

      {/* Style pour masquer le curseur par défaut sur les cartes */}
      <style>{`
        .cursor-none {
          cursor: none !important;
        }
        .cursor-none * {
          cursor: none !important;
        }
      `}</style>
    </section>
  )
}

export default Realisations