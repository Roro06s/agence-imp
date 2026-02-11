import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import PaperPlane from '../components/PaperPlane' 

const CreationDesign = () => {
  const navigate = useNavigate()
  
  // États pour les animations interactives
  const [selectedService, setSelectedService] = useState(null)
  const [openFaq, setOpenFaq] = useState(null)
  
  // État du formulaire
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    entreprise: '',
    telephone: '',
    service: '',
    budget: '',
    delai: '',
    message: '',
    rgpd: false
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState({ type: '', text: '' })
  
  useEffect(() => { window.scrollTo(0, 0) }, [])

  // ✅ PATTERN D'ANIMATION UNIVERSEL - FLUIDE ET PERFORMANT
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 }
  }

  const stats = [
    { number: '50+', label: 'Identités Visuelles Créées' },
    { number: '98%', label: 'Taux de Satisfaction Client' },
    { number: '3 ans', label: 'D\'Expertise Design' },
    { number: '24h', label: 'Délai de Première Proposition' },
  ]

  const services = [
    {
      id: 'identite-visuelle',
      icon: '🎨',
      title: 'Identité Visuelle Complète',
      description: 'Création de votre identité de marque de A à Z : logo, charte graphique, palette de couleurs, typographies et déclinaisons.',
      price: 'À partir de x€',
      deliverables: ['Logo (versions multiples)', 'Charte graphique complète', 'Guide d\'utilisation', 'Fichiers sources (AI, PSD)'],
      duration: '3-4 semaines',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'logo',
      icon: '✨',
      title: 'Création de Logo',
      description: 'Design de logo unique et mémorable qui reflète parfaitement l\'essence de votre marque et se décline sur tous supports.',
      price: 'À partir de x€',
      deliverables: ['3 propositions initiales', '2 révisions incluses', 'Déclinaisons (couleur, N&B)', 'Fichiers HD multiformats'],
      duration: '1-2 semaines',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'redesign',
      icon: '🔄',
      title: 'Refonte / Modernisation',
      description: 'Modernisation de votre identité visuelle existante pour la rendre plus actuelle tout en conservant votre ADN de marque.',
      price: 'À partir de x€',
      deliverables: ['Audit de l\'existant', 'Nouvelles propositions', 'Guide de transition', 'Kit de communication'],
      duration: '2-3 semaines',
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 'packaging',
      icon: '📦',
      title: 'Design Packaging',
      description: 'Conception d\'emballages qui attirent l\'œil en rayon et renforcent votre image de marque auprès des consommateurs.',
      price: 'À partir de x€',
      deliverables: ['Maquettes 3D réalistes', 'Fichiers prêts pour impression', 'Déclinaisons gamme', 'Fichiers techniques'],
      duration: '2-3 semaines',
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 'print',
      icon: '📄',
      title: 'Supports Print',
      description: 'Création de tous vos supports imprimés : cartes de visite, flyers, brochures, affiches, catalogues avec design cohérent.',
      price: 'À partir de x€',
      deliverables: ['Design sur-mesure', 'Fichiers print-ready', 'BAT (Bon à tirer)', 'Suivi d\'impression'],
      duration: '1 semaine',
      color: 'from-yellow-500 to-amber-500'
    },
    {
      id: 'social-media',
      icon: '📱',
      title: 'Templates Réseaux Sociaux',
      description: 'Pack de templates personnalisés pour vos publications Instagram, Facebook, LinkedIn avec votre identité visuelle.',
      price: 'À partir de x€',
      deliverables: ['20+ templates Canva/Figma', 'Stories & Posts', 'Formats optimisés', 'Guide d\'utilisation'],
      duration: '1 semaine',
      color: 'from-pink-500 to-rose-500'
    },
  ]

  const processSteps = [
    { 
      number: '01', 
      title: 'Discovery & Brief', 
      description: 'Session stratégique approfondie pour comprendre votre vision, vos valeurs, votre positionnement et vos objectifs. Nous analysons votre marché et vos concurrents pour créer une identité unique.',
      duration: '2-3 jours',
      icon: '🎯',
      activities: ['Workshop de découverte', 'Analyse concurrentielle', 'Moodboard & inspirations', 'Brief créatif validé']
    },
    { 
      number: '02', 
      title: 'Recherche & Concepts', 
      description: 'Exploration créative intense avec recherches graphiques, esquisses et développement de plusieurs pistes créatives alignées avec votre brief.',
      duration: '1 semaine',
      icon: '💡',
      activities: ['Brainstorming créatif', 'Recherches typographiques', 'Esquisses & croquis', '3 directions créatives']
    },
    { 
      number: '03', 
      title: 'Présentation & Feedback', 
      description: 'Présentation détaillée de nos propositions avec le storytelling derrière chaque concept. Échange constructif pour affiner la direction choisie.',
      duration: '2-3 jours',
      icon: '🎨',
      activities: ['Présentation concepts', 'Explications rationnelles', 'Session Q&A', 'Choix d\'une direction']
    },
    { 
      number: '04', 
      title: 'Révisions & Perfectionnement', 
      description: 'Affinage de la direction sélectionnée avec 2 rounds de révisions inclus pour aboutir à un résultat parfait qui vous correspond.',
      duration: '1 semaine',
      icon: '⚡',
      activities: ['Ajustements détaillés', 'Tests de lisibilité', 'Déclinaisons', 'Validations étapes']
    },
    { 
      number: '05', 
      title: 'Finalisation & Livrables', 
      description: 'Préparation de tous les fichiers finaux dans tous les formats nécessaires, création de la charte graphique complète et guide d\'utilisation.',
      duration: '3-5 jours',
      icon: '📦',
      activities: ['Exports tous formats', 'Charte graphique PDF', 'Guide d\'utilisation', 'Kit de lancement']
    },
    { 
      number: '06', 
      title: 'Support & Déploiement', 
      description: 'Accompagnement dans le déploiement de votre nouvelle identité avec support pour répondre à toutes vos questions et ajustements mineurs.',
      duration: '1 mois',
      icon: '🚀',
      activities: ['Formation équipe', 'Support prioritaire', 'Ajustements mineurs', 'Conseils déploiement']
    },
  ]

  const portfolio = [
    {
      id: 1,
      title: '??????',
      category: 'Identité Visuelle Complète',
      image: '/images/portfolio-1.webp',
      description: 'Création d\'une identité moderne et tech pour une startup B2B SaaS en pleine croissance.',
      tags: ['Logo', 'Charte', 'UI/UX'],
      results: '+150% reconnaissance marque'
    },
    {
      id: 2,
      title: 'xxxxx',
      category: 'Branding & Packaging',
      image: '/images/portfolio-2.webp',
      description: 'Design d\'identité chaleureuse et packaging éco-responsable pour une chaîne de cafés bio.',
      tags: ['Branding', 'Packaging', 'Print'],
      results: '+40% ventes packaging'
    },
    {
      id: 3,
      title: 'xxxxxxx',
      category: 'Refonte Identité',
      image: '/images/portfolio-3.webp',
      description: 'Modernisation de l\'identité visuelle pour une agence immobilière de prestige.',
      tags: ['Rebranding', 'Print', 'Digital'],
      results: '+200% requêtes qualifiées'
    },
    {
      id: 4,
      title: '???????',
      category: 'Logo & UI Design',
      image: '/images/portfolio-4.webp',
      description: 'Création de logo dynamique et templates sociaux pour une app de coaching sportif.',
      tags: ['Logo', 'Social Media', 'App Design'],
      results: '4.9★ store ratings'
    },
  ]

  const faqs = [
    {
      question: 'Combien de temps prend la création d\'une identité visuelle ?',
      answer: 'Une identité visuelle complète prend généralement 3-4 semaines du brief initial à la livraison finale. Un logo seul peut être livré en 1-2 semaines. Ces délais incluent les phases de recherche, création, révisions et finalisation. Nous pouvons accélérer le processus en mode "express" avec supplément si nécessaire.'
    },
    {
      question: 'Combien de propositions vais-je recevoir ?',
      answer: 'Pour une identité visuelle complète, nous présentons 3 directions créatives distinctes. Pour un logo seul, vous recevez également 3 propositions initiales. Ensuite, nous affinons la direction choisie avec 2 rounds de révisions inclus pour atteindre le résultat parfait.'
    },
    {
      question: 'Quels fichiers vais-je recevoir ?',
      answer: 'Vous recevez tous les fichiers sources (AI, PSD, Figma) + exports dans tous les formats courants (PNG, JPG, SVG, PDF) en haute résolution. Pour le web, print, réseaux sociaux. Vous avez les droits complets d\'utilisation commerciale. Nous fournissons aussi une charte graphique PDF complète avec guide d\'utilisation.'
    },
    {
      question: 'Puis-je demander des révisions ?',
      answer: 'Oui ! 2 rounds de révisions sont inclus dans nos tarifs pour affiner le design choisi. Les révisions supplémentaires sont facturées 150€/round. Nous sommes flexibles et à l\'écoute pour que le résultat final vous corresponde parfaitement.'
    },
    {
      question: 'Faites-vous aussi l\'impression des supports print ?',
      answer: 'Oui, nous gérons l\'impression de A à Z si vous le souhaitez. Nous travaillons avec les meilleurs imprimeurs (papeterie, packaging, textile...) et négocions les prix pour vous. Vous pouvez aussi récupérer les fichiers print-ready pour imprimer de votre côté.'
    },
    {
      question: 'Et si je ne suis pas satisfait du résultat ?',
      answer: 'Notre taux de satisfaction est de 98% car nous travaillons en collaboration étroite avec vous à chaque étape. Si malgré tout vous n\'êtes pas satisfait après les révisions incluses, nous vous remboursons 50% de l\'acompte initial (hors frais déjà engagés). Votre satisfaction est notre priorité.'
    },
  ]

  const testimonials = [
    {
      id: 1,
      name: 'Sophie Martin',
      role: 'CEO, GreenTech Solutions',
      avatar: '/images/avatar-sophie.jpg',
      rating: 5,
      text: 'L\'équipe IMP a su capturer parfaitement l\'essence de notre marque. Notre nouvelle identité visuelle a transformé notre image et boosté notre crédibilité. Un travail exceptionnel !',
      project: 'Identité Visuelle Complète'
    },
    {
      id: 2,
      name: 'Thomas Durand',
      role: 'Fondateur, La Pâtisserie Moderne',
      avatar: '/images/avatar-thomas.jpg',
      rating: 5,
      text: 'Le design de packaging créé par IMP a doublé nos ventes en 3 mois ! Les clients adorent et redemandent nos produits rien que pour l\'emballage. ROI incroyable.',
      project: 'Packaging & Branding'
    },
    {
      id: 3,
      name: 'Marie Leclerc',
      role: 'Directrice Marketing, UrbanStyle',
      avatar: '/images/avatar-marie.jpg',
      rating: 5,
      text: 'Refonte complète de notre identité en moins d\'un mois. Réactivité impressionnante, créativité au top, et un résultat qui dépasse nos attentes. Je recommande à 200% !',
      project: 'Rebranding Complet'
    },
  ]

 const designTools = [
  { 
    name: 'Adobe Illustrator', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg',
    use: 'Création vectorielle' 
  },
  { 
    name: 'Adobe Photoshop', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg',
    use: 'Retouche & montage' 
  },
  { 
    name: 'Figma', 
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
    use: 'Design UI/UX' 
  },
  { 
    name: 'Adobe InDesign', 
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/48/Adobe_InDesign_CC_icon.svg',
    use: 'Mise en page' 
  },
  { 
   name: 'Procreate', 
    icon: '✏️',
    use: 'Illustrations custom' 
  },
  { 
    name: 'Cinema 4D', 
    icon: '🎬',
    use: 'Rendus 3D' 
  },
]

  // Fonction pour gérer les changements dans les inputs
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  // Fonction pour soumettre le formulaire
  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage({ type: '', text: '' })

    try {
      // Envoi vers l'API PHP
      const response = await fetch('https://agenceimperial.fr/backend/api/contact.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({...formData, service: 'création & design'})
      })

      const result = await response.json()

      if (result.success) {
        setSubmitMessage({
          type: 'success',
          text: '✅ Parfait ! Votre demande a été envoyée. Nous vous recontacterons sous 24h pour discuter de votre projet design !'
        })

        // Réinitialiser le formulaire
        setFormData({
          nom: '',
          prenom: '',
          email: '',
          entreprise: '',
          telephone: '',
          service: '',
          budget: '',
          delai: '',
          message: '',
          rgpd: false
        })

        // Scroll vers le message de succès
        setTimeout(() => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
        }, 100)

      } else {
        setSubmitMessage({
          type: 'error',
          text: `❌ Erreur : ${result.message || 'Une erreur est survenue. Veuillez réessayer.'}`
        })
      }

    } catch (error) {
      console.error('Erreur:', error)
      setSubmitMessage({
        type: 'error',
        text: '❌ Erreur de connexion. Vérifiez que votre serveur local est bien démarré.'
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-dark text-light min-h-screen overflow-hidden">
      <PaperPlane />  
      {/* Bouton retour */}
      <motion.button 
        onClick={() => navigate('/')} 
        className="fixed top-32 left-8 z-50 flex items-center space-x-2 text-light/70 hover:text-primary transition-colors"
        whileHover={{ x: -5 }}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        <span>Retour</span>
      </motion.button>

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-32 pb-20" id="hero">
        <img 
          src="/images/design-hero.webp" 
          alt="Studio de design créatif" 
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-20"
        />
        
        <motion.div 
          className="absolute inset-0 z-0"
          animate={{
            background: [
              'linear-gradient(135deg, rgba(168, 85, 247, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%)',
              'linear-gradient(135deg, rgba(236, 72, 153, 0.2) 0%, rgba(168, 85, 247, 0.2) 100%)',
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, repeatType: 'reverse' }}
        />
        
        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center mt-10">
          <motion.div {...fadeInUp}>
            <h1 className="font-title text-5xl md:text-7xl font-bold mb-6">
              Création & <span className="text-gradient bg-gradient-to-r from-purple-400 via-pink-400 to-rose-400 bg-clip-text">Design</span>
            </h1>
            
            <p className="font-body text-xl md:text-2xl text-light/80 mb-8 max-w-3xl mx-auto leading-relaxed">
              Conception d'identités visuelles modernes qui captivent, inspirent et marquent durablement les esprits.
            </p>
            
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {['Logo Design', 'Identité Visuelle', 'Packaging', 'Print', 'Social Media'].map((item, i) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="px-4 py-2 bg-glass border border-primary/30 rounded-full text-sm font-semibold"
                >
                  {item}
                </motion.span>
              ))}
            </div>
            
            <div className="flex flex-wrap justify-center gap-4">
              <motion.a
                href="#services"
                whileHover={{ y: -5 }}
                className="bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold px-8 py-4 rounded-full text-lg"
              >
                Découvrir nos Services
              </motion.a>
              <motion.a
                href="#portfolio"
                whileHover={{ y: -5 }}
                className="bg-transparent border-2 border-purple-400 text-purple-400 font-bold px-8 py-4 rounded-full text-lg hover:bg-purple-400/10"
              >
                Voir le Portfolio
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-b from-dark to-dark/95">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <motion.div 
                  className="font-title text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2"
                  whileHover={{ y: -5 }}
                >
                  {stat.number}
                </motion.div>
                <div className="font-body text-sm text-light/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Notre Approche Design */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
                Notre <span className="text-gradient">Philosophie Design</span>
              </h2>
              <p className="font-body text-lg text-light/80 mb-6 leading-relaxed">
                Chez IMPERIAL, nous croyons qu'une identité visuelle forte est bien plus qu'un simple logo. 
                C'est l'âme visuelle de votre marque, ce qui la rend unique et mémorable dans l'esprit 
                de vos clients.
              </p>
              <p className="font-body text-light/70 mb-8 leading-relaxed">
                Notre approche combine stratégie de marque, recherche créative approfondie et excellence 
                d'exécution. Nous ne créons pas seulement du "beau design" – nous créons des systèmes 
                visuels cohérents qui racontent votre histoire et renforcent votre positionnement sur le marché.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">🎯</div>
                  <div>
                    <h3 className="font-title text-xl font-bold mb-2">Stratégie avant Créativité</h3>
                    <p className="text-light/70 text-sm leading-relaxed">
                      Chaque choix design est justifié par votre stratégie de marque et vos objectifs business.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-3xl">✨</div>
                  <div>
                    <h3 className="font-title text-xl font-bold mb-2">Excellence & Originalité</h3>
                    <p className="text-light/70 text-sm leading-relaxed">
                      Nous créons des identités visuelles uniques, jamais des copies de tendances éphémères.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-3xl">🚀</div>
                  <div>
                    <h3 className="font-title text-xl font-bold mb-2">Déploiement Long Terme</h3>
                    <p className="text-light/70 text-sm leading-relaxed">
                      Nous pensons scalabilité et déclinaison sur tous vos futurs supports.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeInUp} className="relative">
              <div className="relative rounded-2xl overflow-hidden border-2 border-primary/20">
                <img 
                  src="/images/audit-why2.webp" 
                  alt="Designer travaillant sur une identité visuelle" 
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-pink-500/10 rounded-full blur-3xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Nos Services */}
      <section id="services" className="py-24 bg-gradient-to-b from-dark/95 to-dark">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
              Nos <span className="text-gradient">Services Design</span>
            </h2>
            <p className="font-body text-lg text-light/70 max-w-3xl mx-auto">
              Du logo à l'identité visuelle complète, nous créons tous les supports 
              dont votre marque a besoin pour briller.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedService(selectedService === service.id ? null : service.id)}
                className="relative group cursor-pointer"
              >
                <div className={`bg-gradient-to-br ${service.color} p-[2px] rounded-2xl h-full`}>
                  <div className="bg-dark rounded-2xl p-8 h-full">
                    <div className="text-5xl mb-4">{service.icon}</div>
                    <h3 className="font-title text-xl font-bold mb-3">{service.title}</h3>
                    <p className="font-body text-sm text-light/70 mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-primary">⏱</span>
                        <span className="text-light/60">{service.duration}</span>
                      </div>
                    </div>

                    <AnimatePresence>
                      {selectedService === service.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="border-t border-light/10 pt-4 mt-4"
                        >
                          <p className="text-xs text-light/50 mb-3 font-semibold">✓ Livrables inclus :</p>
                          <ul className="space-y-2">
                            {service.deliverables.map((item, idx) => (
                              <li key={idx} className="text-xs text-light/60 flex items-start gap-2">
                                <span className="text-primary mt-0.5">→</span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="text-xs text-purple-400 mt-4 text-center group-hover:text-pink-400 transition-colors">
                      {selectedService === service.id ? '↑ Cacher les détails' : '↓ Voir les détails'}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
              Portfolio <span className="text-gradient">Créatif</span>
            </h2>
            <p className="font-body text-lg text-light/70 max-w-3xl mx-auto">
              Découvrez quelques-unes de nos créations qui ont transformé 
              l'image de marque de nos clients.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {portfolio.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="group relative"
              >
                <div className="relative rounded-2xl overflow-hidden border-2 border-primary/20 group-hover:border-primary/50 transition-all">
                  <div className="aspect-video bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                    <span className="text-light/30 text-sm">Image: {project.image}</span>
                  </div>
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="flex flex-wrap gap-2 mb-3">
                        {project.tags.map((tag, idx) => (
                          <span key={idx} className="text-xs px-3 py-1 bg-primary/20 text-primary rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-title text-xl font-bold">{project.title}</h3>
                    <span className="text-xs text-primary font-semibold bg-primary/10 px-3 py-1 rounded-full whitespace-nowrap">
                      {project.results}
                    </span>
                  </div>
                  <p className="text-xs text-primary/70 mb-2">{project.category}</p>
                  <p className="font-body text-sm text-light/70 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Séparateur visuel */}
      <section className="relative h-80 overflow-hidden">
        <img 
          src="/images/accompagnement-workspace.webp" 
          alt="Espace de travail créatif" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-pink-500/30"></div>
        <div className="relative z-10 h-full flex items-center justify-center">
          <motion.div {...fadeInUp} className="text-center px-4">
            <h3 className="font-title text-3xl md:text-4xl font-bold mb-4">
              Du Concept à la Réalité
            </h3>
            <p className="font-body text-lg text-light/90 max-w-2xl mx-auto">
              Notre processus créatif structuré garantit des résultats exceptionnels 
              qui dépassent vos attentes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Notre Processus */}
      <section className="py-24 bg-gradient-to-b from-dark to-dark/95">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
              Notre <span className="text-gradient">Processus Créatif</span>
            </h2>
            <p className="font-body text-lg text-light/70 max-w-3xl mx-auto">
              6 étapes structurées pour créer une identité visuelle qui marque les esprits.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="relative group"
              >
                <div className="bg-glass border border-primary/20 rounded-2xl p-8 h-full hover:border-primary/40 transition-all">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-5xl">{step.icon}</div>
                    <div className="text-3xl font-bold text-primary/30">{step.number}</div>
                  </div>
                  <h3 className="font-title text-xl font-bold mb-3">{step.title}</h3>
                  <p className="font-body text-sm text-light/70 leading-relaxed mb-4">
                    {step.description}
                  </p>
                  
                  <div className="border-t border-light/10 pt-4 mt-4">
                    <p className="text-xs text-light/50 mb-3">Activités clés :</p>
                    <div className="space-y-2">
                      {step.activities.map((activity, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                          <span className="text-xs text-light/60">{activity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <span className="inline-block text-xs text-primary font-semibold bg-primary/10 px-4 py-2 rounded-full mt-4">
                    ⏱ {step.duration}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Nos Outils Design */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-12" {...fadeInUp}>
            <h2 className="font-title text-3xl md:text-4xl font-bold mb-4">
              Nos <span className="text-gradient">Outils Design</span>
            </h2>
            <p className="font-body text-light/70">
              Nous maîtrisons les meilleurs logiciels de l'industrie créative.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {designTools.map((tool, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="bg-glass border border-primary/20 rounded-xl p-6 text-center hover:border-primary/40 transition-all"
              >
                {tool.logo ? (
                  <img 
                    src={tool.logo} 
                    alt={tool.name}
                    className="w-16 h-16 mx-auto mb-3 object-contain"
                  />
                ) : (
                  <div className="text-4xl mb-3">{tool.icon}</div>
                )}
                <h4 className="font-title text-sm font-bold mb-1">{tool.name}</h4>
                <p className="text-xs text-light/60">{tool.use}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Témoignages clients */}
      <section className="py-24 bg-gradient-to-b from-dark/95 to-dark">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
              Ils Nous Ont Fait <span className="text-gradient">Confiance</span>
            </h2>
            <p className="font-body text-lg text-light/70">
              Les retours de nos clients sur nos créations design.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-glass border border-primary/20 rounded-2xl p-6"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-2xl font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold">{testimonial.name}</h4>
                    <p className="text-sm text-light/60">{testimonial.role}</p>
                  </div>
                </div>
                <div className="text-primary mb-3">
                  {'★'.repeat(testimonial.rating)}
                </div>
                <p className="font-body text-sm text-light/70 italic mb-3 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <span className="text-xs text-primary font-semibold bg-primary/10 px-3 py-1 rounded-full">
                  {testimonial.project}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
              Questions <span className="text-gradient">Fréquentes</span>
            </h2>
            <p className="font-body text-lg text-light/70">
              Tout ce que vous devez savoir sur nos services de design.
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                className="bg-glass border border-primary/20 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-primary/5 transition-colors"
                >
                  <span className="font-title text-lg font-bold pr-4">{faq.question}</span>
                  <motion.span
                    animate={{ rotate: openFaq === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-2xl text-purple-400"
                  >
                    ▼
                  </motion.span>
                </button>
                
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 font-body text-light/70 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulaire de contact */}
      <section id="contact" className="py-24 bg-gradient-to-br from-purple-500/10 via-dark to-pink-500/10">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div className="text-center mb-12" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
              Discutons de Votre <span className="text-gradient">Projet Design</span>
            </h2>
            <p className="font-body text-lg text-light/70 max-w-2xl mx-auto">
              Parlez-nous de votre vision, et nous la transformerons en identité visuelle 
              percutante qui fera rayonner votre marque.
            </p>
          </motion.div>

          <motion.div {...fadeInUp} className="bg-glass border border-purple-500/30 rounded-3xl p-8 md:p-12">
            {submitMessage.text && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mb-6 p-4 rounded-xl border-2 ${
                  submitMessage.type === 'success'
                    ? 'bg-green-500/10 border-green-500/30 text-green-400'
                    : 'bg-red-500/10 border-red-500/30 text-red-400'
                }`}
              >
                <p className="text-center font-semibold">{submitMessage.text}</p>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-3 text-light">Nom *</label>
                  <input
                    type="text"
                    name="nom"
                    value={formData.nom}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-purple-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-3 text-light">Prénom *</label>
                  <input
                    type="text"
                    name="prenom"
                    value={formData.prenom}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-purple-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-3 text-light">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-purple-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-3 text-light">Entreprise *</label>
                  <input
                    type="text"
                    name="entreprise"
                    value={formData.entreprise}
                    onChange={handleInputChange}
                    required
                    className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-purple-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-3 text-light">Téléphone</label>
                  <input
                    type="tel"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-purple-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-3 text-light">Service souhaité</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-purple-400 focus:outline-none"
                >
                  <option value="">Sélectionnez...</option>
                  <option value="identite-complete">Identité Visuelle Complète</option>
                  <option value="logo">Logo uniquement</option>
                  <option value="redesign">Refonte / Modernisation</option>
                  <option value="packaging">Design Packaging</option>
                  <option value="print">Supports Print</option>
                  <option value="social-media">Templates Réseaux Sociaux</option>
                  <option value="autre">Autre / Plusieurs services</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-3 text-light">Budget estimé</label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-purple-400 focus:outline-none"
                  >
                    <option value="">Sélectionnez...</option>
                    <option value="moins-1k">Moins de 1 000€</option>
                    <option value="1k-3k">1 000€ - 3 000€</option>
                    <option value="3k-5k">3 000€ - 5 000€</option>
                    <option value="5k-10k">5 000€ - 10 000€</option>
                    <option value="plus-10k">Plus de 10 000€</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-3 text-light">Délai souhaité</label>
                  <select
                    name="delai"
                    value={formData.delai}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-purple-400 focus:outline-none"
                  >
                    <option value="">Sélectionnez...</option>
                    <option value="urgent">Urgent (1-2 semaines)</option>
                    <option value="normal">Normal (3-4 semaines)</option>
                    <option value="flexible">Flexible (1-2 mois)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-3 text-light">Parlez-nous de votre projet *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={5}
                  placeholder="Décrivez votre projet, votre vision, vos objectifs, votre secteur d'activité, vos inspirations..."
                  required
                  className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light resize-none focus:border-purple-400 focus:outline-none"
                />
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  name="rgpd"
                  checked={formData.rgpd}
                  onChange={handleInputChange}
                  required
                  className="mt-1"
                  id="rgpd"
                />
                <label htmlFor="rgpd" className="text-sm text-light/70">
                  J'accepte que mes données soient utilisées pour être recontacté 
                  par l'équipe IMP au sujet de mon projet design. *
                </label>
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ y: isSubmitting ? 0 : -5 }}
                className={`w-full font-bold px-8 py-5 rounded-full text-lg transition-all duration-300 ${
                  isSubmitting
                    ? 'bg-gray-500 text-gray-300 cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-500 to-pink-600 text-white'
                }`}
              >
                {isSubmitting ? '⏳ Envoi en cours...' : '🎨 Lancer Mon Projet Design'}
              </motion.button>

              <p className="text-center text-xs text-light/50">
                Réponse sous 24h • Devis gratuit • Premier rendez-vous offert
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
            className="relative rounded-3xl overflow-hidden"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <img 
              src="/images/accompagnement-cta.webp" 
              alt="Équipe créative au travail" 
              className="absolute inset-0 w-full h-full object-cover z-0"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-900/90 to-pink-900/90 z-10"></div>
            <div className="relative z-20 p-12 md:p-16 text-center">
              <motion.div {...fadeInUp}>
                <h2 className="font-title text-3xl md:text-4xl font-bold mb-6">
                  Votre Marque Mérite une Identité Exceptionnelle
                </h2>
                <p className="font-body text-lg text-light/90 mb-8 max-w-2xl mx-auto">
                  Ne laissez pas une identité visuelle médiocre freiner votre croissance. 
                  Créons ensemble le design qui fera briller votre marque.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="tel:+33123456789"
                    className="bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold px-8 py-4 rounded-full text-lg inline-block"
                  >
                    📞 01 23 45 67 89
                  </a>
                  <a
                    href="mailto:design@agence-imp.com"
                    className="bg-transparent border-2 border-purple-400 text-purple-300 font-bold px-8 py-4 rounded-full text-lg inline-block hover:bg-purple-400/10"
                  >
                    ✉️ Nous Écrire
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  )
}

export default CreationDesign