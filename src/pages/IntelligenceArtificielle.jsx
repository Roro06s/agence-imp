import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

const IntelligenceArtificielle = () => {
  const navigate = useNavigate()
   
  // États pour les animations interactives
  const [flippedCards, setFlippedCards] = useState([])
  const [openFaq, setOpenFaq] = useState(null)

  
  // État du formulaire
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    entreprise: '',
    telephone: '',
    useCase: '',
    message: '',
    rgpd: false
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState({ type: '', text: '' })
  
  useEffect(() => { window.scrollTo(0, 0) }, [])

  const stats = [
    { number: '64%', label: 'Des Entreprises Utilisent l\'IA' },
    { number: '40%', label: 'Gain de Productivité Moyen' },
    { number: '2030', label: 'Contribution de 15.7T$ au PIB Mondial' },
    { number: '97M', label: 'Nouveaux Emplois Créés' },
  ]

  const solutions = [
    {
      icon: '💬',
      title: 'Chatbots & Assistants IA',
      description: 'Chatbots intelligents alimentés par GPT-4 pour automatiser votre support client, répondre 24/7 et améliorer la satisfaction.',
      features: ['Support client automatisé', 'FAQ intelligente', 'Multilingue', 'Escalade humaine'],
      tech: ['GPT-4', 'Claude', 'LangChain']
    },
    {
      icon: '📊',
      title: 'Analyse & Business Intelligence',
      description: 'IA qui analyse vos données, détecte des patterns et génère des insights actionnables pour vos décisions business.',
      features: ['Analyse prédictive', 'Détection d\'anomalies', 'Dashboards intelligents', 'Recommandations auto'],
      tech: ['Machine Learning', 'Python', 'TensorFlow']
    },
    {
      icon: '✍️',
      title: 'Génération de Contenu',
      description: 'Création automatique de contenus : articles de blog, descriptions produits, emails marketing, posts sociaux.',
      features: ['Articles SEO', 'Product descriptions', 'Newsletters', 'Traduction auto'],
      tech: ['GPT-4', 'DALL-E', 'Midjourney']
    },
    {
      icon: '🎨',
      title: 'IA Générative (Images/Vidéo)',
      description: 'Génération d\'images, de designs et de vidéos avec Midjourney, DALL-E et Runway pour vos besoins créatifs.',
      features: ['Images produits', 'Visuels marketing', 'Vidéos courtes', 'Avatars IA'],
      tech: ['DALL-E 3', 'Midjourney', 'Runway']
    },
    {
      icon: '🔍',
      title: 'OCR & Extraction de Données',
      description: 'Extraction automatique de données depuis documents (factures, contrats, CV) avec reconnaissance intelligente.',
      features: ['Scan de documents', 'Extraction factures', 'Parsing CV', 'Validation auto'],
      tech: ['Tesseract', 'Google Vision', 'AWS Textract']
    },
    {
      icon: '🤖',
      title: 'Automatisation Intelligente',
      description: 'Workflows automatisés pilotés par IA : traitement emails, classification, routage intelligent, actions automatiques.',
      features: ['Email automation', 'Classification auto', 'Routage intelligent', 'RPA + IA'],
      tech: ['Make', 'Zapier', 'n8n', 'Custom']
    },
  ]

  const useCases = [
    {
      id: 1,
      icon: '🛒',
      title: 'E-commerce',
      frontDesc: 'Recommandations produits & service client',
      backContent: {
        challenges: ['Support client surchargé', 'Taux de conversion faible', 'Abandon panier élevé'],
        solutions: ['Chatbot 24/7 pour support', 'Recommandations personnalisées', 'Relance panier intelligente'],
        results: ['Support costs -60%', 'Conversion +25%', 'Satisfaction +40%']
      }
    },
    {
      id: 2,
      icon: '⚖️',
      title: 'Juridique',
      frontDesc: 'Analyse de contrats & recherche juridique',
      backContent: {
        challenges: ['Analyse contrats chronophage', 'Recherche jurisprudence lente', 'Erreurs humaines'],
        solutions: ['IA d\'analyse contractuelle', 'Recherche jurisprudence IA', 'Détection de clauses'],
        results: ['Temps analyse -80%', 'Précision +35%', 'Coûts -50%']
      }
    },
    {
      id: 3,
      icon: '🏥',
      title: 'Santé',
      frontDesc: 'Planification & dossiers patients',
      backContent: {
        challenges: ['Gestion rendez-vous complexe', 'Dossiers patients mal organisés', 'No-shows fréquents'],
        solutions: ['Planning intelligent', 'Résumés automatiques', 'Rappels préventifs'],
        results: ['No-shows -45%', 'Efficacité +30%', 'Satisfaction +50%']
      }
    },
    {
      id: 4,
      icon: '🏭',
      title: 'Industrie',
      frontDesc: 'Maintenance prédictive & qualité',
      backContent: {
        challenges: ['Pannes imprévues coûteuses', 'Contrôle qualité manuel', 'Gaspillage matières'],
        solutions: ['Prédiction de pannes', 'Vision IA qualité', 'Optimisation production'],
        results: ['Downtime -40%', 'Défauts -55%', 'ROI +180%']
      }
    },
    {
      id: 5,
      icon: '🏦',
      title: 'Finance',
      frontDesc: 'Détection fraude & analyse risques',
      backContent: {
        challenges: ['Fraudes sophistiquées', 'Analyse risques lente', 'Conformité complexe'],
        solutions: ['Détection fraude temps réel', 'Scoring risque IA', 'Conformité auto'],
        results: ['Fraudes -70%', 'Faux positifs -50%', 'Conformité 100%']
      }
    },
    {
      id: 6,
      icon: '📚',
      title: 'Éducation',
      frontDesc: 'Tutorat & personnalisation',
      backContent: {
        challenges: ['Suivi individuel impossible', 'Contenus génériques', 'Correction chronophage'],
        solutions: ['Tutorat IA personnalisé', 'Parcours adaptatifs', 'Correction automatique'],
        results: ['Engagement +60%', 'Résultats +35%', 'Temps profs libéré']
      }
    },
  ]

  const processSteps = [
    { 
      number: '01', 
      title: 'Découverte & Audit', 
      description: 'Analyse de vos processus actuels, identification des opportunités d\'automatisation et définition du périmètre d\'intervention de l\'IA.',
      duration: '1 semaine',
      icon: '🔍',
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      number: '02', 
      title: 'Proof of Concept', 
      description: 'Développement d\'un prototype fonctionnel sur un cas d\'usage pilote pour valider la faisabilité technique et le ROI.',
      duration: '2-3 semaines',
      icon: '⚗️',
      color: 'from-purple-500 to-pink-500'
    },
    { 
      number: '03', 
      title: 'Développement Solution', 
      description: 'Création de la solution IA complète : entraînement des modèles, intégration dans vos systèmes, interfaces utilisateur.',
      duration: '4-8 semaines',
      icon: '⚙️',
      color: 'from-orange-500 to-red-500'
    },
    { 
      number: '04', 
      title: 'Tests & Optimisation', 
      description: 'Phase de tests approfondis, ajustements, amélioration de la précision et optimisation des performances.',
      duration: '2 semaines',
      icon: '🧪',
      color: 'from-green-500 to-emerald-500'
    },
    { 
      number: '05', 
      title: 'Déploiement & Formation', 
      description: 'Mise en production progressive, formation de vos équipes et documentation complète pour l\'autonomie.',
      duration: '1 semaine',
      icon: '🚀',
      color: 'from-yellow-500 to-amber-500'
    },
    { 
      number: '06', 
      title: 'Support & Amélioration', 
      description: 'Monitoring continu des performances, support technique, mises à jour et améliorations basées sur les retours utilisateurs.',
      duration: 'En continu',
      icon: '📊',
      color: 'from-indigo-500 to-violet-500'
    },
  ]

 

  const faqs = [
    {
      question: 'Est-ce que l\'IA va remplacer mes employés ?',
      answer: 'Non. L\'IA est un outil d\'augmentation, pas de remplacement. Elle automatise les tâches répétitives et libère vos collaborateurs pour des missions plus stratégiques et créatives. Dans 90% des cas, l\'IA permet de revaloriser les postes plutôt que de les supprimer.'
    },
    {
      question: 'Combien coûte une solution IA ?',
      answer: 'Cela dépend de la complexité : un chatbot simple peut coûter 5-10K€, tandis qu\'une solution d\'IA sur-mesure complexe peut aller de 30K€ à 100K€+. Nous proposons toujours un POC (Proof of Concept) à budget maîtrisé pour valider la faisabilité avant.'
    },
    {
      question: 'Combien de temps pour déployer une solution IA ?',
      answer: 'Un projet typique prend 2-4 mois du POC au déploiement. Les solutions simples (chatbot, automatisation) peuvent être prêtes en 4-6 semaines. Les projets complexes (ML custom, vision par ordinateur) prennent 4-6 mois.'
    },
    {
      question: 'Mes données sont-elles sécurisées ?',
      answer: 'Absolument. Nous utilisons des API sécurisées (OpenAI, Anthropic) qui ne stockent pas vos données. Pour les projets sensibles, nous pouvons déployer des modèles on-premise ou sur votre cloud privé. Conformité RGPD garantie.'
    },
    {
      question: 'Faut-il beaucoup de données pour l\'IA ?',
      answer: 'Pas nécessairement. Les LLMs modernes (GPT-4, Claude) sont déjà pré-entraînés et fonctionnent out-of-the-box. Pour du ML custom, on peut obtenir de bons résultats avec quelques milliers de données. Nous vous aidons à optimiser avec vos données existantes.'
    },
    {
      question: 'Peut-on tester avant de s\'engager ?',
      answer: 'Oui ! Nous proposons systématiquement un POC (Proof of Concept) sur 2-4 semaines pour valider la faisabilité technique et mesurer le ROI avant tout engagement sur le projet complet.'
    },
  ]

  // Fonctions pour les animations interactives
  const handleFlipCard = (id) => {
    setFlippedCards(prev => 
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    )
  }

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

 const handleSubmit = async (e) => {
  e.preventDefault()
  setIsSubmitting(true)
  setSubmitMessage({ type: '', text: '' })

  try {
    const response = await fetch('https://agenceimperial.fr/backend/api/contact.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        nom: `${formData.prenom} ${formData.nom}`,
        email: formData.email,
        telephone: formData.telephone || '',
        entreprise: formData.entreprise || '',
        service: 'Intelligence Artificielle',
        message: `${formData.message}\n\nCas d'usage: ${formData.useCase}`
      })
    })

    const result = await response.json()

    if (result.success) {
      setSubmitMessage({
        type: 'success',
        text: '✅ Parfait ! Nous analysons votre besoin et vous recontacterons sous 24h pour discuter de votre projet IA.'
      })

      setFormData({
        nom: '',
        prenom: '',
        email: '',
        entreprise: '',
        telephone: '',
        useCase: '',
        message: '',
        rgpd: false
      })
    } else {
      setSubmitMessage({
        type: 'error',
        text: `❌ Erreur : ${result.message}`
      })
    }

  } catch (error) {
    console.error('Erreur:', error)
    setSubmitMessage({
      type: 'error',
      text: '❌ Impossible de contacter le serveur.'
    })
  } finally {
    setIsSubmitting(false)
  }
}

  return (
    <div className="bg-dark text-light min-h-screen overflow-hidden">
      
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

      {/* Hero Section avec effet particles */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-32 pb-20">
        {/* 
          IMAGE À INSÉRER ICI : Hero IA Futuriste
          Type: Interface IA futuriste - hologrammes, neural networks, code AI
          Style: High-tech, bleu/cyan, futuriste, holographique
          Ambiance: Innovation, technologie de pointe, avenir
          Format: 1920x1080px minimum
          Emplacement: /images/ai-hero.jpg
          Exemples: Hologrammes IA, neural network visualization, interface ChatGPT-like futuriste
        */}
        <img 
          src="/images/ai-hero.webp" 
          alt="Intelligence Artificielle futuriste" 
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-30"
        id="hero"/>
        
        {/* Gradient overlay animé */}
        <motion.div 
          className="absolute inset-0 z-0"
          animate={{
            background: [
              'linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(147, 51, 234, 0.2) 100%)',
              'linear-gradient(135deg, rgba(147, 51, 234, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%)',
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, repeatType: 'reverse' }}
        />
        
        
        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
           
            <h1 className="font-title text-5xl md:text-7xl font-bold mb-6">
              Intelligence <span className="text-gradient bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text">Artificielle</span>
            </h1>
            
            <p className="font-body text-xl md:text-2xl text-light/80 mb-8 max-w-3xl mx-auto leading-relaxed">
              Transformez votre entreprise avec l'IA : automatisation intelligente, 
              chatbots, analyse de données et génération de contenu.
            </p>
            
            {/* Badges animés */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {['GPT-4', 'Claude 3', 'Midjourney', 'Custom ML'].map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  className="px-4 py-2 bg-glass border border-primary/30 rounded-full text-sm font-semibold"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
            
            <div className="flex flex-wrap justify-center gap-4">
              <motion.a
                href="#solutions"
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(59, 130, 246, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold px-8 py-4 rounded-full text-lg"
              >
                Découvrir nos Solutions IA
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-transparent border-2 border-blue-400 text-blue-400 font-bold px-8 py-4 rounded-full text-lg hover:bg-blue-400/10"
              >
                Discuter de Mon Projet
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section avec animation au scroll */}
      <section className="py-16 bg-gradient-to-b from-dark to-dark/95">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: 'spring' }}
                className="text-center"
              >
                <motion.div 
                  className="font-title text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-2"
                  whileHover={{ scale: 1.1 }}
                >
                  {stat.number}
                </motion.div>
                <div className="font-body text-sm text-light/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Nos Solutions IA - Timeline horizontale scrollable (style Apple) */}
      <section id="solutions" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
              Nos Solutions <span className="text-gradient">d'IA</span>
            </h2>
            <p className="font-body text-lg text-light/70 max-w-3xl mx-auto mb-4">
              De la simple automatisation aux modèles d'IA sur-mesure, 
              nous créons des solutions adaptées à vos besoins spécifiques.
            </p>
            <p className="text-sm text-blue-400 mb-2">
              → Faites défiler horizontalement pour découvrir nos solutions
            </p>
          </motion.div>

          {/* Timeline horizontale scrollable */}
          <div className="relative -mx-4">
           <div 
  className="overflow-x-auto pb-8 pt-8 hide-scrollbar cursor-grab active:cursor-grabbing" 
  style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
  onMouseDown={(e) => {
    const ele = e.currentTarget
    const startX = e.pageX - ele.offsetLeft
    const scrollLeft = ele.scrollLeft
    
    const mouseMoveHandler = (e) => {
      const x = e.pageX - ele.offsetLeft
      const walk = (x - startX) * 2
      ele.scrollLeft = scrollLeft - walk
    }
    
    const mouseUpHandler = () => {
      ele.removeEventListener('mousemove', mouseMoveHandler)
      ele.removeEventListener('mouseup', mouseUpHandler)
      ele.style.cursor = 'grab'
    }
    
    ele.addEventListener('mousemove', mouseMoveHandler)
    ele.addEventListener('mouseup', mouseUpHandler)
    ele.style.cursor = 'grabbing'
  }}
>
              <div className="flex gap-6 min-w-max px-4">
                {solutions.map((solution, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                    className="relative w-80 flex-shrink-0"
                  >
                    {/* Ligne de connexion entre les items */}
                    {i < solutions.length - 1 && (
                      <div className="absolute top-1/2 right-0 w-6 h-0.5 bg-gradient-to-r from-blue-500 to-transparent transform translate-x-full -translate-y-1/2 z-0" />
                    )}
                    
                    <motion.div
                      whileHover={{ y: -10 }}
                      className="relative bg-gradient-to-br from-blue-500/5 to-purple-500/5 backdrop-blur-sm border border-blue-500/20 rounded-3xl p-8 h-full hover:border-blue-500/50 transition-all duration-300"
                    >
                      {/* Numéro de l'étape */}
                      <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                        {i + 1}
                      </div>

                      {/* Icône avec glow effect */}
                      <motion.div 
                        className="text-6xl mb-6 relative inline-block"
                        whileHover={{ scale: 1.15 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                      >
                        <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full" />
                        <span className="relative z-10">{solution.icon}</span>
                      </motion.div>

                      <h3 className="font-title text-xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        {solution.title}
                      </h3>
                      
                      <p className="font-body text-sm text-light/70 mb-6 leading-relaxed">
                        {solution.description}
                      </p>

                      {/* Liste des features avec style minimaliste */}
                      <div className="space-y-2 mb-6">
                        {solution.features.map((feature, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
                            <span className="text-xs text-light/60">{feature}</span>
                          </div>
                        ))}
                      </div>

                      {/* Technologies avec design épuré */}
                      <div className="flex flex-wrap gap-1.5">
                        {solution.tech.map((tech, idx) => (
                          <span key={idx} className="text-xs px-2 py-1 bg-blue-500/10 text-blue-400 rounded-md border border-blue-500/20">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>

       
          </div>
        </div>

       
      </section>

      {/* Cas d'usage avec FLIP CARDS (ORIGINAL!) */}
    {/* Cas d'usage avec FLIP CARDS - VERSION MOBILE-FRIENDLY */}
<section className="py-24 bg-gradient-to-b from-dark/95 to-dark">
  <div className="max-w-7xl mx-auto px-4">
    <motion.div 
      className="text-center mb-16"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
        Cas d'Usage <span className="text-gradient">par Secteur</span>
      </h2>
      <p className="font-body text-lg text-light/70 max-w-3xl mx-auto mb-4">
        Découvrez comment l'IA transforme différents secteurs d'activité.
      </p>
      <p className="text-sm text-blue-400">
        💡 Cliquez sur une carte pour voir les détails
      </p>
    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {useCases.map((useCase, i) => (
        <motion.div
          key={useCase.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="h-80 cursor-pointer"
          onClick={() => handleFlipCard(useCase.id)}
        >
          <motion.div
            className="relative w-full h-full"
            style={{ 
              transformStyle: 'preserve-3d',
              perspective: '1000px'
            }}
          >
            {/* ✅ RECTO - Visible quand la carte N'est PAS flippée */}
            <motion.div
              animate={{ 
                rotateY: flippedCards.includes(useCase.id) ? 180 : 0,
                opacity: flippedCards.includes(useCase.id) ? 0 : 1 
              }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-primary/30 rounded-2xl p-8 flex flex-col items-center justify-center text-center"
              style={{ 
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                pointerEvents: flippedCards.includes(useCase.id) ? 'none' : 'auto'
              }}
            >
              <div className="text-6xl mb-4">{useCase.icon}</div>
              <h3 className="font-title text-2xl font-bold mb-3">{useCase.title}</h3>
              <p className="font-body text-light/70 mb-6">{useCase.frontDesc}</p>
              <div className="text-sm text-blue-400 animate-pulse">
                Cliquer pour voir les détails →
              </div>
            </motion.div>

            {/* ✅ VERSO - Visible quand la carte EST flippée */}
            <motion.div
              animate={{ 
                rotateY: flippedCards.includes(useCase.id) ? 0 : -180,
                opacity: flippedCards.includes(useCase.id) ? 1 : 0
              }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 bg-glass border border-blue-500/50 rounded-2xl p-6 overflow-y-auto"
              style={{ 
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                pointerEvents: flippedCards.includes(useCase.id) ? 'auto' : 'none'
              }}
            >
              <div className="text-4xl mb-3">{useCase.icon}</div>
              <h3 className="font-title text-xl font-bold mb-4">{useCase.title}</h3>
              
              <div className="space-y-4 text-sm">
                <div>
                  <p className="font-semibold text-orange-400 mb-2">⚠ Défis :</p>
                  <ul className="space-y-1">
                    {useCase.backContent.challenges.map((c, idx) => (
                      <li key={idx} className="text-light/60 text-xs">• {c}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-semibold text-blue-400 mb-2">✓ Solutions IA :</p>
                  <ul className="space-y-1">
                    {useCase.backContent.solutions.map((s, idx) => (
                      <li key={idx} className="text-light/60 text-xs">• {s}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-semibold text-green-400 mb-2">📊 Résultats :</p>
                  <div className="flex flex-wrap gap-2">
                    {useCase.backContent.results.map((r, idx) => (
                      <span key={idx} className="text-xs px-2 py-1 bg-green-500/10 text-green-400 rounded">
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="text-xs text-blue-400 mt-4 text-center">
                Cliquer pour retourner ←
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      ))}
    </div>
  </div>
</section>



      {/* Séparateur visuel avec image */}
      <section className="relative h-80 overflow-hidden">
        {/* 
          IMAGE À INSÉRER ICI : Séparateur IA
          Type: Interface IA moderne, code, algorithmes, data visualization
          Style: Tech, élégant, professionnel
          Format: 1920x400px minimum
          Emplacement: /images/ai-separator.jpg
          Exemples: Dashboard IA, code Python ML, neural network visualization
        */}
        <img 
          src="/images/ai-separator.webp" 
          alt="Intelligence Artificielle en action" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/40 to-purple-600/20"></div>
        <div className="relative z-10 h-full flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center px-4"
          >
            <h3 className="font-title text-3xl md:text-4xl font-bold mb-4">
              De l'Idée au Déploiement
            </h3>
            <p className="font-body text-lg text-light/90 max-w-2xl mx-auto">
              Une méthodologie éprouvée pour transformer vos processus métier 
              avec l'intelligence artificielle, du POC à la production.
            </p>
          </motion.div>
        </div>
      </section>



      {/* Processus d'intégration avec couleurs différentes */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
              Notre <span className="text-gradient">Processus</span>
            </h2>
            <p className="font-body text-lg text-light/70 max-w-3xl mx-auto">
              De l'audit initial au déploiement, nous vous accompagnons 
              à chaque étape de votre transformation IA.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="relative group"
              >
                <div className={`bg-gradient-to-br ${step.color} p-[2px] rounded-2xl`}>
                  <div className="bg-dark rounded-2xl p-8 h-full">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="text-5xl">{step.icon}</div>
                      <div className={`text-3xl font-bold bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}>
                        {step.number}
                      </div>
                    </div>
                    <h3 className="font-title text-xl font-bold mb-3">{step.title}</h3>
                    <p className="font-body text-sm text-light/70 leading-relaxed mb-4">
                      {step.description}
                    </p>
                    <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full bg-gradient-to-r ${step.color}`}>
                      ⏱ {step.duration}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Les Bénéfices Business - Version prose avec image */}
      <section className="py-24 bg-gradient-to-b from-dark to-dark/95">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 md:order-1"
            >
              {/* 
                IMAGE À INSÉRER ICI : Bénéfices IA
                Type: Graphiques de croissance, dashboard analytics, KPIs
                Style: Business, professionnel, impact positif
                Emplacement: /images/ai-benefits.jpg
              */}
              <div className="relative rounded-2xl overflow-hidden border-2 border-primary/20">
                <img 
                  src="/images/ai-benefits.webp" 
                  alt="Bénéfices business de l'IA" 
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/10 rounded-full blur-3xl"></div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 md:order-2"
            >
              <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
                Les <span className="text-gradient">Bénéfices Business</span>
              </h2>
              <p className="font-body text-lg text-light/80 mb-8 leading-relaxed">
                Au-delà de la technologie, l'IA apporte des bénéfices concrets et mesurables 
                qui transforment durablement la performance de votre entreprise. Investir dans l'IA, 
                c'est investir dans votre compétitivité future.
              </p>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-title text-xl font-bold mb-2 flex items-center gap-3">
                    <span className="text-3xl">⚡</span>
                    Productivité Décuplée
                  </h3>
                  <p className="font-body text-light/70 leading-relaxed pl-12">
                    L'IA automatise les tâches répétitives et chronophages, libérant jusqu'à 40% du temps 
                    de vos équipes pour qu'elles se concentrent sur des activités à forte valeur ajoutée : 
                    stratégie, créativité, relation client.
                  </p>
                </div>

                <div>
                  <h3 className="font-title text-xl font-bold mb-2 flex items-center gap-3">
                    <span className="text-3xl">💰</span>
                    ROI Mesurable
                  </h3>
                  <p className="font-body text-light/70 leading-relaxed pl-12">
                    Au-delà de l'automatisation, l'IA optimise vos processus, réduit les erreurs coûteuses 
                    et permet de traiter plus de volume sans augmenter vos effectifs. ROI moyen constaté en 12-18 mois.
                  </p>
                </div>

                <div>
                  <h3 className="font-title text-xl font-bold mb-2 flex items-center gap-3">
                    <span className="text-3xl">🎯</span>
                    Précision & Qualité
                  </h3>
                  <p className="font-body text-light/70 leading-relaxed pl-12">
                    Contrairement aux humains, l'IA ne fatigue pas et applique systématiquement les mêmes 
                    critères de qualité. Réduction de 60-80% des erreurs dans les tâches répétitives : 
                    contrôle qualité, analyse de documents, détection d'anomalies.
                  </p>
                </div>

                <div>
                  <h3 className="font-title text-xl font-bold mb-2 flex items-center gap-3">
                    <span className="text-3xl">🚀</span>
                    Avantage Concurrentiel
                  </h3>
                  <p className="font-body text-light/70 leading-relaxed pl-12">
                    Adopter l'IA avant vos concurrents vous donne un avantage stratégique durable. 
                    Vous améliorez l'expérience client, réduisez vos coûts et innovez plus rapidement. 
                    Les early adopters construisent une avance difficile à rattraper.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* FAQ Interactive avec ACCORDÉON (ORIGINAL!) */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
              Questions <span className="text-gradient">Fréquentes</span>
            </h2>
            <p className="font-body text-lg text-light/70">
              Tout ce que vous devez savoir sur l'IA pour votre entreprise.
            </p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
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
                    className="text-2xl text-blue-400"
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
      <section id="contact" className="py-24 bg-gradient-to-br from-blue-500/10 via-dark to-purple-500/10">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
              Lancez Votre <span className="text-gradient">Projet IA</span>
            </h2>
            <p className="font-body text-lg text-light/70 max-w-2xl mx-auto">
              Discutons de votre projet et identifions ensemble les opportunités d'IA 
              pour transformer votre entreprise.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-glass border border-blue-500/30 rounded-3xl p-8 md:p-12"
          >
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
                    className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-blue-400 focus:outline-none"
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
                    className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-blue-400 focus:outline-none"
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
                  className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-blue-400 focus:outline-none"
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
                    className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-blue-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-3 text-light">Téléphone</label>
                  <input
                    type="tel"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleInputChange}
                    className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-blue-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-3 text-light">Cas d'usage envisagé</label>
                <select
                  name="useCase"
                  value={formData.useCase}
                  onChange={handleInputChange}
                  className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-blue-400 focus:outline-none"
                >
                  <option value="">Sélectionnez...</option>
                  <option value="chatbot">Chatbot / Assistant IA</option>
                  <option value="analyse">Analyse de données / BI</option>
                  <option value="contenu">Génération de contenu</option>
                  <option value="image">IA générative (images/vidéo)</option>
                  <option value="ocr">OCR / Extraction de données</option>
                  <option value="automatisation">Automatisation de processus</option>
                  <option value="autre">Autre / Je ne sais pas encore</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-3 text-light">Décrivez votre projet *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={5}
                  placeholder="Quel problème souhaitez-vous résoudre avec l'IA ? Quels sont vos objectifs ?"
                  required
                  className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light resize-none focus:border-blue-400 focus:outline-none"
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
                  par l'équipe IMP au sujet de mon projet IA. *
                </label>
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.02, boxShadow: '0 0 30px rgba(59, 130, 246, 0.5)' }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                className={`w-full font-bold px-8 py-5 rounded-full text-lg transition-all duration-300 ${
                  isSubmitting
                    ? 'bg-gray-500 text-gray-300 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                }`}
              >
                {isSubmitting ? '⏳ Envoi en cours...' : '🚀 Lancer Mon Projet IA'}
              </motion.button>

              <p className="text-center text-xs text-light/50">
                Réponse sous 24h • POC possible • Premier échange gratuit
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
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-purple-900/90 z-10"></div>
            <div className="relative z-20 p-12 md:p-16 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-title text-3xl md:text-4xl font-bold mb-6">
                  Prêt à Adopter l'IA ?
                </h2>
                <p className="font-body text-lg text-light/90 mb-8 max-w-2xl mx-auto">
                  Ne restez pas en arrière. Transformez votre entreprise dès aujourd'hui 
                  avec l'intelligence artificielle.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="tel:+33123456789"
                    className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold px-8 py-4 rounded-full text-lg inline-block"
                  >
                    📞 01 23 45 67 89
                  </a>
                  <a
                    href="mailto:ia@agence-imp.com"
                    className="bg-transparent border-2 border-blue-400 text-blue-400 font-bold px-8 py-4 rounded-full text-lg inline-block hover:bg-blue-400/10"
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

export default IntelligenceArtificielle