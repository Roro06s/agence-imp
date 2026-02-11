import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Services = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const navigate = useNavigate()

  const services = [
      {
      icon: '🤖',
      title: 'Intelligence Artificielle',
      description: 'Intégration de l\'IA dans vos stratégies digitales pour automatiser les tâches répétitives et optimiser vos performances.',
      features: ['Automatisation', 'Chatbots IA', 'Analyse prédictive'],
      color: 'from-primary/20 to-transparent',
      link: '/services/intelligence-artificielle',
    },
    {
      icon: '📊',
      title: 'Audit & Stratégie Digitale',
      description: 'Analyse approfondie de votre présence en ligne et élaboration d\'une stratégie claire et efficace pour atteindre vos objectifs.',
      features: ['Audit complet', 'Plan d\'action personnalisé', 'KPIs & Objectifs'],
      color: 'from-primary/20 to-transparent',
      link: '/services/audit-strategie',
    },
    {
      icon: '🎨',
      title: 'Création & Design',
      description: 'Conception d\'identités visuelles modernes et élégantes : logos, chartes graphiques, visuels et supports de communication.',
      features: ['Logo & Branding', 'Charte graphique', 'Design UI/UX'],
      color: 'from-secondary/20 to-transparent',
      link: '/services/creation-design',
    },
    {
      icon: '💻',
      title: 'Développement d\'Applications',
      description: 'Création d\'outils sur-mesure et d\'applications web pour faciliter le travail d\'équipe et optimiser la gestion de vos projets.',
      features: ['Applications web', 'Outils collaboratifs', 'Solutions métier'],
      color: 'from-primary-light/20 to-transparent',
      link: '/services/developpement',
    },
  
    {
      icon: '🚀',
      title: 'SEO & SEA',
      description: 'Amélioration de votre positionnement sur Google grâce au référencement naturel (SEO) et aux campagnes publicitaires (SEA).',
      features: ['Référencement naturel', 'Google Ads', 'Analytics & Reporting'],
      color: 'from-secondary/20 to-transparent',
      link: '/services/seo-sea',
    },
    {
      icon: '📱',
      title: 'Marketing Digital',
      description: 'Gestion complète de votre communication sur les réseaux sociaux, campagnes publicitaires et actions d\'influence.',
      features: ['Social Media', 'Publicité digitale', 'Stratégie d\'influence'],
      color: 'from-primary-light/20 to-transparent',
      link: '/services/marketing-digital',
    },
    {
      icon: '🎓',
      title: 'Formations Professionnelles',
      description: 'Formation de vos équipes aux outils numériques et aux stratégies de communication digitale modernes.',
      features: ['Formations sur-mesure', 'Coaching', 'Accompagnement'],
      color: 'from-primary/20 to-transparent',
      link: '/services/formations',
    },
    {
      icon: '⭐',
      title: 'Accompagnement Premium',
      description: 'Suivi personnalisé avec un interlocuteur unique dédié à votre projet, disponible pour vous guider à chaque étape.',
      features: ['Interlocuteur dédié', 'Disponibilité 24/7', 'Suivi personnalisé'],
      color: 'from-secondary/20 to-transparent',
      link: '/services/accompagnement-premium',
    },
  ]

  const handleServiceClick = (link) => {
    navigate(link)
  }

  return (
    <section id="services" ref={ref} className="relative py-24 bg-gradient-luxury overflow-hidden">
      
      {/* Grille de fond animée */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(212, 175, 55, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(212, 175, 55, 0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* En-tête de section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block font-body text-white text-sm uppercase tracking-widest mb-4">
            Nos Services
          </span>
          <h2 className="font-title text-4xl md:text-5xl lg:text-6xl font-bold text-light mb-6 text-gradient">
            Des Solutions{' '}
            360° Complètes
          </h2>
          <p className="font-body text-lg text-light/70 max-w-3xl mx-auto leading-relaxed">
            De la stratégie à la réalisation, nous couvrons tous vos besoins digitaux 
            avec expertise et créativité.
          </p>
        </motion.div>

        {/* Grille de services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              whileHover={{ y: -10 }}
              onClick={() => handleServiceClick(service.link)}
              className="group relative cursor-pointer"
            >
              {/* Carte du service */}
              <div className="relative h-full bg-glass backdrop-blur-sm rounded-2xl p-6 border border-primary/20 hover:border-primary/50 transition-all duration-300 overflow-hidden">
                
                {/* Effet de gradient au hover */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  initial={false}
                  animate={hoveredIndex === index ? { scale: 1.1 } : { scale: 1 }}
                />

                <div className="relative z-10">
                  {/* Icône */}
                  <motion.div
                    className="text-6xl mb-4"
                    animate={hoveredIndex === index ? { rotate: 360, scale: 1.2 } : { rotate: 0, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    {service.icon}
                  </motion.div>

                  {/* Titre */}
                  <h3 className="font-title text-xl font-bold text-light mb-3 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="font-body text-sm text-light/70 mb-4 leading-relaxed text-left">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-4">
                    {service.features.map((feature, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={hoveredIndex === index ? { opacity: 1, x: 0 } : { opacity: 0.7, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center text-xs font-body text-light/60"
                      >
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                        {feature}
                      </motion.li>
                    ))}
                  </ul>

                  {/* Bouton "En savoir plus" au hover */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={hoveredIndex === index ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    className="flex items-center space-x-2 text-primary text-sm font-semibold"
                  >
                    <span>En savoir plus</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA en bas */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="font-body text-light/70 mb-6 text-lg">
            Vous avez un projet en tête ?
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-gradient-gold text-dark font-body font-bold px-10 py-4 rounded-full text-lg shadow-gold hover:shadow-2xl transition-all duration-300"
          >
            Discutons de Votre Projet
          </motion.a>
        </motion.div>

      </div>
    </section>
  )
}

export default Services