import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const Testimonials = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  // ============================================
  // 📝 LIGNE 1 : Témoignages clients
  // Défile de GAUCHE → DROITE
  // ============================================
  // ⚠️ REMPLACE CES DONNÉES PAR TES VRAIS AVIS GOOGLE
  const testimonialsRow1 = [
    {
      name: 'Sophie Martin',                    // ← Nom du client
      role: 'CEO, TechStart',                   // ← Entreprise/poste
      avatar: '👩‍💼',                            // ← Emoji ou URL image
      rating: 5,                                // ← Note sur 5
      text: 'Une équipe exceptionnelle ! Ils ont transformé notre présence digitale et triplé notre trafic en 6 mois. Service impeccable.',
      date: 'Il y a 2 semaines',                // ← Date de l'avis
    },
    {
      name: 'Thomas Dubois',
      role: 'Fondateur, EcoShop',
      avatar: '👨‍💻',
      rating: 5,
      text: 'Professionnels, réactifs et créatifs. Notre nouveau site e-commerce dépasse toutes nos attentes ! ROI incroyable.',
      date: 'Il y a 1 mois',
    },
    {
      name: 'Marie Lefebvre',
      role: 'Directrice Marketing',
      avatar: '👩‍🎨',
      rating: 5,
      text: 'Le ROI sur nos campagnes Google Ads a explosé grâce à leur expertise. Je recommande à 100% sans hésiter !',
      date: 'Il y a 3 semaines',
    },
    {
      name: 'Pierre Rousseau',
      role: 'Gérant, Restaurant Le Gourmet',
      avatar: '👨‍🍳',
      rating: 5,
      text: 'Ils ont créé une identité visuelle magnifique et géré nos réseaux sociaux de main de maître. Merci infiniment.',
      date: 'Il y a 1 semaine',
    },
    {
      name: 'Julie Moreau',
      role: 'CEO, BeautyLab',
      avatar: '👩‍⚕️',
      rating: 5,
      text: 'Formation complète de notre équipe et accompagnement premium. Un partenariat sur le long terme ! Parfait.',
      date: 'Il y a 2 mois',
    },
    {
      name: 'Alexandre Petit',
      role: 'Entrepreneur',
      avatar: '👨‍💼',
      rating: 5,
      text: 'Ils ont automatisé nos processus avec l\'IA. Gain de temps énorme et résultats au-delà de nos espérances !',
      date: 'Il y a 4 jours',
    },
  ]

  // ============================================
  // 📝 LIGNE 2 : Avis Google
  // Défile de DROITE → GAUCHE
  // ============================================
  // ⚠️ REMPLACE CES DONNÉES PAR TES VRAIS AVIS GOOGLE
  const testimonialsRow2 = [
    {
      name: 'Camille Bernard',
      role: 'Propriétaire, Boutique Mode',
      avatar: '👩‍🦰',
      rating: 5,
      text: 'Un accompagnement personnalisé exceptionnel. Ils comprennent vraiment nos besoins et livrent à temps.',
      date: 'Il y a 5 jours',
    },
    {
      name: 'Lucas Girard',
      role: 'Co-fondateur, StartupIA',
      avatar: '👨‍🚀',
      rating: 5,
      text: 'Leur expertise en IA nous a permis de lancer notre MVP en un temps record. Équipe au top !',
      date: 'Il y a 3 semaines',
    },
    {
      name: 'Émilie Fontaine',
      role: 'Responsable Communication',
      avatar: '👩‍💻',
      rating: 5,
      text: 'Créativité débordante et respect des délais. Nos supports print et digital sont sublimes !',
      date: 'Il y a 1 mois',
    },
    {
      name: 'Nicolas Blanc',
      role: 'Directeur, Agence Immo',
      avatar: '👨‍💼',
      rating: 5,
      text: 'SEO au top, on est passé en première page Google en 4 mois. Résultats concrets et mesurables.',
      date: 'Il y a 2 semaines',
    },
    {
      name: 'Isabelle Roux',
      role: 'Consultante RH',
      avatar: '👩‍🏫',
      rating: 5,
      text: 'Formation très complète de nos équipes sur les outils digitaux. Pédagogues et patients. Top !',
      date: 'Il y a 6 jours',
    },
    {
      name: 'Maxime Vincent',
      role: 'CEO, FitnessPro',
      avatar: '👨‍🏋️',
      rating: 5,
      text: 'Application mobile parfaite ! Design intuitif et technique irréprochable. Nos clients adorent.',
      date: 'Il y a 1 semaine',
    },
  ]

  // Dupliquer pour effet de défilement infini
  const infiniteRow1 = [...testimonialsRow1, ...testimonialsRow1, ...testimonialsRow1]
  const infiniteRow2 = [...testimonialsRow2, ...testimonialsRow2, ...testimonialsRow2]

  return (
    <section ref={ref} className="relative py-24 bg-dark overflow-hidden">
      
      {/* Effet de fond */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent"></div>
      
      {/* Gradient fade gauche */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-dark via-dark/80 to-transparent z-10 pointer-events-none"></div>
      
      {/* Gradient fade droite */}
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-dark via-dark/80 to-transparent z-10 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        
        {/* En-tête */}

      </div>

      {/* ============================================ */}
      {/* LIGNE 1 : Défile GAUCHE → DROITE */}
      {/* ============================================ */}
      <div className="relative mb-8 overflow-hidden">
        <motion.div
          animate={{
            x: ['0%', '-33.333%'],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 40,
              ease: "linear",
            },
          }}
          className="flex gap-6"
        >
          {infiniteRow1.map((testimonial, index) => (
            <div
              key={`row1-${index}`}
              className="flex-shrink-0 w-[400px] bg-glass backdrop-blur-lg border border-primary/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300"
            >
              {/* Header avec avatar et infos */}
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-2xl flex-shrink-0">
                  {testimonial.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-body font-semibold text-light truncate">{testimonial.name}</h4>
                  <p className="font-body text-xs text-light/50 truncate">{testimonial.role}</p>
                </div>
                {/* Logo Google */}
                <div className="flex-shrink-0">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                </div>
              </div>

              {/* Étoiles */}
              <div className="flex items-center space-x-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Texte de l'avis */}
              <p className="font-body text-sm text-light/70 leading-relaxed mb-3">
                "{testimonial.text}"
              </p>

              {/* Date */}
              <p className="font-body text-xs text-light/40">{testimonial.date}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ============================================ */}
      {/* LIGNE 2 : Défile DROITE → GAUCHE */}
      {/* ============================================ */}
      <div className="relative overflow-hidden">
        <motion.div
          animate={{
            x: ['-33.333%', '0%'],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 40,
              ease: "linear",
            },
          }}
          className="flex gap-6"
        >
          {infiniteRow2.map((testimonial, index) => (
            <div
              key={`row2-${index}`}
              className="flex-shrink-0 w-[400px] bg-glass backdrop-blur-lg border border-primary/10 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300"
            >
              {/* Header avec avatar et infos */}
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-2xl flex-shrink-0">
                  {testimonial.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-body font-semibold text-light truncate">{testimonial.name}</h4>
                  <p className="font-body text-xs text-light/50 truncate">{testimonial.role}</p>
                </div>
                {/* Logo Google */}
                <div className="flex-shrink-0">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                </div>
              </div>

              {/* Étoiles */}
              <div className="flex items-center space-x-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Texte de l'avis */}
              <p className="font-body text-sm text-light/70 leading-relaxed mb-3">
                "{testimonial.text}"
              </p>

              {/* Date */}
              <p className="font-body text-xs text-light/40">{testimonial.date}</p>
            </div>
          ))}
        </motion.div>
      </div>

    </section>
  )
}

export default Testimonials