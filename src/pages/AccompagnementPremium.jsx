import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import PaperPlane from '../components/PaperPlane' 

const AccompagnementPremium = () => {
  const navigate = useNavigate()
  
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

  const stats = [
    { number: '6 mois', label: 'Durée Minimum' },
    { number: '5j/7', label: 'Disponibilité' },
    { number: '100%', label: 'Sur-Mesure' },
    { number: '24h', label: 'Temps de Réponse' },
  ]

  const processSteps = [
    { 
      number: '01', 
      title: 'Kick-off Meeting', 
      description: 'Rencontre initiale approfondie (2-3h) pour comprendre votre vision, vos objectifs stratégiques, votre écosystème concurrentiel et vos enjeux business. Nous établissons ensemble les KPIs de succès et les jalons clés.',
      duration: '1 journée',
      icon: '🎯'
    },
    { 
      number: '02', 
      title: 'Roadmap Personnalisée', 
      description: 'Création d\'une feuille de route stratégique détaillée sur 6-12 mois avec priorisation des actions, allocation des ressources, planning précis et définition des livrables. Document vivant mis à jour mensuellement.',
      duration: '1 semaine',
      icon: '🗺️'
    },
    { 
      number: '03', 
      title: 'Accompagnement Quotidien', 
      description: 'Votre expert dédié disponible 5j/7 via Slack/Teams pour répondre à vos questions, résoudre vos problématiques et vous guider dans vos décisions stratégiques. Réunions hebdomadaires de suivi et points quotidiens si besoin.',
      duration: 'En continu',
      icon: '🤝'
    },
    { 
      number: '04', 
      title: 'Revues Stratégiques', 
      description: 'Points mensuels de 2h pour analyser les performances, ajuster la stratégie, valider les livrables et définir les priorités du mois suivant. Reporting détaillé avec recommandations actionnables et ROI mesuré.',
      duration: 'Mensuel',
      icon: '📊'
    },
  ]

  const included = [
    {
      icon: '👤',
      title: 'Expert Dédié',
      description: 'Un interlocuteur unique qui connaît votre business sur le bout des doigts et anticipe vos besoins',
      details: ['Disponible 5j/7', 'Réponse < 24h', 'Rdv hebdomadaires']
    },
    {
      icon: '💬',
      title: 'Communication Directe',
      description: 'Accès privilégié via Slack/Teams pour échanger en temps réel et prendre des décisions rapides',
      details: ['Canal privé dédié', 'Visio illimitées', 'Partage de fichiers']
    },
    {
      icon: '📈',
      title: 'Stratégie & Roadmap',
      description: 'Définition et ajustement continu de votre stratégie avec une roadmap claire et des objectifs mesurables',
      details: ['Roadmap évolutive', 'KPIs personnalisés', 'Reporting mensuel']
    },
    {
      icon: '🎓',
      title: 'Formation Continue',
      description: 'Montée en compétences de vos équipes sur les outils, méthodes et best practices du secteur',
      details: ['Sessions de coaching', 'Ressources exclusives', 'Documentation']
    },
    {
      icon: '🔧',
      title: 'Support Technique',
      description: 'Résolution rapide de tous vos problèmes techniques, bugs ou blocages sur vos projets en cours',
      details: ['Debug & optimisation', 'Conseil technique', 'Code reviews']
    },
    {
      icon: '🚀',
      title: 'Accompagnement Projets',
      description: 'Pilotage de vos projets stratégiques de A à Z avec méthodologie agile et livraison itérative',
      details: ['Gestion de projet', 'Coordination équipes', 'Livraison garantie']
    },
  ]

  const benefits = [
    { 
      icon: '⭐', 
      title: 'Interlocuteur Unique', 
      description: 'Fini les allers-retours avec 10 personnes différentes. Un seul expert qui connaît parfaitement votre contexte et vos objectifs.',
      impact: 'Gain de temps : -70% sur la coordination'
    },
    { 
      icon: '🎯', 
      title: 'Solutions Sur-Mesure', 
      description: 'Chaque recommandation, chaque action est pensée spécifiquement pour votre entreprise, votre secteur et vos contraintes.',
      impact: 'Pertinence : 100% adapté à votre réalité'
    },
    { 
      icon: '⚡', 
      title: 'Réactivité Maximale', 
      description: 'Besoin d\'un conseil urgent ? D\'une validation rapide ? Votre expert répond en quelques heures, pas en plusieurs jours.',
      impact: 'Vitesse d\'exécution : x3 plus rapide'
    },
    { 
      icon: '💎', 
      title: 'Excellence & Qualité', 
      description: 'Niveau de service premium avec des standards d\'exigence élevés. Chaque livrable est travaillé dans les moindres détails.',
      impact: 'Qualité : niveau AAA garanti'
    },
    { 
      icon: '📊', 
      title: 'ROI Mesurable', 
      description: 'Suivi précis de l\'impact de chaque action avec des KPIs clairs et un reporting transparent pour mesurer votre retour sur investissement.',
      impact: 'ROI moyen observé : +230%'
    },
    { 
      icon: '🔐', 
      title: 'Confidentialité Totale', 
      description: 'Vos données, votre stratégie et vos projets sont protégés par des accords de confidentialité stricts. Sécurité maximale.',
      impact: 'Sérénité : 100% confidentiel'
    },
  ]

  const useCases = [
    {
      title: 'Scale-up en Croissance',
      description: 'Vous êtes une start-up qui passe de 10 à 50 collaborateurs et avez besoin d\'accompagnement pour structurer vos process, recruter les bonnes personnes et mettre en place les bons outils.',
      results: ['Structuration RH en 3 mois', 'Mise en place d\'outils scalables', '+40% de productivité équipe'],
      icon: '🚀'
    },
    {
      title: 'PME en Transformation',
      description: 'Vous dirigez une PME établie qui doit se digitaliser et moderniser ses pratiques pour rester compétitive face aux nouveaux entrants du marché.',
      results: ['Roadmap digitale 18 mois', 'Formation des équipes', 'Modernisation du SI'],
      icon: '🏢'
    },
    {
      title: 'Lancement de Produit',
      description: 'Vous préparez le lancement d\'un nouveau produit/service et avez besoin d\'un accompagnement stratégique complet : positionnement, go-to-market, communication.',
      results: ['Stratégie de lancement', 'Plan marketing 360°', 'Pilotage jusqu\'au succès'],
      icon: '🎯'
    },
  ]

  const tools = [
    { name: 'Slack', category: 'Communication' },
    { name: 'Notion', category: 'Documentation' },
    { name: 'Monday', category: 'Gestion de projet' },
    { name: 'Google Meet', category: 'Visioconférence' },
    { name: 'Miro', category: 'Collaboration visuelle' },
    { name: 'Loom', category: 'Vidéos asynchrones' },
    { name: 'Figma', category: 'Design & Prototypage' },
    { name: 'Analytics', category: 'Mesure de performance' },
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
    const response = await fetch('https://agenceimperial.fr/backend/api/contact.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nom: `${formData.prenom} ${formData.nom}`,
        email: formData.email,
        telephone: formData.telephone || '',
        entreprise: formData.entreprise || '',
        service: 'Accompagnement Premium',
        message: formData.message
      })
    })

    const result = await response.json()

    if (result.success) {
      setSubmitMessage({
        type: 'success',
        text: '✅ Parfait ! Votre demande a été envoyée. Nous vous recontacterons sous 24h pour planifier un premier échange.'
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

      // Faire défiler vers le message de succès
      setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else {
      setSubmitMessage({
        type: 'error',
        text: `❌ Erreur : ${result.message || 'Veuillez réessayer.'}`
      })
    }
  } catch (error) {
    setSubmitMessage({
      type: 'error',
      text: '❌ Erreur de connexion. Veuillez réessayer.'
    })
    console.error('Erreur:', error)
  } finally {
    setIsSubmitting(false)
  }
}
  return (
    <div className="bg-dark text-light min-h-screen">
      <PaperPlane />
      {/* Bouton retour */}
      <motion.button 
        onClick={() => navigate('/')} 
        className="fixed top-36 left-8 z-50 flex items-center space-x-2 text-light/70 hover:text-primary transition-colors"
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
    IMAGE À INSÉRER ICI : Hero Accompagnement Premium
    Type: Photo de collaboration premium entre consultant et client
    Style: Bureau moderne, échange stratégique, ambiance professionnelle haut de gamme
    Ambiance: Confiance, expertise, proximité
    Format: 1920x1080px minimum
    Emplacement: /images/accompagnement-hero.jpg
    Exemples: Réunion one-to-one dans un espace moderne, consultant présentant une stratégie sur écran, poignée de main dans bureau design
  */}
  <img 
    src="/images/accompagnement-hero.webp" 
    alt="Accompagnement premium personnalisé" 
    className="absolute inset-0 w-full h-full object-cover z-0 opacity-30"
    id="hero"
    loading="eager"
      fetchPriority="high"
      width="1920"
      height="1080"
  />
  
   <div className="bg-gradient-to-b from-black/70 via-black/60 to-black/80"></div>
  
  {/* Gradient overlay animé */}
  <motion.div 
    className="absolute inset-0 z-0"
    animate={{
      background: [
        'linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(99, 102, 241, 0.2) 100%)',
        'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%)',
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
        Accompagnement <span className="text-gradient bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text">Premium</span>
      </h1>
      
      <p className="font-body text-xl md:text-2xl text-light/80 mb-8 max-w-3xl mx-auto leading-relaxed">
        Un expert dédié à vos côtés, disponible 5j/7, pour garantir le succès 
        de vos projets stratégiques et accélérer votre croissance.
      </p>
      
      {/* Badges animés */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {['Expert Dédié', 'Dispo 5j/7', 'Sur-Mesure', 'Premium'].map((tech, i) => (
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
          href="#inclus"
          whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(139, 92, 246, 0.5)' }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-violet-500 to-indigo-500 text-white font-bold px-8 py-4 rounded-full text-lg"
        >
          Découvrir l'Offre
        </motion.a>
        <motion.a
          href="#contact"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-transparent border-2 border-violet-400 text-violet-400 font-bold px-8 py-4 rounded-full text-lg hover:bg-violet-400/10"
        >
          Réserver un Entretien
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
            className="font-title text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400 mb-2"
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

      {/* Section "Ce qui est inclus" avec images */}
      <section id="inclus" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
              Ce Qui Est <span className="text-gradient">Inclus</span>
            </h2>
            <p className="font-body text-lg text-light/70 max-w-3xl mx-auto">
              Un accompagnement 360° qui couvre tous vos besoins stratégiques, 
              opérationnels et techniques pour garantir le succès de vos projets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {included.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-glass border border-primary/20 rounded-2xl p-8 hover:border-primary/40 transition-all duration-300"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="font-title text-2xl font-bold mb-3">{item.title}</h3>
                <p className="font-body text-light/70 mb-6 leading-relaxed">
                  {item.description}
                </p>
                <div className="border-t border-light/10 pt-4">
                  <ul className="space-y-2">
                    {item.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-light/60">
                        <span className="text-primary">✓</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Image pleine largeur de séparation */}
      <section className="relative h-80 overflow-hidden">
        {/* 
          IMAGE À INSÉRER ICI : Image de séparation
          Type: Espace de travail collaboratif moderne, bureau design avec écrans
          Style: Professionnel, lumineux, épuré
          Ambiance: Innovation, collaboration, excellence
          Format: 1920x400px minimum
          Emplacement: /images/accompagnement-workspace.jpg
          Exemples: Open space moderne, salle de réunion design, écrans avec dashboards
        */}
        <img 
          src="/images/accompagnement-workspace.webp" 
          alt="Espace de travail collaboratif moderne" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-secondary/30"></div>
        <div className="relative z-10 h-full flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center px-4"
          >
            <h3 className="font-title text-3xl md:text-4xl font-bold mb-4">
              Travaillons Ensemble sur Vos Projets
            </h3>
            <p className="font-body text-lg text-light/90 max-w-2xl mx-auto">
              De la stratégie à l'exécution, nous sommes à vos côtés pour transformer 
              vos ambitions en résultats concrets et mesurables.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Notre Processus */}
      <section className="py-24 bg-gradient-to-b from-dark/95 to-dark">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
              Notre <span className="text-gradient">Processus</span>
            </h2>
            <p className="font-body text-lg text-light/70 max-w-3xl mx-auto">
              Une méthodologie éprouvée en 4 étapes pour démarrer rapidement et 
              maintenir un niveau d'excellence constant tout au long de la collaboration.
            </p>
          </div>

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
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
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
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
              Les <span className="text-gradient">Bénéfices</span>
            </h2>
            <p className="font-body text-lg text-light/70 max-w-3xl mx-auto">
              Un accompagnement premium qui transforme votre façon de travailler 
              et multiplie vos résultats.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.03 }}
                className="bg-glass border border-primary/20 rounded-2xl p-8 hover:border-primary/40 transition-all"
              >
                <div className="text-5xl mb-4">{b.icon}</div>
                <h3 className="font-title text-xl font-bold mb-3">{b.title}</h3>
                <p className="font-body text-sm text-light/70 mb-4 leading-relaxed">{b.description}</p>
                <div className="pt-4 border-t border-light/10">
                  <span className="text-xs font-semibold text-primary">{b.impact}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cas d'usage avec images */}
      <section className="py-24 bg-gradient-to-b from-dark to-dark/95">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
              Pour Qui ? <span className="text-gradient">Cas d'Usage</span>
            </h2>
            <p className="font-body text-lg text-light/70 max-w-3xl mx-auto">
              L'accompagnement premium s'adapte à différents profils d'entreprises 
              et de projets. Voici 3 exemples concrets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {useCases.map((useCase, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-glass border border-primary/20 rounded-2xl overflow-hidden hover:border-primary/40 transition-all"
              >
                {/* 
                  IMAGES À INSÉRER ICI : Cas d'usage {i+1}
                  Type: Photos illustrant chaque cas d'usage
                  - Cas 1: Start-up en croissance (équipe jeune, dynamique, bureau moderne)
                  - Cas 2: PME établie (entreprise plus mature, transformation digitale)
                  - Cas 3: Lancement produit (équipe en brainstorming, post-its, tableaux)
                  Format: 400x250px minimum
                  Emplacement: /images/usecase-{i+1}.jpg
                */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={`/images/usecase-${i+1}.webp`}
                    alt={useCase.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-5xl">{useCase.icon}</div>
                </div>
                
                <div className="p-6">
                  <h3 className="font-title text-xl font-bold mb-3">{useCase.title}</h3>
                  <p className="font-body text-sm text-light/70 mb-4 leading-relaxed">
                    {useCase.description}
                  </p>
                  <div className="border-t border-light/10 pt-4">
                    <p className="text-xs text-light/50 mb-2">Résultats obtenus :</p>
                    <ul className="space-y-1">
                      {useCase.results.map((result, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-primary">
                          <span>✓</span>
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
              Ils Nous Ont Fait <span className="text-gradient">Confiance</span>
            </h2>
            <p className="font-body text-lg text-light/70">
              Découvrez les retours d'expérience de nos clients premium
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-glass border border-primary/20 rounded-2xl p-6"
              >
                <div className="flex items-center gap-4 mb-4">
                  {/* 
                    IMAGES À INSÉRER ICI : Photos témoignages
                    Type: Photos professionnelles de clients (CEO, fondateurs, managers)
                    Style: Portrait professionnel, souriant, confiant
                    Format: 100x100px (rond)
                    Emplacement: /images/temoignage-premium-{i}.jpg
                  */}
                  <img
                    src={`/images/temoignage-${i}.webp`}
                    alt={`Témoignage ${i}`}
                    className="w-16 h-16 rounded-full object-cover border-2 border-primary/30"
                  />
                  <div>
                    <h4 className="font-bold">Nom Prénom</h4>
                    <p className="text-sm text-light/60">CEO, Entreprise X</p>
                  </div>
                </div>
                <div className="text-primary mb-2">★★★★★</div>
                <p className="font-body text-sm text-light/70 italic">
                  "Un accompagnement qui a transformé notre façon de travailler. 
                  Réactivité, expertise et résultats au rendez-vous. Je recommande à 100% !"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Outils & Technologies */}
      <section className="py-16 bg-gradient-to-b from-dark/95 to-dark">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="font-title text-2xl font-bold mb-8">
            Outils de <span className="text-gradient">Collaboration</span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {tools.map((tool, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-glass border border-primary/20 rounded-xl p-4 hover:border-primary/40 transition-all"
              >
                <div className="font-bold text-light mb-1">{tool.name}</div>
                <div className="text-xs text-light/50">{tool.category}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulaire de contact */}
      <section id="contact" className="py-24 bg-gradient-to-br from-primary/10 via-dark to-secondary/10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">
              Passez au Niveau <span className="text-gradient">Supérieur</span>
            </h2>
            <p className="font-body text-lg text-light/70 max-w-2xl mx-auto">
              Réservez un entretien gratuit de 30 minutes pour discuter de vos projets 
              et voir comment notre accompagnement premium peut vous aider.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-glass border border-primary/20 rounded-3xl p-8 md:p-12"
          >
            {/* Message de succès ou d'erreur */}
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
                  <label className="block text-sm font-semibold mb-3 text-light">
                    Nom *
                  </label>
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
                  <label className="block text-sm font-semibold mb-3 text-light">
                    Prénom *
                  </label>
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
                <label className="block text-sm font-semibold mb-3 text-light">
                  Email Professionnel *
                </label>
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
                  <label className="block text-sm font-semibold mb-3 text-light">
                    Entreprise *
                  </label>
                  <input
                    type="text"
                    name="entreprise"
                    value={formData.entreprise}
                    onChange={handleInputChange}
                    placeholder="Nom de votre entreprise"
                    required
                    className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-3 text-light">
                    Téléphone
                  </label>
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
                <label className="block text-sm font-semibold mb-3 text-light">
                  Parlez-nous de vos projets *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={5}
                  placeholder="Décrivez vos besoins, vos objectifs et les défis que vous rencontrez..."
                  required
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
                  J'accepte que mes données soient utilisées pour être recontacté 
                  par l'équipe IMP. *
                </label>
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                className={`w-full font-bold px-8 py-5 rounded-full text-lg shadow-gold transition-all duration-300 ${
                  isSubmitting
                    ? 'bg-gray-500 text-gray-300 cursor-not-allowed'
                    : 'bg-gradient-gold text-dark hover:shadow-2xl'
                }`}
              >
                {isSubmitting ? '⏳ Envoi en cours...' : '📅 Réserver mon Entretien Gratuit'}
              </motion.button>

              <p className="text-center text-xs text-light/50">
                Réponse sous 24h • Premier échange gratuit de 30 minutes • Sans engagement
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      {/* CTA Final avec image */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="relative rounded-3xl overflow-hidden">
            {/* 
              IMAGE À INSÉRER ICI : CTA Final
              Type: Équipe en collaboration réussie, célébration de succès
              Style: Dynamique, positive, succès
              Ambiance: Victoire, accomplissement, partenariat gagnant
              Format: 1200x500px minimum
              Emplacement: /images/accompagnement-cta.jpg
              Exemples: High-five entre consultant et client, équipe souriante devant dashboard de succès
            */}
            <img
              src="/images/accompagnement-cta.webp"
              alt="Collaboration réussie"
              className="absolute inset-0 w-full h-full object-cover z-0"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60 z-10"></div>
            <div className="relative z-20 p-12 md:p-16 text-center">
              <h2 className="font-title text-3xl md:text-4xl font-bold mb-6">
                Prêt à Accélérer Votre Croissance ?
              </h2>
              <p className="font-body text-lg text-light/80 mb-8 max-w-2xl mx-auto">
                Ne restez pas seul face à vos défis. Bénéficiez de l'expertise 
                d'un partenaire dédié qui vous accompagne vers le succès.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:+33123456789"
                  className="bg-gradient-gold text-dark font-bold px-8 py-4 rounded-full text-lg inline-block"
                >
                  📞 06 66 38 02 43
                </a>
                <a
                  href="mailto:premium@agence-imp.com"
                  className="bg-transparent border-2 border-primary text-primary font-bold px-8 py-4 rounded-full text-lg inline-block hover:bg-primary/10"
                >
                  ✉️ Nous Écrire
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}

export default AccompagnementPremium