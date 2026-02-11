import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

const Formations = () => {
  const navigate = useNavigate()
  const [selectedModule, setSelectedModule] = useState('')
  
  // État du formulaire
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    entreprise: '',
    telephone: '',
    message: '',
    rgpd: false
  })

  // États pour les messages de succès/erreur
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

  const formationModules = [
    {
      id: 'vente-prospection',
      icon: '📈',
      title: 'Techniques de Vente & Prospection Moderne',
      description: 'Maîtrisez les techniques de vente modernes et développez votre portefeuille clients avec les outils digitaux.',
      duration: '3 jours',
      level: 'Tous niveaux',
      highlights: ['Prospection digitale', 'Closing techniques', 'Négociation', 'Social selling'],
    },
    {
      id: 'gestion-projet',
      icon: '📊',
      title: 'Gestion de Projet (Agile & Classique)',
      description: 'Pilotez vos projets avec succès en combinant les méthodologies agiles et classiques adaptées à votre contexte.',
      duration: '4 jours',
      level: 'Intermédiaire',
      highlights: ['Scrum & Kanban', 'Planning', 'Budget', 'Gestion des risques'],
    },
    {
      id: 'entrepreneuriat',
      icon: '🚀',
      title: 'Entrepreneuriat / Création d\'Entreprise',
      description: 'De l\'idée au lancement : tous les fondamentaux pour créer et développer votre entreprise avec succès.',
      duration: '5 jours',
      level: 'Tous niveaux',
      highlights: ['Business plan', 'Financement', 'Juridique', 'Marketing'],
    },
    {
      id: 'management',
      icon: '👥',
      title: 'Management',
      description: 'Développez vos compétences managériales et apprenez à motiver, fédérer et faire grandir vos équipes.',
      duration: '3 jours',
      level: 'Managers',
      highlights: ['Leadership', 'Communication', 'Motivation', 'Gestion conflits'],
    },
    {
      id: 'crm',
      icon: '💼',
      title: 'CRM - Gestion de la Relation Client',
      description: 'Optimisez votre relation client avec les meilleurs outils CRM et stratégies de fidélisation.',
      duration: '2 jours',
      level: 'Tous niveaux',
      highlights: ['Outils CRM', 'Fidélisation', 'Data client', 'Automatisation'],
    },
  ]

  const processSteps = [
    { 
      number: '01', 
      title: 'Analyse des Besoins', 
      description: 'Évaluation approfondie du niveau actuel de vos équipes, identification des lacunes et définition précise des objectifs de montée en compétences.',
      duration: '1 semaine',
      icon: '🎯'
    },
    { 
      number: '02', 
      title: 'Programme Sur-Mesure', 
      description: 'Création d\'un programme de formation 100% personnalisé adapté à votre secteur d\'activité, vos contraintes et vos objectifs business.',
      duration: '1 semaine',
      icon: '📋'
    },
    { 
      number: '03', 
      title: 'Sessions de Formation', 
      description: 'Formations interactives en présentiel ou distanciel avec exercices pratiques, études de cas réels et mises en situation concrètes.',
      duration: '1-5 jours',
      icon: '🎓'
    },
    { 
      number: '04', 
      title: 'Suivi & Certification', 
      description: 'Accompagnement post-formation avec ressources pédagogiques, support continu et délivrance d\'attestations reconnues.',
      duration: '1 mois',
      icon: '📜'
    },
  ]

  const benefits = [
    { icon: '🎓', title: 'Expertise Reconnue', description: 'Formateurs certifiés avec 15+ ans d\'expérience terrain' },
    { icon: '🎯', title: '100% Sur-Mesure', description: 'Contenu adapté à votre secteur et vos enjeux' },
    { icon: '💼', title: 'Approche Pratique', description: 'Cas concrets, exercices et mises en situation réelles' },
    { icon: '📈', title: 'ROI Mesurable', description: 'Suivi des progrès et impact business quantifiable' },
    { icon: '🏆', title: 'Certification', description: 'Attestations et certifications reconnues' },
    { icon: '🌐', title: 'Flexibilité', description: 'Présentiel, distanciel ou format hybride' },
  ]

  const stats = [
    { number: '200+', label: 'Professionnels Formés' },
    { number: '98%', label: 'Taux de Satisfaction' },
    { number: '50+', label: 'Entreprises Clientes' },
    { number: '5 ans', label: 'D\'Expertise' },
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
    
    // Vérification que le module est sélectionné
    if (!selectedModule) {
      setSubmitMessage({
        type: 'error',
        text: '⚠️ Veuillez sélectionner un module de formation'
      })
      return
    }

    // Récupérer le titre du module sélectionné
    const moduleTitle = formationModules.find(m => m.id === selectedModule)?.title || ''

    setIsSubmitting(true)
    setSubmitMessage({ type: '', text: '' })

    try {
      // Préparer les données à envoyer
      const dataToSend = {
        ...formData,
        module_id: selectedModule,
        module_title: moduleTitle
      }

      // Envoi vers l'API PHP
      const response = await fetch('https://agenceimperial.fr/backend/api/formation.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToSend)
      })

      const result = await response.json()

      if (result.success) {
        // Succès !
        setSubmitMessage({
          type: 'success',
          text: '✅ Parfait ! Votre plaquette a été envoyée par email. Vérifiez votre boîte de réception (et vos spams) !'
        })

        // Réinitialiser le formulaire
        setFormData({
          nom: '',
          prenom: '',
          email: '',
          entreprise: '',
          telephone: '',
          message: '',
          rgpd: false
        })
        setSelectedModule('')

        // Faire défiler vers le message de succès
        setTimeout(() => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
        }, 100)

      } else {
        // Erreur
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
    <div className="bg-dark text-light min-h-screen overflow-hidden" id="hero">
      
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
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-32 pb-20">
        <img 
          src="/images/accompagnement-workspace.webp" 
          alt="Formation professionnelle en salle" 
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-20"
        />
        
        <motion.div 
          className="absolute inset-0 z-0"
          animate={{
            background: [
              'linear-gradient(135deg, rgba(212, 175, 55, 0.2) 0%, rgba(255, 215, 0, 0.2) 100%)',
              'linear-gradient(135deg, rgba(255, 215, 0, 0.2) 0%, rgba(212, 175, 55, 0.2) 100%)',
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, repeatType: 'reverse' }}
        />
        
        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center mt-10">
          <motion.div {...fadeInUp}>
            <h1 className="font-title text-5xl md:text-7xl font-bold mb-6">
              Formations <span className="text-gradient">Professionnelles</span>
            </h1>
            
            <p className="font-body text-xl md:text-2xl text-light/80 mb-8 max-w-3xl mx-auto leading-relaxed">
              Développez les compétences de vos équipes avec nos formations professionnelles 
              certifiantes et sur-mesure, animées par des experts reconnus.
            </p>
            
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {['Marketing Digital', 'IA & Automation', 'Management', 'Stratégie', 'Certifiantes'].map((item, i) => (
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
                href="#modules"
                whileHover={{ y: -5 }}
                className="bg-gradient-gold text-dark font-bold px-8 py-4 rounded-full text-lg"
              >
                Découvrir nos Modules
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ y: -5 }}
                className="bg-transparent border-2 border-primary text-primary font-bold px-8 py-4 rounded-full text-lg hover:bg-primary/10"
              >
                Recevoir une Plaquette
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
                  className="font-title text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-400 mb-2"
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

      {/* Section Pourquoi nous choisir */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
                Pourquoi Choisir Nos <span className="text-gradient">Formations</span> ?
              </h2>
              <p className="font-body text-lg text-light/80 mb-8 leading-relaxed">
                Nous accompagnons les entreprises dans le développement des compétences 
                de leurs équipes. Notre approche unique combine expertise métier, pédagogie innovante et 
                personnalisation maximale pour garantir des résultats concrets et durables.
              </p>
              <p className="font-body text-light/70 mb-6 leading-relaxed">
                Que vous souhaitiez former vos commerciaux, managers, chefs de projets ou entrepreneurs, 
                nos programmes sont conçus pour répondre aux défis réels de votre secteur et s'adapter 
                aux contraintes de votre organisation.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <span className="text-primary text-xl">✓</span>
                  <span className="font-body text-light/80">Formateurs experts avec expérience terrain</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-primary text-xl">✓</span>
                  <span className="font-body text-light/80">Contenu actualisé et adapté à votre secteur</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-primary text-xl">✓</span>
                  <span className="font-body text-light/80">Méthodes pédagogiques interactives et engageantes</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-primary text-xl">✓</span>
                  <span className="font-body text-light/80">Suivi post-formation et ressources exclusives</span>
                </li>
              </ul>
            </motion.div>

            <motion.div {...fadeInUp} className="relative">
              <div className="relative rounded-2xl overflow-hidden border-2 border-primary/20">
                <img 
                  src="../../images/formations-pourquoi.webp" 
                  alt="Formateur en action avec un groupe d'apprenants" 
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/10 rounded-full blur-3xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Modules de Formation */}
      <section id="modules" className="py-24 bg-gradient-to-b from-dark/95 to-dark">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
              Nos <span className="text-gradient">Modules de Formation</span>
            </h2>
            <p className="font-body text-lg text-light/70 max-w-3xl mx-auto">
              Découvrez nos 5 modules phares, conçus pour répondre aux besoins essentiels 
              des entreprises modernes et développer les compétences clés de vos équipes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {formationModules.map((module, i) => (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="bg-glass border border-primary/20 rounded-2xl p-8 hover:border-primary/40 transition-all duration-300 group"
              >
                <div className="text-5xl mb-4">{module.icon}</div>
                <h3 className="font-title text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {module.title}
                </h3>
                <p className="font-body text-light/70 mb-6 leading-relaxed">
                  {module.description}
                </p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-primary">⏱</span>
                    <span className="text-light/60">Durée: {module.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-primary">📊</span>
                    <span className="text-light/60">Niveau: {module.level}</span>
                  </div>
                </div>

                <div className="border-t border-light/10 pt-4">
                  <p className="text-xs text-light/50 mb-3">Points clés :</p>
                  <div className="flex flex-wrap gap-2">
                    {module.highlights.map((h, idx) => (
                      <span key={idx} className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Notre Processus */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
              Notre <span className="text-gradient">Processus de Formation</span>
            </h2>
            <p className="font-body text-lg text-light/70 max-w-3xl mx-auto">
              Un parcours structuré en 4 étapes pour garantir l'efficacité et 
              l'ancrage durable des compétences acquises.
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line - Desktop */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2">
              <div className="absolute inset-0 bg-primary/20"></div>
              <motion.div
                className="absolute top-0 left-0 right-0 bg-gradient-to-b from-primary via-primary to-primary/50"
                initial={{ height: '0%' }}
                whileInView={{ height: '100%' }}
                viewport={{ once: false, margin: '-100px' }}
                transition={{ duration: 2, ease: 'easeInOut' }}
              ></motion.div>
            </div>

            {/* Timeline line - Mobile */}
            <div className="md:hidden absolute left-8 top-0 bottom-0 w-0.5">
              <div className="absolute inset-0 bg-primary/20"></div>
              <motion.div
                className="absolute top-0 left-0 right-0 bg-gradient-to-b from-primary via-primary to-primary/50"
                initial={{ height: '0%' }}
                whileInView={{ height: '100%' }}
                viewport={{ once: false, margin: '-50px' }}
                transition={{ duration: 2, ease: 'easeInOut' }}
              ></motion.div>
            </div>

            <div className="space-y-12">
              {processSteps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 ${
                    i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Mobile: Dot */}
                  <div className="md:hidden absolute left-8 top-6 -translate-x-1/2">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3, type: 'spring' }}
                      className="w-4 h-4 bg-primary rounded-full border-4 border-dark"
                    ></motion.div>
                  </div>

                  {/* Content */}
                  <div className={`flex-1 pl-20 md:pl-0 ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="bg-glass border border-primary/20 rounded-2xl p-8">
                      <div className="text-4xl mb-4">{step.icon}</div>
                      <div className="text-5xl font-bold text-primary/30 mb-2">{step.number}</div>
                      <h3 className="font-title text-2xl font-bold mb-3">{step.title}</h3>
                      <p className="font-body text-light/70 leading-relaxed mb-4">{step.description}</p>
                      <span className="inline-block text-sm text-primary font-semibold bg-primary/10 px-4 py-2 rounded-full">
                        ⏱ {step.duration}
                      </span>
                    </div>
                  </div>

                  {/* Desktop: Dot */}
                  <div className="hidden md:block absolute left-1/2 -translate-x-1/2">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3, type: 'spring' }}
                      className="w-4 h-4 bg-primary rounded-full border-4 border-dark"
                    ></motion.div>
                  </div>

                  {/* Spacer */}
                  <div className="hidden md:block flex-1"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Les Bénéfices */}
      <section className="py-24 bg-gradient-to-b from-dark to-dark/95">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
              Les <span className="text-gradient">Bénéfices</span>
            </h2>
            <p className="font-body text-lg text-light/70 max-w-3xl mx-auto">
              Investir dans la formation, c'est investir dans la performance 
              et la compétitivité de votre entreprise.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="bg-glass border border-primary/20 rounded-2xl p-6 text-center hover:border-primary/40 transition-all"
              >
                <div className="text-5xl mb-4">{b.icon}</div>
                <h3 className="font-title text-xl font-bold mb-3">{b.title}</h3>
                <p className="font-body text-sm text-light/70">{b.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
              Ils Ont <span className="text-gradient">Été Formés</span>
            </h2>
            <p className="font-body text-lg text-light/70">
              Découvrez les retours d'expérience de nos stagiaires
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-glass border border-primary/20 rounded-2xl p-6"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={`/images/temoignage-${i}.webp`}
                    alt={`Photo témoignage ${i}`}
                    className="w-16 h-16 rounded-full object-cover border-2 border-primary/30"
                  />
                  <div>
                    <h4 className="font-bold">Nom Prénom</h4>
                    <p className="text-sm text-light/60">Poste, Entreprise</p>
                  </div>
                </div>
                <div className="text-primary mb-2">★★★★★</div>
                <p className="font-body text-sm text-light/70 italic">
                  "Formation exceptionnelle qui a transformé notre approche commerciale. 
                  Des résultats concrets dès la première semaine !"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulaire de contact */}
      <section id="contact" className="py-24 bg-gradient-to-br from-primary/10 via-dark to-secondary/10">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div className="text-center mb-12" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
              Recevez Votre <span className="text-gradient">Plaquette Détaillée</span>
            </h2>
            <p className="font-body text-lg text-light/70 max-w-2xl mx-auto">
              Sélectionnez le module qui vous intéresse et recevez immédiatement 
              la plaquette complète avec le programme détaillé, les tarifs et les modalités.
            </p>
          </motion.div>

          <motion.div {...fadeInUp} className="bg-glass border border-primary/20 rounded-3xl p-8 md:p-12">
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
              
              <div>
                <label className="block text-sm font-semibold mb-3 text-light">
                  Module de Formation *
                </label>
                <select
                  value={selectedModule}
                  onChange={(e) => setSelectedModule(e.target.value)}
                  required
                  className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-primary focus:outline-none transition-colors"
                >
                  <option value="">Sélectionnez un module</option>
                  {formationModules.map((module) => (
                    <option key={module.id} value={module.id}>
                      {module.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-3 text-light">Nom *</label>
                  <input
                    type="text"
                    name="nom"
                    value={formData.nom}
                    onChange={handleInputChange}
                    placeholder="Votre nom"
                    required
                    className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-3 text-light">Prénom *</label>
                  <input
                    type="text"
                    name="prenom"
                    value={formData.prenom}
                    onChange={handleInputChange}
                    placeholder="Votre prénom"
                    required
                    className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-3 text-light">Email Professionnel *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="votre.email@entreprise.com"
                  required
                  className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-primary focus:outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-3 text-light">Entreprise</label>
                  <input
                    type="text"
                    name="entreprise"
                    value={formData.entreprise}
                    onChange={handleInputChange}
                    placeholder="Nom de votre entreprise"
                    className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-3 text-light">Téléphone</label>
                  <input
                    type="tel"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleInputChange}
                    placeholder="Votre téléphone"
                    className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-3 text-light">Message (optionnel)</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Parlez-nous de vos besoins, du nombre de personnes à former, de vos contraintes..."
                  className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light resize-none focus:border-primary focus:outline-none transition-colors"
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
                  J'accepte que mes données soient utilisées pour recevoir la plaquette de formation 
                  et être recontacté par l'équipe IMP. *
                </label>
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ y: isSubmitting ? 0 : -5 }}
                className={`w-full font-bold px-8 py-5 rounded-full text-lg shadow-gold transition-all duration-300 ${
                  isSubmitting
                    ? 'bg-gray-500 text-gray-300 cursor-not-allowed'
                    : 'bg-gradient-gold text-dark hover:shadow-2xl'
                }`}
              >
                {isSubmitting ? '⏳ Envoi en cours...' : '📥 Recevoir Ma Plaquette Immédiatement'}
              </motion.button>

              <p className="text-center text-xs text-light/50">
                La plaquette sera envoyée instantanément à votre adresse email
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
          >
            <img
              src="/images/formations-cta.webp"
              alt="Équipe en formation réussie, ambiance positive"
              className="absolute inset-0 w-full h-full object-cover z-0"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60 z-10"></div>
            <div className="relative z-20 p-12 md:p-16 text-center">
              <motion.div {...fadeInUp}>
                <h2 className="font-title text-3xl md:text-4xl font-bold mb-6">
                  Prêt à Former Vos Équipes ?
                </h2>
                <p className="font-body text-lg text-light/80 mb-8 max-w-2xl mx-auto">
                  Contactez-nous pour un diagnostic gratuit de vos besoins en formation 
                  et recevez un devis personnalisé sous 24h.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="tel:+33123456789"
                    className="bg-gradient-gold text-dark font-bold px-8 py-4 rounded-full text-lg inline-block"
                  >
                    📞 06 66 38 02 43
                  </a>
                  <a
                    href="mailto:formations@agence-imp.com"
                    className="bg-transparent border-2 border-primary text-primary font-bold px-8 py-4 rounded-full text-lg inline-block hover:bg-primary/10"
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

export default Formations