import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import PaperPlane from '../components/PaperPlane'

const Developpement = () => {
  const navigate = useNavigate()
  
  const [activeTab, setActiveTab] = useState('web')
  const [selectedTech, setSelectedTech] = useState(null)
  const [openFaq, setOpenFaq] = useState(null)
  const [flippedCards, setFlippedCards] = useState([])
  
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    entreprise: '',
    telephone: '',
    typeProjet: '',
    technologies: '',
    budget: '',
    delai: '',
    message: '',
    rgpd: false
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState({ type: '', text: '' })
  
  useEffect(() => { window.scrollTo(0, 0) }, [])

  // Animation simple et fluide
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 }
  }

  const stats = [
    { number: '30+', label: 'Projets Livrés' },
    { number: '99.5%', label: 'Uptime Garanti' },
    { number: '3 ans', label: 'D\'Expertise Dev' },
    { number: '20+', label: 'Technologies Maîtrisées' },
  ]

  const technologies = {
    web: [
      { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', level: 'Expert', description: 'Applications web modernes et performantes', color: 'from-cyan-500 to-blue-500' },
      { name: 'Vue.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg', level: 'Expert', description: 'Framework progressif et flexible', color: 'from-green-500 to-emerald-500' },
      { name: 'Next.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg', level: 'Expert', description: 'SSR et génération statique avancée', color: 'from-gray-700 to-black' },
      { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', level: 'Expert', description: 'Backend JavaScript performant', color: 'from-green-600 to-green-400' },
      { name: 'PHP/Laravel', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg', level: 'Expert', description: 'Applications robustes et évolutives', color: 'from-purple-600 to-pink-500' },
      { name: 'Python/Django', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg', level: 'Avancé', description: 'Applications complexes et IA', color: 'from-blue-600 to-yellow-400' },
    ],
    mobile: [
      { name: 'React Native', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', level: 'Expert', description: 'Apps iOS & Android natives', color: 'from-blue-500 to-cyan-400' },
      { name: 'Flutter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg', level: 'Avancé', description: 'UI magnifiques multiplateformes', color: 'from-blue-400 to-sky-300' },
      { name: 'Swift', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg', level: 'Avancé', description: 'Applications iOS natives', color: 'from-orange-500 to-pink-500' },
      { name: 'Kotlin', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg', level: 'Avancé', description: 'Applications Android modernes', color: 'from-purple-600 to-indigo-500' },
    ],
    cloud: [
      { name: 'AWS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', level: 'Expert', description: 'Infrastructure cloud complète', color: 'from-orange-500 to-yellow-400' },
      { name: 'Azure', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg', level: 'Avancé', description: 'Solutions Microsoft Cloud', color: 'from-blue-600 to-blue-400' },
      { name: 'Google Cloud', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg', level: 'Avancé', description: 'Services Google innovants', color: 'from-red-500 to-yellow-400' },
      { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', level: 'Expert', description: 'Conteneurisation apps', color: 'from-blue-500 to-cyan-500' },
      { name: 'Kubernetes', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg', level: 'Avancé', description: 'Orchestration containers', color: 'from-blue-600 to-purple-500' },
    ],
    database: [
      { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', level: 'Expert', description: 'Base de données relationnelle', color: 'from-blue-700 to-blue-500' },
      { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', level: 'Expert', description: 'Base NoSQL flexible', color: 'from-green-600 to-green-400' },
      { name: 'Redis', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg', level: 'Expert', description: 'Cache et temps réel', color: 'from-red-600 to-red-400' },
      { name: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', level: 'Expert', description: 'SGBD populaire et fiable', color: 'from-blue-500 to-cyan-400' },
    ]
  }

  const services = [
    { id: 'web-app', icon: '💻', title: 'Applications Web', description: 'Développement d\'applications web modernes, rapides et sécurisées avec les dernières technologies front-end et back-end.', features: ['SPA React/Vue', 'API RESTful', 'Dashboard admin', 'Authentification sécurisée'], price: 'À partir de 5 000€', duration: '4-12 semaines', color: 'from-blue-500 to-cyan-500' },
    { id: 'mobile-app', icon: '📱', title: 'Applications Mobile', description: 'Création d\'apps iOS et Android natives ou hybrides pour toucher votre audience mobile avec une expérience optimale.', features: ['iOS & Android', 'UI native', 'Push notifications', 'Offline mode'], price: 'À partir de 8 000€', duration: '6-16 semaines', color: 'from-purple-500 to-pink-500' },
    { id: 'ecommerce', icon: '🛒', title: 'E-commerce', description: 'Boutiques en ligne performantes avec gestion des stocks, paiements sécurisés et analytics avancées.', features: ['Shopify/WooCommerce', 'Paiement sécurisé', 'Gestion stock', 'Marketing auto'], price: 'À partir de 6 000€', duration: '6-10 semaines', color: 'from-green-500 to-emerald-500' },
    { id: 'saas', icon: '☁️', title: 'Plateforme SaaS', description: 'Solutions SaaS complètes avec gestion multi-utilisateurs, abonnements, facturation automatique et scalabilité.', features: ['Multi-tenant', 'Abonnements', 'Analytics', 'API publique'], price: 'À partir de 15 000€', duration: '12-24 semaines', color: 'from-orange-500 to-red-500' },
    { id: 'api', icon: '🔌', title: 'API & Backend', description: 'Développement d\'APIs robustes, documentées et scalables pour alimenter vos applications et intégrations.', features: ['REST/GraphQL', 'Documentation', 'Authentification', 'Rate limiting'], price: 'À partir de 4 000€', duration: '3-8 semaines', color: 'from-yellow-500 to-amber-500' },
    { id: 'maintenance', icon: '🔧', title: 'Maintenance & Support', description: 'Support technique continu, mises à jour de sécurité, optimisations et évolutions de vos applications existantes.', features: ['Monitoring 24/7', 'Mises à jour', 'Bug fixes', 'Support prioritaire'], price: 'À partir de 500€/mois', duration: 'Continu', color: 'from-indigo-500 to-purple-500' },
  ]

  const processSteps = [
    { number: '01', title: 'Analyse & Cadrage', description: 'Atelier de cadrage approfondi pour comprendre vos besoins métier, définir le scope fonctionnel, l\'architecture technique et établir un cahier des charges précis.', duration: '1-2 semaines', icon: '📋', activities: ['Workshop fonctionnel', 'Spécifications techniques', 'User stories', 'Architecture système'] },
    { number: '02', title: 'Design & Prototypage', description: 'Création des wireframes, maquettes UI/UX et prototypes interactifs pour valider l\'expérience utilisateur avant le développement.', duration: '1-3 semaines', icon: '🎨', activities: ['Wireframes', 'Design UI/UX', 'Prototype cliquable', 'Validation design'] },
    { number: '03', title: 'Développement Agile', description: 'Développement en sprints de 2 semaines avec démos régulières, tests automatisés et intégration continue pour un code de qualité.', duration: '4-20 semaines', icon: '⚡', activities: ['Sprints 2 semaines', 'Code review', 'Tests automatisés', 'Démos régulières'] },
    { number: '04', title: 'Tests & QA', description: 'Phase de tests approfondis : tests fonctionnels, tests de charge, tests de sécurité et validation sur tous les environnements.', duration: '1-2 semaines', icon: '🧪', activities: ['Tests fonctionnels', 'Tests charge', 'Tests sécurité', 'Correction bugs'] },
    { number: '05', title: 'Déploiement & Go Live', description: 'Mise en production progressive avec monitoring en temps réel, formation des équipes et documentation technique complète.', duration: '1 semaine', icon: '🚀', activities: ['Déploiement prod', 'Formation équipe', 'Documentation', 'Monitoring actif'] },
    { number: '06', title: 'Support & Évolution', description: 'Garantie et support post-lancement avec correctifs rapides, optimisations continues et développement de nouvelles fonctionnalités.', duration: 'En continu', icon: '📊', activities: ['Support technique', 'Mises à jour', 'Optimisations', 'Nouvelles features'] },
  ]

  const caseStudies = [
    { id: 1, title: 'FinanceFlow - Plateforme SaaS', category: 'Application Web SaaS', client: 'Startup FinTech', description: 'Plateforme de gestion financière en temps réel pour PME avec tableau de bord analytique avancé.', tech: ['React', 'Node.js', 'PostgreSQL', 'AWS'], results: { metric1: '10K utilisateurs en 6 mois', metric2: '99.9% uptime', metric3: '2M€ levée après lancement' }, duration: '4 mois', color: 'from-blue-500 to-cyan-500' },
    { id: 2, title: 'ShopLocal - Marketplace', category: 'E-commerce Multi-vendeurs', client: 'Commerce local', description: 'Marketplace connectant artisans locaux et consommateurs avec système de commande et livraison.', tech: ['Next.js', 'Stripe', 'MongoDB', 'Redis'], results: { metric1: '500+ vendeurs actifs', metric2: '+300% GMV en 1 an', metric3: '4.8★ store rating' }, duration: '6 mois', color: 'from-green-500 to-emerald-500' },
    { id: 3, title: 'FitTrack - App Mobile', category: 'Application Mobile', client: 'Startup Fitness', description: 'Application de coaching sportif avec suivi GPS, plans d\'entraînement personnalisés et communauté.', tech: ['React Native', 'Firebase', 'Python', 'ML'], results: { metric1: '100K+ téléchargements', metric2: '4.7★ app stores', metric3: '40% retention M1' }, duration: '5 mois', color: 'from-purple-500 to-pink-500' },
    { id: 4, title: 'DataViz Pro - Dashboard BI', category: 'Analytics & Dashboard', client: 'Entreprise Data', description: 'Dashboard business intelligence temps réel avec visualisations interactives et exports automatiques.', tech: ['Vue.js', 'D3.js', 'Python', 'BigQuery'], results: { metric1: '50M+ data points', metric2: '<100ms latency', metric3: '90% temps gagné' }, duration: '3 mois', color: 'from-orange-500 to-red-500' },
  ]

  const methodologies = [
    { name: 'Agile/Scrum', icon: '🔄', description: 'Sprints de 2 semaines avec démos régulières et adaptation continue aux besoins' },
    { name: 'CI/CD', icon: '🚀', description: 'Intégration et déploiement continus pour des mises à jour rapides et fiables' },
    { name: 'Test-Driven', icon: '🧪', description: 'Tests automatisés systématiques pour garantir la qualité et la stabilité du code' },
    { name: 'Code Review', icon: '👀', description: 'Revue de code en pair programming pour maintenir les standards de qualité' },
    { name: 'DevOps', icon: '⚙️', description: 'Automatisation des déploiements et monitoring proactif de la production' },
    { name: 'Documentation', icon: '📚', description: 'Documentation technique complète et à jour pour faciliter la maintenance' },
  ]

  const faqs = [
    { question: 'Combien de temps prend le développement d\'une application ?', answer: 'Cela dépend de la complexité : une application web simple peut être livrée en 4-6 semaines, une application complexe avec backend avancé prend 3-6 mois. Une app mobile native nécessite 4-8 mois. Nous travaillons en sprints agiles avec des démos toutes les 2 semaines pour ajuster en continu.' },
    { question: 'Quelles technologies utilisez-vous ?', answer: 'Nous maîtrisons + de 50 technologies modernes. Pour le web : React, Vue.js, Next.js, Node.js, PHP/Laravel, Python/Django. Mobile : React Native, Flutter. Cloud : AWS, Azure, GCP. Bases de données : PostgreSQL, MongoDB, Redis. Nous choisissons la stack optimale selon vos contraintes et objectifs.' },
    { question: 'Proposez-vous de la maintenance après le lancement ?', answer: 'Oui ! Nous proposons des contrats de maintenance de 500€/mois à 5000€/mois selon la complexité. Cela inclut : monitoring 24/7, correctifs bugs, mises à jour de sécurité, backups, support technique et optimisations. Nous garantissons un temps de réponse < 4h pour les incidents critiques.' },
    { question: 'Puis-je récupérer le code source ?', answer: 'Absolument ! Vous êtes propriétaire à 100% du code source, des designs et de toute la propriété intellectuelle développée. Nous livrons le code propre, commenté, documenté et hébergé sur votre propre repository Git. Vous n\'avez aucune dépendance envers nous après livraison.' },
    { question: 'Comment gérez-vous les changements en cours de projet ?', answer: 'Nous travaillons en méthode Agile avec des sprints de 2 semaines. Les changements de scope sont possibles entre les sprints. Nous vous fournissons un devis d\'impact (temps/coût) avant toute modification. Pour les petits ajustements, ils sont souvent absorbés dans le sprint en cours sans surcoût.' },
    { question: 'Faites-vous aussi le design ou juste le développement ?', answer: 'Nous faisons les deux ! Nous avons une équipe de designers UI/UX qui créent les maquettes avant développement. Si vous avez déjà des designs, nous pouvons aussi développer à partir de vos maquettes. Nous proposons aussi des audits UX sur des applications existantes.' },
  ]

  const guarantees = [
    { icon: '✅', title: 'Code de Qualité', description: 'Standards industriels, tests automatisés, documentation complète' },
    { icon: '🔒', title: 'Sécurité Renforcée', description: 'Chiffrement, authentification robuste, audits de sécurité' },
    { icon: '⚡', title: 'Performance Optimale', description: 'Temps de chargement < 2s, optimisation continue, CDN' },
    { icon: '📱', title: 'Responsive Design', description: 'Compatible tous devices : desktop, tablette, mobile' },
    { icon: '♿', title: 'Accessibilité', description: 'Normes WCAG 2.1, navigation clavier, lecteurs d\'écran' },
    { icon: '🌐', title: 'SEO-Friendly', description: 'Indexation optimale, performance web, métadonnées' },
  ]

  const handleFlipCard = (id) => {
    setFlippedCards(prev => prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id])
  }

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage({ type: '', text: '' })

    try {
      const response = await fetch('https://agenceimperial.fr/backend/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, service: 'Développement' })
      })

      const result = await response.json()

      if (result.success) {
        setSubmitMessage({ type: 'success', text: '✅ Parfait ! Votre demande a été envoyée. Un développeur vous contactera sous 24h !' })
        setFormData({ nom: '', prenom: '', email: '', entreprise: '', telephone: '', typeProjet: '', technologies: '', budget: '', delai: '', message: '', rgpd: false })
      } else {
        setSubmitMessage({ type: 'error', text: `❌ Erreur : ${result.message || 'Veuillez réessayer.'}` })
      }
    } catch (error) {
      setSubmitMessage({ type: 'error', text: '❌ Erreur de connexion.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-dark text-light min-h-screen overflow-hidden">
      <PaperPlane />
      
      <motion.button onClick={() => navigate('/')} className="fixed top-32 left-8 z-50 flex items-center space-x-2 text-light/70 hover:text-primary transition-colors" whileHover={{ x: -5 }} aria-label="Retour à l'accueil">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        <span>Retour</span>
      </motion.button>

      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-32 pb-20" id="hero">
        <img src="/images/dev-hero.webp" alt="Développement" className="absolute inset-0 w-full h-full object-cover z-0 opacity-20" width="1920" height="1080" />
        <motion.div className="absolute inset-0 z-0" animate={{ background: ['linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(16, 185, 129, 0.2) 100%)', 'linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%)'] }} transition={{ duration: 8, repeat: Infinity, repeatType: 'reverse' }} />
        
        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
          <motion.div {...fadeInUp}>
            <h1 className="font-title text-5xl md:text-7xl font-bold mb-6">
              Développement <span className="text-gradient bg-gradient-to-r from-blue-400 via-cyan-400 to-green-400 bg-clip-text">Sur-Mesure</span>
            </h1>
            <p className="font-body text-xl md:text-2xl text-light/80 mb-8 max-w-3xl mx-auto">
              Applications web, mobile et SaaS performantes développées avec les technologies les plus modernes.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {['React', 'Node.js', 'React Native', 'AWS', 'PostgreSQL', 'Python'].map((tech) => (
                <span key={tech} className="px-4 py-2 bg-glass border border-primary/30 rounded-full text-sm font-semibold">{tech}</span>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#services" className="bg-gradient-to-r from-blue-500 to-green-600 text-white font-bold px-8 py-4 rounded-full text-lg">Découvrir nos Services</a>
              <a href="#case-studies" className="bg-transparent border-2 border-blue-400 text-blue-400 font-bold px-8 py-4 rounded-full text-lg hover:bg-blue-400/10">Voir nos Projets</a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-b from-dark to-dark/95">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }} className="text-center">
                <div className="font-title text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400 mb-2">{stat.number}</div>
                <div className="font-body text-sm text-light/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">Expertise <span className="text-gradient">Technique Complète</span></h2>
              <p className="font-body text-lg text-light/80 mb-6">Nous développons des applications web et mobile pour des startups, PME et grands groupes.</p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="text-3xl">⚡</div>
                  <div><h3 className="font-title text-xl font-bold mb-2">Performance & Scalabilité</h3><p className="text-light/70 text-sm">Applications optimisées capables de gérer des millions d'utilisateurs.</p></div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="text-3xl">🔒</div>
                  <div><h3 className="font-title text-xl font-bold mb-2">Sécurité de Niveau Bancaire</h3><p className="text-light/70 text-sm">Chiffrement, authentification robuste et conformité RGPD.</p></div>
                </div>
              </div>
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
              <img src="/images/dev-expertise.webp" alt="Expertise" className="w-full h-auto rounded-2xl border-2 border-primary/20" width="800" height="600" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stack Techno */}
      <section className="py-24 bg-gradient-to-b from-dark/95 to-dark">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-12" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">Notre <span className="text-gradient">Stack Technologique</span></h2>
          </motion.div>

          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            {Object.keys(technologies).map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`px-6 py-3 rounded-full font-semibold transition-all ${activeTab === tab ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white' : 'bg-glass border border-primary/20 text-light/70'}`}>
                {tab === 'web' && '🌐 Web'}{tab === 'mobile' && '📱 Mobile'}{tab === 'cloud' && '☁️ Cloud'}{tab === 'database' && '🗄️ Database'}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technologies[activeTab].map((tech, i) => (
              <motion.div key={tech.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}>
                <div className={`bg-gradient-to-br ${tech.color} p-[2px] rounded-2xl h-full`}>
                  <div className="bg-dark rounded-2xl p-6 h-full">
                    <img src={tech.logo} alt={tech.name} className="w-16 h-16 mb-4 object-contain mx-auto" width="64" height="64" />
                    <h3 className="font-title text-xl font-bold mb-2">{tech.name}</h3>
                    <span className="inline-block text-xs px-3 py-1 bg-primary/20 text-primary rounded-full mb-3">{tech.level}</span>
                    <p className="font-body text-sm text-light/70">{tech.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">Nos <span className="text-gradient">Services</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div key={service.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}>
                <div className={`bg-gradient-to-br ${service.color} p-[2px] rounded-2xl h-full`}>
                  <div className="bg-dark rounded-2xl p-8 h-full">
                    <div className="text-5xl mb-4">{service.icon}</div>
                    <h3 className="font-title text-xl font-bold mb-3">{service.title}</h3>
                    <p className="font-body text-sm text-light/70 mb-4">{service.description}</p>
                    <div className="space-y-2 mb-4">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          <span className="text-xs text-light/60">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-light/10 pt-4 mt-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-light/50">Durée</span>
                        <span className="text-sm font-semibold text-primary">{service.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

     {/* Case Studies - VERSION MOBILE CORRIGÉE */}
<section id="case-studies" className="py-24 bg-gradient-to-b from-dark/95 to-dark">
  <div className="max-w-7xl mx-auto px-4">
    <motion.div className="text-center mb-16" {...fadeInUp}>
      <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
        Projets <span className="text-gradient">Réalisés</span>
      </h2>
      <p className="text-sm text-blue-400">💡 Cliquez sur une carte pour voir les détails</p>
    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {caseStudies.map((project, i) => (
        <motion.div 
          key={project.id} 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ delay: i * 0.1, duration: 0.5 }} 
          className="h-96 cursor-pointer" 
          onClick={() => handleFlipCard(project.id)}
        >
          <motion.div 
            className="relative w-full h-full" 
            style={{ 
              transformStyle: 'preserve-3d',
              perspective: '1000px'
            }}
          >
            {/* ✅ RECTO - Informations principales */}
            <motion.div
              animate={{ 
                rotateY: flippedCards.includes(project.id) ? 180 : 0,
                opacity: flippedCards.includes(project.id) ? 0 : 1 
              }}
              transition={{ duration: 0.6 }}
              className={`absolute inset-0 bg-gradient-to-br ${project.color} bg-opacity-20 border border-primary/30 rounded-2xl p-8`} 
              style={{ 
                backfaceVisibility: 'hidden', 
                WebkitBackfaceVisibility: 'hidden',
                pointerEvents: flippedCards.includes(project.id) ? 'none' : 'auto'
              }}
            >
              <span className="text-xs text-primary font-semibold bg-primary/10 px-3 py-1 rounded-full">
                {project.category}
              </span>
              <h3 className="font-title text-2xl font-bold mt-4 mb-3">{project.title}</h3>
              <p className="text-sm text-light/70 mb-6">{project.description}</p>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">
                    {project.results.metric1.split(' ')[0]}
                  </div>
                  <div className="text-xs text-light/60">
                    {project.results.metric1.split(' ').slice(1).join(' ')}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">
                    {project.results.metric2.split(' ')[0]}
                  </div>
                  <div className="text-xs text-light/60">
                    {project.results.metric2.split(' ').slice(1).join(' ')}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">
                    {project.results.metric3.split(' ')[0]}
                  </div>
                  <div className="text-xs text-light/60">
                    {project.results.metric3.split(' ').slice(1).join(' ')}
                  </div>
                </div>
              </div>
              
              <div className="text-sm text-blue-400 text-center">
                Cliquer pour voir les détails →
              </div>
            </motion.div>

            {/* ✅ VERSO - Détails techniques */}
            <motion.div
              animate={{ 
                rotateY: flippedCards.includes(project.id) ? 0 : -180,
                opacity: flippedCards.includes(project.id) ? 1 : 0
              }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 bg-glass border border-blue-500/50 rounded-2xl p-8 overflow-y-auto" 
              style={{ 
                backfaceVisibility: 'hidden', 
                WebkitBackfaceVisibility: 'hidden',
                pointerEvents: flippedCards.includes(project.id) ? 'auto' : 'none'
              }}
            >
              <h3 className="font-title text-xl font-bold mb-4">{project.title}</h3>
              
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-primary font-semibold mb-2">⏱ Durée</p>
                  <p className="text-sm text-light/70">{project.duration}</p>
                </div>
                
                <div>
                  <p className="text-xs text-primary font-semibold mb-2">🛠 Technologies</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, idx) => (
                      <span key={idx} className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <p className="text-xs text-primary font-semibold mb-2">📊 Résultats</p>
                  <ul className="space-y-2">
                    {Object.values(project.results).map((result, idx) => (
                      <li key={idx} className="text-sm text-light/70 flex gap-2">
                        <span className="text-green-400">✓</span>{result}
                      </li>
                    ))}
                  </ul>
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

      {/* Processus */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">Notre <span className="text-gradient">Processus</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }} className="bg-glass border border-primary/20 rounded-2xl p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-5xl">{step.icon}</div>
                  <div className="text-3xl font-bold text-primary/30">{step.number}</div>
                </div>
                <h3 className="font-title text-xl font-bold mb-3">{step.title}</h3>
                <p className="font-body text-sm text-light/70 mb-4">{step.description}</p>
                <div className="border-t border-light/10 pt-4 mt-4">
                  <p className="text-xs text-light/50 mb-3">Activités clés :</p>
                  <div className="space-y-2">
                    {step.activities.map((activity, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5" />
                        <span className="text-xs text-light/60">{activity}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <span className="inline-block text-xs text-primary font-semibold bg-primary/10 px-4 py-2 rounded-full mt-4">⏱ {step.duration}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Méthodologies */}
      <section className="py-24 bg-gradient-to-b from-dark/95 to-dark">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-12" {...fadeInUp}>
            <h2 className="font-title text-3xl md:text-4xl font-bold mb-4">Nos <span className="text-gradient">Méthodologies</span></h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {methodologies.map((method, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }} className="bg-glass border border-primary/20 rounded-xl p-6 text-center">
                <div className="text-5xl mb-4">{method.icon}</div>
                <h4 className="font-title text-lg font-bold mb-2">{method.name}</h4>
                <p className="text-sm text-light/70">{method.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Garanties */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-12" {...fadeInUp}>
            <h2 className="font-title text-3xl md:text-4xl font-bold mb-4">Nos <span className="text-gradient">Garanties</span></h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guarantees.map((guarantee, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }} className="bg-glass border border-primary/20 rounded-xl p-6 text-center">
                <div className="text-4xl mb-3">{guarantee.icon}</div>
                <h4 className="font-title text-lg font-bold mb-2">{guarantee.title}</h4>
                <p className="text-sm text-light/70">{guarantee.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-gradient-to-b from-dark/95 to-dark">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">Questions <span className="text-gradient">Fréquentes</span></h2>
          </motion.div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05, duration: 0.5 }} className="bg-glass border border-primary/20 rounded-xl overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full p-6 text-left flex items-center justify-between hover:bg-primary/5" aria-label={`Toggle ${faq.question}`}>
                  <span className="font-title text-lg font-bold pr-4">{faq.question}</span>
                  <span className="text-2xl text-blue-400">{openFaq === i ? '▲' : '▼'}</span>
                </button>
                {openFaq === i && <div className="p-6 pt-0 font-body text-light/70">{faq.answer}</div>}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulaire */}
      <section id="contact" className="py-24 bg-gradient-to-br from-blue-500/10 via-dark to-green-500/10">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div className="text-center mb-12" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">Lancez Votre <span className="text-gradient">Projet Dev</span></h2>
          </motion.div>
          <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="bg-glass border border-blue-500/30 rounded-3xl p-8 md:p-12">
            {submitMessage.text && (
              <div className={`mb-6 p-4 rounded-xl border-2 ${submitMessage.type === 'success' ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
                <p className="text-center font-semibold">{submitMessage.text}</p>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div><label className="block text-sm font-semibold mb-3 text-light">Nom *</label><input type="text" name="nom" value={formData.nom} onChange={handleInputChange} required className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-blue-400 focus:outline-none" /></div>
                <div><label className="block text-sm font-semibold mb-3 text-light">Prénom *</label><input type="text" name="prenom" value={formData.prenom} onChange={handleInputChange} required className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-blue-400 focus:outline-none" /></div>
              </div>
              <div><label className="block text-sm font-semibold mb-3 text-light">Email *</label><input type="email" name="email" value={formData.email} onChange={handleInputChange} required className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-blue-400 focus:outline-none" /></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div><label className="block text-sm font-semibold mb-3 text-light">Entreprise *</label><input type="text" name="entreprise" value={formData.entreprise} onChange={handleInputChange} required className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-blue-400 focus:outline-none" /></div>
                <div><label className="block text-sm font-semibold mb-3 text-light">Téléphone</label><input type="tel" name="telephone" value={formData.telephone} onChange={handleInputChange} className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-blue-400 focus:outline-none" /></div>
              </div>
              <div><label className="block text-sm font-semibold mb-3 text-light">Type de projet</label><select name="typeProjet" value={formData.typeProjet} onChange={handleInputChange} className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-blue-400 focus:outline-none"><option value="">Sélectionnez...</option><option value="web-app">Application Web</option><option value="mobile-app">Application Mobile</option><option value="ecommerce">E-commerce</option><option value="saas">Plateforme SaaS</option><option value="api">API / Backend</option><option value="maintenance">Maintenance</option></select></div>
              <div><label className="block text-sm font-semibold mb-3 text-light">Message *</label><textarea name="message" value={formData.message} onChange={handleInputChange} rows={6} required className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light resize-none focus:border-blue-400 focus:outline-none" /></div>
              <div className="flex items-start gap-3"><input type="checkbox" name="rgpd" checked={formData.rgpd} onChange={handleInputChange} required className="mt-1" id="rgpd" /><label htmlFor="rgpd" className="text-sm text-light/70">J'accepte que mes données soient utilisées pour être recontacté. *</label></div>
              <button type="submit" disabled={isSubmitting} className={`w-full font-bold px-8 py-5 rounded-full text-lg ${isSubmitting ? 'bg-gray-500 text-gray-300 cursor-not-allowed' : 'bg-gradient-to-r from-blue-500 to-green-600 text-white'}`}>{isSubmitting ? '⏳ Envoi...' : '🚀 Lancer Mon Projet'}</button>
            </form>
          </motion.div>
        </div>
      </section>

    </div>
  )
}

export default Developpement