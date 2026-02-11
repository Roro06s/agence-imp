import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import PaperPlane from '../components/PaperPlane'

const AuditStrategie = () => {
  const navigate = useNavigate()
  
  const [activeAudit, setActiveAudit] = useState('digital')
  const [openFaq, setOpenFaq] = useState(null)
  const [flippedCards, setFlippedCards] = useState([])
  
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    entreprise: '',
    telephone: '',
    typeAudit: '',
    secteur: '',
    taille: '',
    objectifs: '',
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
    { number: '150+', label: 'Audits Réalisés' },
    { number: '94%', label: 'Recommandations Appliquées' },
    { number: '+38%', label: 'CA Moyen Augmentation' },
    { number: '72h', label: 'Délai Livraison Rapport' },
  ]

  const auditTypes = {
    digital: [
      { 
        name: 'Audit SEO Complet', 
        icon: '🔍', 
        description: 'Analyse technique, contenu et popularité pour améliorer votre visibilité Google',
        duration: '3-5 jours',
        includes: ['Audit technique', 'Analyse mots-clés', 'Backlinks', 'Concurrence', 'Roadmap SEO'],
        color: 'from-blue-500 to-cyan-500'
      },
      { 
        name: 'Audit UX/UI', 
        icon: '🎨', 
        description: 'Évaluation de l\'expérience utilisateur et interface pour optimiser les conversions',
        duration: '2-4 jours',
        includes: ['Tests utilisateurs', 'Heatmaps', 'Parcours client', 'Recommandations design', 'Maquettes'],
        color: 'from-purple-500 to-pink-500'
      },
      { 
        name: 'Audit Performance Web', 
        icon: '⚡', 
        description: 'Analyse vitesse, Core Web Vitals et optimisation technique du site',
        duration: '2-3 jours',
        includes: ['Temps chargement', 'Core Web Vitals', 'Analyse code', 'CDN/Cache', 'Plan optimisation'],
        color: 'from-green-500 to-emerald-500'
      },
      { 
        name: 'Audit E-réputation', 
        icon: '💬', 
        description: 'Analyse de votre réputation en ligne et stratégie de gestion d\'image',
        duration: '3-4 jours',
        includes: ['Monitoring mentions', 'Avis clients', 'Réseaux sociaux', 'Concurrence', 'Plan action'],
        color: 'from-orange-500 to-red-500'
      },
    ],
    business: [
      { 
        name: 'Audit Stratégique', 
        icon: '🎯', 
        description: 'Analyse approfondie de votre positionnement, marché et axes de croissance',
        duration: '1-2 semaines',
        includes: ['Analyse SWOT', 'Étude marché', 'Concurrence', 'Business model', 'Stratégie 3 ans'],
        color: 'from-indigo-500 to-purple-500'
      },
      { 
        name: 'Audit Marketing', 
        icon: '📊', 
        description: 'Évaluation de vos actions marketing et ROI pour optimiser vos investissements',
        duration: '1 semaine',
        includes: ['Analyse campagnes', 'ROI/ROAS', 'Parcours client', 'Funnel conversion', 'Plan action'],
        color: 'from-pink-500 to-rose-500'
      },
      { 
        name: 'Audit Commercial', 
        icon: '💼', 
        description: 'Diagnostic de votre processus de vente et organisation commerciale',
        duration: '1 semaine',
        includes: ['Process vente', 'CRM', 'KPIs', 'Formation équipe', 'Optimisation tunnel'],
        color: 'from-yellow-500 to-amber-500'
      },
      { 
        name: 'Audit Financier Express', 
        icon: '💰', 
        description: 'Analyse de votre santé financière et optimisation de la rentabilité',
        duration: '3-5 jours',
        includes: ['Analyse comptable', 'Cash flow', 'Rentabilité', 'Coûts', 'Recommandations'],
        color: 'from-green-600 to-teal-500'
      },
    ],
    tech: [
      { 
        name: 'Audit Sécurité IT', 
        icon: '🔒', 
        description: 'Test de pénétration et audit de sécurité de vos systèmes informatiques',
        duration: '1 semaine',
        includes: ['Pentest', 'Vulnérabilités', 'RGPD', 'Politique sécurité', 'Plan correction'],
        color: 'from-red-500 to-orange-500'
      },
      { 
        name: 'Audit Infrastructure', 
        icon: '🖥️', 
        description: 'Analyse de votre architecture IT et recommandations d\'optimisation',
        duration: '5-7 jours',
        includes: ['Serveurs', 'Cloud', 'Backup', 'Scalabilité', 'Coûts infra'],
        color: 'from-blue-600 to-indigo-500'
      },
      { 
        name: 'Audit Code Source', 
        icon: '💻', 
        description: 'Review qualité du code, dette technique et préconisations d\'amélioration',
        duration: '3-5 jours',
        includes: ['Code review', 'Dette technique', 'Tests', 'Documentation', 'Refactoring'],
        color: 'from-cyan-500 to-blue-400'
      },
      { 
        name: 'Audit RGPD', 
        icon: '📋', 
        description: 'Vérification conformité RGPD et mise en conformité données personnelles',
        duration: '1 semaine',
        includes: ['Conformité RGPD', 'Registre traitements', 'DPO', 'Politique', 'Formation'],
        color: 'from-purple-600 to-pink-500'
      },
    ]
  }

  const processSteps = [
    { number: '01', title: 'Prise de Contact & Brief', description: 'Premier échange pour comprendre votre contexte, vos enjeux business et définir précisément le périmètre de l\'audit à réaliser.', duration: '1 jour', icon: '📞', deliverable: 'Questionnaire de cadrage' },
    { number: '02', title: 'Collecte de Données', description: 'Récupération de tous les éléments nécessaires : accès analytics, outils, documents financiers, process internes selon le type d\'audit.', duration: '2-3 jours', icon: '📥', deliverable: 'Checklist données collectées' },
    { number: '03', title: 'Analyse Approfondie', description: 'Phase d\'analyse détaillée avec nos experts : diagnostic complet, identification des points forts, faiblesses et opportunités d\'amélioration.', duration: '3-7 jours', icon: '🔬', deliverable: 'Matrice SWOT détaillée' },
    { number: '04', title: 'Benchmark Concurrentiel', description: 'Étude comparative avec vos principaux concurrents pour identifier les best practices du marché et votre positionnement relatif.', duration: '2-3 jours', icon: '📊', deliverable: 'Étude benchmarking' },
    { number: '05', title: 'Élaboration Recommandations', description: 'Rédaction du rapport d\'audit complet avec recommandations actionnables, priorisées et chiffrées (ROI, impacts, quick wins).', duration: '2-4 jours', icon: '📝', deliverable: 'Rapport audit 50+ pages' },
    { number: '06', title: 'Présentation & Plan d\'Action', description: 'Restitution en présentiel ou visio avec vos équipes : présentation du rapport, échanges et co-construction du plan d\'action priorisé.', duration: '0.5 jour', icon: '🎯', deliverable: 'Roadmap 6-12 mois' },
  ]

  const benefits = [
    { icon: '🎯', title: 'Vision 360° Objective', description: 'Regard externe et neutre sur votre activité pour identifier les angles morts et opportunités cachées' },
    { icon: '💡', title: 'Décisions Éclairées', description: 'Data et analyses concrètes pour prendre les bonnes décisions stratégiques en toute confiance' },
    { icon: '📈', title: 'ROI Mesurable', description: 'Recommandations chiffrées avec impacts business quantifiés pour prioriser les actions à fort ROI' },
    { icon: '⚡', title: 'Quick Wins Identifiés', description: 'Liste des actions rapides à mettre en place pour des résultats immédiats et visibles' },
    { icon: '🎓', title: 'Transfert de Compétences', description: 'Formation de vos équipes aux bonnes pratiques identifiées pendant l\'audit' },
    { icon: '🔄', title: 'Suivi Post-Audit', description: 'Accompagnement optionnel pour la mise en œuvre des recommandations et mesure des résultats' },
  ]

  const caseStudies = [
    {
      id: 1,
      title: 'E-commerce Mode +180% CA',
      sector: 'E-commerce',
      challenge: 'Stagnation CA malgré trafic croissant, taux de conversion 0.8%',
      audit: 'Audit UX/UI + Performance + SEO',
      duration: '2 semaines',
      actions: ['Refonte tunnel de commande (-3 étapes)', 'Optimisation temps chargement (4s → 1.2s)', 'Amélioration fiches produits SEO', 'A/B testing CTA et visuels'],
      results: { metric1: '+180% CA en 6 mois', metric2: 'Taux conversion 0.8% → 2.4%', metric3: 'Trafic organique +120%', metric4: 'Panier moyen +35€' },
      testimonial: 'L\'audit a révélé des problèmes qu\'on ne soupçonnait même pas. ROI de 8x en 6 mois !',
      client: 'Marie L., CEO FashionStore',
      color: 'from-pink-500 to-rose-500'
    },
    {
      id: 2,
      title: 'SaaS B2B - Optimisation Funnel',
      sector: 'SaaS B2B',
      challenge: 'Coût acquisition élevé (CAC 800€), churn 12%/mois',
      audit: 'Audit Marketing + Commercial + Produit',
      duration: '3 semaines',
      actions: ['Refonte stratégie inbound marketing', 'Optimisation onboarding produit', 'Restructuration équipe commerciale', 'Mise en place scoring leads'],
      results: { metric1: 'CAC réduit à 320€ (-60%)', metric2: 'Churn 12% → 4.5%', metric3: 'LTV client +240%', metric4: 'MRR +85% en 8 mois' },
      testimonial: 'Cet audit a complètement transformé notre go-to-market. On scale enfin sereinement.',
      client: 'Thomas D., Founder DataFlow',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 3,
      title: 'PME Industrie - Transformation Digitale',
      sector: 'Industrie',
      challenge: 'Process manuels, faible visibilité online, prospection inefficace',
      audit: 'Audit Stratégique Digital + IT',
      duration: '3 semaines',
      actions: ['Digitalisation process internes', 'Création site vitrine + SEO', 'Automatisation prospection LinkedIn', 'Formation équipes outils digitaux'],
      results: { metric1: 'Productivité +45%', metric2: 'Leads qualifiés +200%', metric3: 'Coûts admin -30%', metric4: 'Visibilité web x10' },
      testimonial: 'On était en retard sur le digital. L\'audit nous a donné une roadmap claire et réaliste.',
      client: 'Jean-Pierre M., Dirigeant IndusTech',
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 4,
      title: 'Startup - Pivot Stratégique',
      sector: 'Tech Startup',
      challenge: 'Product-market fit non trouvé, burn rate élevé, 4 mois de runway',
      audit: 'Audit Stratégique + Business Model',
      duration: '2 semaines',
      actions: ['Repositionnement cible B2C → B2B', 'Pivot business model (freemium → SaaS)', 'Refonte pricing et packaging', 'Nouvelle stratégie acquisition'],
      results: { metric1: '1.2M€ levée après pivot', metric2: 'PMF atteint en 3 mois', metric3: 'Runway étendu 18 mois', metric4: '50 clients B2B signés' },
      testimonial: 'Cet audit nous a probablement sauvé la boîte. Le pivot était la bonne décision.',
      client: 'Sarah K., Co-founder AI Solutions',
      color: 'from-purple-500 to-pink-500'
    },
  ]

  const methodology = [
    { name: 'Approche Data-Driven', icon: '📊', description: 'Toutes nos recommandations sont basées sur des données concrètes et mesurables' },
    { name: 'Experts Sectoriels', icon: '🎓', description: 'Consultants spécialisés par secteur et par type d\'audit pour une expertise pointue' },
    { name: 'Benchmarking Poussé', icon: '🔍', description: 'Analyse comparative avec les leaders de votre marché et best practices' },
    { name: 'Recommandations Actionnables', icon: '⚡', description: 'Plan d\'action concret et priorisé, pas de théorie abstraite' },
    { name: 'Quick Wins + Long Terme', icon: '🎯', description: 'Mix de gains rapides (0-3 mois) et stratégie de fond (6-12 mois)' },
    { name: 'Accompagnement Post-Audit', icon: '🤝', description: 'Support optionnel pour la mise en œuvre et suivi des résultats' },
  ]

  const faqs = [
    { question: 'Quelle est la différence entre un audit et du conseil ?', answer: 'Un audit est un diagnostic factuel et objectif de votre situation actuelle avec recommandations concrètes. Le conseil (ou consulting) est un accompagnement plus long pour mettre en œuvre ces recommandations.' },
    { question: 'Combien de temps prend un audit ?', answer: 'Cela dépend du type d\'audit : un audit digital (SEO, UX, performance) prend 3-5 jours. Un audit stratégique ou marketing complet nécessite 1-3 semaines.' },
    { question: 'Qui réalise les audits ?', answer: 'Nos audits sont réalisés par des consultants seniors avec 10+ ans d\'expérience dans leur domaine : experts SEO certifiés, UX designers, consultants stratégiques, ingénieurs IT, etc.' },
    { question: 'Que contient le rapport d\'audit ?', answer: 'Le rapport (50-100 pages selon l\'audit) contient : (1) Diagnostic complet, (2) Benchmark concurrentiel, (3) Points forts et axes d\'amélioration, (4) Recommandations détaillées et chiffrées, (5) Roadmap priorisée sur 6-12 mois.' },
    { question: 'Proposez-vous un accompagnement après l\'audit ?', answer: 'Oui ! Nous proposons différentes formules d\'accompagnement post-audit : (1) Suivi light : 2h/mois de support (200€/mois), (2) Pilotage opérationnel : nous déployons les recommandations pour vous (sur devis).' },
    { question: 'Comment mesure-t-on le ROI d\'un audit ?', answer: 'Nous définissons des KPIs clairs dès le départ selon vos objectifs : CA, taux de conversion, trafic, leads, coûts, productivité, etc. En moyenne, nos clients constatent un ROI de 5-15x sur 6-12 mois.' },
  ]

  const garantees = [
    { icon: '✅', title: 'Rapport Détaillé Garanti', description: 'Rapport complet 50+ pages dans les délais convenus' },
    { icon: '🔒', title: 'Confidentialité Totale', description: 'NDA signé, données sécurisées et jamais partagées' },
    { icon: '💰', title: 'Satisfait ou Remboursé', description: 'Si le rapport ne répond pas au brief initial' },
    { icon: '📞', title: 'Support Inclus 30 jours', description: 'Questions post-audit pour clarifications gratuites' },
    { icon: '🎯', title: 'Recommandations Actionnables', description: 'Plan d\'action concret, pas de blabla théorique' },
    { icon: '📊', title: 'ROI Estimé', description: 'Chiffrage de l\'impact business de chaque recommandation' },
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
        body: JSON.stringify({
          nom: `${formData.prenom} ${formData.nom}`,
          email: formData.email,
          telephone: formData.telephone || '',
          entreprise: formData.entreprise || '',
          service: 'Audit & Stratégie',
          message: `${formData.message}\n\nType audit: ${formData.typeAudit}\nSecteur: ${formData.secteur}\nTaille: ${formData.taille}\nObjectifs: ${formData.objectifs}`
        })
      })

      const result = await response.json()

      if (result.success) {
        setSubmitMessage({ type: 'success', text: '✅ Parfait ! Votre demande a été envoyée.' })
        setFormData({ nom: '', prenom: '', email: '', entreprise: '', telephone: '', typeAudit: '', secteur: '', taille: '', objectifs: '', message: '', rgpd: false })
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
      
      <motion.button 
        onClick={() => navigate('/')} 
        className="fixed top-32 left-8 z-50 flex items-center space-x-2 text-light/70 hover:text-primary transition-colors"
        whileHover={{ x: -5 }}
        aria-label="Retour à l'accueil"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        <span>Retour</span>
      </motion.button>

      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-32 pb-20" id="hero">
        <img src="/images/audit-hero.webp" alt="Audit et stratégie" className="absolute inset-0 w-full h-full object-cover z-0 opacity-20" width="1920" height="1080" />
        
        <motion.div className="absolute inset-0 z-0" animate={{ background: ['linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(168, 85, 247, 0.2) 100%)', 'linear-gradient(135deg, rgba(168, 85, 247, 0.2) 0%, rgba(99, 102, 241, 0.2) 100%)'] }} transition={{ duration: 8, repeat: Infinity, repeatType: 'reverse' }} />
        
        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
          <motion.div {...fadeInUp}>
            <h1 className="font-title text-5xl md:text-7xl font-bold mb-6">
              Audit & <span className="text-gradient bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text">Stratégie</span>
            </h1>
            <p className="font-body text-xl md:text-2xl text-light/80 mb-8 max-w-3xl mx-auto">
              Diagnostic 360° de votre activité avec recommandations actionnables.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#audits" className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold px-8 py-4 rounded-full text-lg">
                Découvrir nos Audits
              </a>
              <a href="#case-studies" className="bg-transparent border-2 border-indigo-400 text-indigo-400 font-bold px-8 py-4 rounded-full text-lg hover:bg-indigo-400/10">
                Voir les Résultats
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-b from-dark to-dark/95">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div key={i} {...fadeInUp} transition={{ delay: i * 0.1 }} className="text-center">
                <div className="font-title text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400 mb-2">{stat.number}</div>
                <div className="font-body text-sm text-light/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pourquoi */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
                Pourquoi Réaliser <span className="text-gradient">un Audit ?</span>
              </h2>
              <p className="font-body text-lg text-light/80 mb-6">
                Un audit permet de prendre du recul sur votre activité et d'identifier objectivement ce qui fonctionne.
              </p>
            </motion.div>
            <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
              <img src="/images/audit-why2.webp" alt="Consultant" className="w-full h-auto rounded-2xl" width="800" height="600" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Types Audits */}
      <section id="audits" className="py-24 bg-gradient-to-b from-dark/95 to-dark">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-12" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
              Nos <span className="text-gradient">Audits Spécialisés</span>
            </h2>
          </motion.div>

          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            {Object.keys(auditTypes).map((tab) => (
              <button key={tab} onClick={() => setActiveAudit(tab)} className={`px-6 py-3 rounded-full font-semibold transition-all ${activeAudit === tab ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white' : 'bg-glass border border-primary/20 text-light/70'}`}>
                {tab === 'digital' && '💻 Digital'}
                {tab === 'business' && '💼 Business'}
                {tab === 'tech' && '🔧 Tech & IT'}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {auditTypes[activeAudit].map((audit, i) => (
              <motion.div key={audit.name} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1, duration: 0.5 }}>
                <div className={`bg-gradient-to-br ${audit.color} p-[2px] rounded-2xl h-full`}>
                  <div className="bg-dark rounded-2xl p-8 h-full">
                    <div className="text-5xl mb-4">{audit.icon}</div>
                    <h3 className="font-title text-xl font-bold mb-3">{audit.name}</h3>
                    <p className="font-body text-sm text-light/70 mb-4">{audit.description}</p>
                    <div className="space-y-2 mb-4">
                      <p className="text-xs text-light/50 mb-2">✓ Inclus :</p>
                      {audit.includes.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          <span className="text-xs text-light/60">{item}</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-light/10 pt-4 mt-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-light/50">Durée</span>
                        <span className="text-sm font-semibold text-primary">{audit.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      {/* Case Studies - VERSION MOBILE CORRIGÉE */}
<section id="case-studies" className="py-24">
  <div className="max-w-7xl mx-auto px-4">
    <motion.div className="text-center mb-16" {...fadeInUp}>
      <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
        Résultats <span className="text-gradient">Clients</span>
      </h2>
      <p className="text-sm text-indigo-400">💡 Cliquez sur une carte pour voir les détails</p>
    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {caseStudies.map((study, i) => (
        <motion.div 
          key={study.id} 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ delay: i * 0.1, duration: 0.5 }} 
          className="h-[500px] cursor-pointer" 
          onClick={() => handleFlipCard(study.id)}
        >
          <motion.div 
            className="relative w-full h-full" 
            style={{ 
              transformStyle: 'preserve-3d',
              perspective: '1000px'
            }}
          >
            {/* ✅ RECTO - Affiche les résultats (front) */}
            <motion.div
              animate={{ 
                rotateY: flippedCards.includes(study.id) ? 180 : 0,
                opacity: flippedCards.includes(study.id) ? 0 : 1 
              }}
              transition={{ duration: 0.6 }}
              className={`absolute inset-0 bg-gradient-to-br ${study.color} bg-opacity-20 border border-primary/30 rounded-2xl p-8`} 
              style={{ 
                backfaceVisibility: 'hidden', 
                WebkitBackfaceVisibility: 'hidden',
                pointerEvents: flippedCards.includes(study.id) ? 'none' : 'auto'
              }}
            >
              <div className="h-full flex flex-col">
                <span className="text-xs text-primary font-semibold bg-primary/10 px-3 py-1 rounded-full self-start mb-4">
                  {study.sector}
                </span>
                <h3 className="font-title text-2xl font-bold mb-3">{study.title}</h3>
                
                <div className="mb-4">
                  <p className="text-xs text-light/50 mb-2">🎯 Problématique</p>
                  <p className="text-sm text-light/70">{study.challenge}</p>
                </div>
                
                <div className="mb-6">
                  <p className="text-xs text-light/50 mb-2">📋 Type d'audit</p>
                  <p className="text-sm font-semibold text-primary">{study.audit}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6 mt-auto">
                  {Object.values(study.results).map((result, idx) => (
                    <div key={idx} className="text-center p-3 bg-dark/30 rounded-lg">
                      <div className="text-lg font-bold text-primary mb-1">
                        {result.split(' ')[0]}
                      </div>
                      <div className="text-xs text-light/60">
                        {result.split(' ').slice(1).join(' ')}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="text-sm text-indigo-400 text-center">
                  Cliquer pour voir les actions →
                </div>
              </div>
            </motion.div>

            {/* ✅ VERSO - Affiche les actions détaillées (back) */}
            <motion.div
              animate={{ 
                rotateY: flippedCards.includes(study.id) ? 0 : -180,
                opacity: flippedCards.includes(study.id) ? 1 : 0
              }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 bg-glass border border-indigo-500/50 rounded-2xl p-8 overflow-y-auto" 
              style={{ 
                backfaceVisibility: 'hidden', 
                WebkitBackfaceVisibility: 'hidden',
                pointerEvents: flippedCards.includes(study.id) ? 'auto' : 'none'
              }}
            >
              <h3 className="font-title text-xl font-bold mb-4">{study.title}</h3>
              
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-primary font-semibold mb-3">⚡ Actions</p>
                  <ul className="space-y-2">
                    {study.actions.map((action, idx) => (
                      <li key={idx} className="text-sm text-light/70 flex gap-2">
                        <span className="text-green-400">→</span>{action}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <p className="text-xs text-primary font-semibold mb-3">📊 Résultats</p>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.values(study.results).map((result, idx) => (
                      <div key={idx} className="p-3 bg-primary/10 rounded-lg">
                        <div className="text-sm font-bold text-primary">
                          {result.split(' ')[0]}
                        </div>
                        <div className="text-xs text-light/60">
                          {result.split(' ').slice(1).join(' ')}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="border-t border-light/10 pt-4">
                  <p className="text-xs text-light/50 mb-2">💬 Témoignage</p>
                  <p className="text-sm italic text-light/70 mb-2">"{study.testimonial}"</p>
                  <p className="text-xs text-primary">— {study.client}</p>
                </div>
              </div>

              <div className="text-xs text-indigo-400 mt-4 text-center">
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
      <section className="py-24 bg-gradient-to-b from-dark/95 to-dark">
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
                <div className="border-t border-light/10 pt-4 mt-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-light/50">Durée</span>
                    <span className="text-sm font-semibold text-primary">{step.duration}</span>
                  </div>
                  <div>
                    <span className="text-xs text-light/50">Livrable</span>
                    <p className="text-xs text-primary mt-1">✓ {step.deliverable}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bénéfices */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-12" {...fadeInUp}>
            <h2 className="font-title text-3xl md:text-4xl font-bold mb-4">Les <span className="text-gradient">Bénéfices</span></h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }} className="bg-glass border border-primary/20 rounded-xl p-6 text-center">
                <div className="text-4xl mb-3">{benefit.icon}</div>
                <h4 className="font-title text-lg font-bold mb-2">{benefit.title}</h4>
                <p className="text-sm text-light/70">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Méthodologie */}
      <section className="py-24 bg-gradient-to-b from-dark/95 to-dark">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-12" {...fadeInUp}>
            <h2 className="font-title text-3xl md:text-4xl font-bold mb-4">Notre <span className="text-gradient">Méthodologie</span></h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {methodology.map((method, i) => (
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
            {garantees.map((garantee, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }} className="bg-glass border border-primary/20 rounded-xl p-6 text-center">
                <div className="text-4xl mb-3">{garantee.icon}</div>
                <h4 className="font-title text-lg font-bold mb-2">{garantee.title}</h4>
                <p className="text-sm text-light/70">{garantee.description}</p>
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
                  <span className="text-2xl text-indigo-400">{openFaq === i ? '▲' : '▼'}</span>
                </button>
                {openFaq === i && <div className="p-6 pt-0 font-body text-light/70">{faq.answer}</div>}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulaire */}
      <section id="contact" className="py-24 bg-gradient-to-br from-indigo-500/10 via-dark to-purple-500/10">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div className="text-center mb-12" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">Demandez Votre <span className="text-gradient">Audit</span></h2>
          </motion.div>
          <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="bg-glass border border-indigo-500/30 rounded-3xl p-8 md:p-12">
            {submitMessage.text && (
              <div className={`mb-6 p-4 rounded-xl border-2 ${submitMessage.type === 'success' ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
                <p className="text-center font-semibold">{submitMessage.text}</p>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-3 text-light">Nom *</label>
                  <input type="text" name="nom" value={formData.nom} onChange={handleInputChange} required className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-indigo-400 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-3 text-light">Prénom *</label>
                  <input type="text" name="prenom" value={formData.prenom} onChange={handleInputChange} required className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-indigo-400 focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-3 text-light">Email *</label>
                <input type="email" name="email" value={formData.email} onChange={handleInputChange} required className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-indigo-400 focus:outline-none" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-3 text-light">Entreprise *</label>
                  <input type="text" name="entreprise" value={formData.entreprise} onChange={handleInputChange} required className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-indigo-400 focus:outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-3 text-light">Téléphone</label>
                  <input type="tel" name="telephone" value={formData.telephone} onChange={handleInputChange} className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-indigo-400 focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-3 text-light">Type d'audit</label>
                <select name="typeAudit" value={formData.typeAudit} onChange={handleInputChange} className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-indigo-400 focus:outline-none">
                  <option value="">Sélectionnez...</option>
                  <option value="seo">Audit SEO</option>
                  <option value="ux-ui">Audit UX/UI</option>
                  <option value="performance">Audit Performance</option>
                  <option value="strategique">Audit Stratégique</option>
                  <option value="marketing">Audit Marketing</option>
                  <option value="securite">Audit Sécurité IT</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-3 text-light">Message *</label>
                <textarea name="message" value={formData.message} onChange={handleInputChange} rows={6} required className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light resize-none focus:border-indigo-400 focus:outline-none" />
              </div>
              <div className="flex items-start gap-3">
                <input type="checkbox" name="rgpd" checked={formData.rgpd} onChange={handleInputChange} required className="mt-1" id="rgpd" />
                <label htmlFor="rgpd" className="text-sm text-light/70">J'accepte que mes données soient utilisées pour être recontacté. *</label>
              </div>
              <button type="submit" disabled={isSubmitting} className={`w-full font-bold px-8 py-5 rounded-full text-lg ${isSubmitting ? 'bg-gray-500 text-gray-300 cursor-not-allowed' : 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white'}`}>
                {isSubmitting ? '⏳ Envoi...' : '🎯 Demander Mon Audit'}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

    </div>
  )
}

export default AuditStrategie