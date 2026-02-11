import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import PaperPlane from '../components/PaperPlane'

const MarketingDigital = () => {
  const navigate = useNavigate()
  
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    entreprise: '',
    telephone: '',
    reseaux: '',
    objectifs: '',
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
    { number: '4.8Mds', label: 'Utilisateurs Réseaux Sociaux' },
    { number: '147min', label: 'Temps Moyen Quotidien' },
    { number: '+68%', label: 'ROI Moyen Marketing Digital' },
    { number: '91%', label: 'Des Entreprises Utilisent le Social Media' },
  ]

  const services = [
    { icon: '📱', title: 'Social Media Management', description: 'Gestion complète de vos réseaux sociaux avec création de contenus, planning éditorial, community management et animation quotidienne de votre communauté.', details: ['Instagram, TikTok, LinkedIn', 'Contenus photo & vidéo', 'Stories & Reels', 'Community management 7j/7'], platforms: ['Instagram', 'TikTok', 'LinkedIn', 'Facebook'] },
    { icon: '🎯', title: 'Publicité Digitale (Ads)', description: 'Campagnes publicitaires performantes sur Meta Ads, Google Ads et LinkedIn Ads pour générer des leads qualifiés et maximiser votre ROI.', details: ['Meta Ads (FB/Insta)', 'Google Ads', 'LinkedIn Ads', 'Retargeting'], platforms: ['Meta', 'Google', 'LinkedIn', 'TikTok Ads'] },
    { icon: '🔍', title: 'SEO & Référencement', description: 'Optimisation de votre visibilité sur Google avec audit SEO, stratégie de mots-clés, optimisation technique et création de contenu optimisé.', details: ['Audit SEO complet', 'Stratégie mots-clés', 'Optimisation technique', 'Link building'], platforms: ['Google', 'Bing', 'Semrush', 'Ahrefs'] },
    { icon: '✉️', title: 'Email Marketing', description: 'Campagnes d\'emailing personnalisées avec automation, segmentation avancée et A/B testing pour maximiser vos taux d\'ouverture et de conversion.', details: ['Campagnes newsletter', 'Automation & scénarios', 'Segmentation', 'A/B testing'], platforms: ['Mailchimp', 'Sendinblue', 'ActiveCampaign', 'HubSpot'] },
    { icon: '📝', title: 'Content Marketing', description: 'Création de contenus à forte valeur ajoutée : articles de blog, livres blancs, études de cas et infographies pour positionner votre expertise.', details: ['Articles de blog SEO', 'Livres blancs', 'Études de cas', 'Infographies'], platforms: ['WordPress', 'Medium', 'LinkedIn Articles', 'YouTube'] },
    { icon: '📊', title: 'Analytics & Performance', description: 'Mise en place de tableaux de bord personnalisés, tracking précis et reporting mensuel pour mesurer l\'impact de vos actions marketing.', details: ['Google Analytics 4', 'Dashboards personnalisés', 'Tracking conversions', 'Reporting mensuel'], platforms: ['Google Analytics', 'Data Studio', 'Hotjar', 'Mixpanel'] },
  ]

  const processSteps = [
    { number: '01', title: 'Audit & Diagnostic', description: 'Analyse approfondie de votre présence digitale actuelle, de votre concurrence et de votre audience cible. Identification des opportunités et points d\'amélioration prioritaires.', duration: '1 semaine', icon: '🔍' },
    { number: '02', title: 'Stratégie Marketing', description: 'Définition de votre positionnement, choix des canaux prioritaires, création de personas détaillés et construction d\'une roadmap marketing sur 6-12 mois avec objectifs SMART.', duration: '2 semaines', icon: '🎯' },
    { number: '03', title: 'Création de Contenus', description: 'Production de contenus haute qualité (visuels, vidéos, textes) avec calendrier éditorial structuré. Shooting photo/vidéo si besoin et création de templates aux couleurs de votre marque.', duration: 'En continu', icon: '🎨' },
    { number: '04', title: 'Diffusion & Animation', description: 'Publication quotidienne multi-canal, community management réactif, animation de votre communauté, modération des commentaires et gestion de la relation client en ligne.', duration: 'En continu', icon: '🚀' },
    { number: '05', title: 'Optimisation & Reporting', description: 'Analyse des performances, tests A/B continus, ajustements stratégiques et reporting mensuel détaillé avec recommandations actionnables pour améliorer le ROI.', duration: 'Mensuel', icon: '📈' },
  ]

  const benefits = [
    { icon: '👁️', title: 'Visibilité Maximale', description: 'Soyez présent là où se trouvent vos clients. Multipliez votre portée et touchez des milliers de personnes chaque jour.', impact: 'Portée moyenne : +380% en 6 mois' },
    { icon: '🎯', title: 'Ciblage Précis', description: 'Atteignez exactement les bonnes personnes grâce au ciblage avancé par âge, localisation, centres d\'intérêt et comportements d\'achat.', impact: 'Coût par lead : -52% vs médias traditionnels' },
    { icon: '💬', title: 'Engagement Communauté', description: 'Créez une vraie relation avec votre audience. Transformez vos followers en ambassadeurs engagés qui parlent de vous.', impact: 'Taux d\'engagement : 3.5x supérieur' },
    { icon: '📊', title: 'Mesure du ROI', description: 'Chaque action est mesurable. Suivez en temps réel l\'impact de vos campagnes et ajustez votre stratégie pour maximiser les résultats.', impact: 'ROI moyen : 3.8€ pour 1€ investi' },
    { icon: '⚡', title: 'Réactivité & Agilité', description: 'Le digital permet d\'ajuster vos campagnes en temps réel, de tester rapidement de nouvelles approches et de saisir les opportunités.', impact: 'Time to market : -70% vs canaux traditionnels' },
    { icon: '🚀', title: 'Croissance Accélérée', description: 'Développez rapidement votre notoriété, générez des leads qualifiés et boostez vos ventes grâce à une présence digitale optimisée.', impact: 'Croissance moyenne : +145% par an' },
  ]

  const caseStudies = [
    { title: 'E-commerce Mode : +240% de Ventes', challenge: 'Une marque de prêt-à-porter en ligne qui peinait à se démarquer de la concurrence et à générer du trafic qualifié sur son site.', solution: 'Stratégie Instagram/TikTok avec influenceurs micro, campagnes Meta Ads ciblées et automation email avec scénarios personnalisés.', results: ['+240% de CA en 8 mois', '45K followers Instagram', 'ROI de 4.2 sur les Ads', 'Taux de conversion +87%'], icon: '🛍️', platform: 'Instagram + Meta Ads' },
    { title: 'SaaS B2B : 120 Leads Qualifiés/Mois', challenge: 'Startup SaaS en phase de scale-up qui devait générer des leads B2B de qualité pour alimenter son équipe commerciale.', solution: 'SEO technique + content marketing (blog expert) + LinkedIn Ads ultra-ciblées + lead magnets (livres blancs, webinaires).', results: ['120 leads qualifiés/mois', 'Position #1 sur 12 requêtes clés', 'Coût par lead divisé par 3', 'Taux de conversion 28%'], icon: '💼', platform: 'LinkedIn + SEO' },
    { title: 'Restaurant : File d\'Attente Quotidienne', challenge: 'Restaurant local qui voulait remplir ses tables et créer du buzz autour de sa nouvelle carte gastronomique.', solution: 'Social media immersif (behind the scenes, stories quotidiennes), partenariats foodbloggers et Google My Business optimisé.', results: ['File d\'attente 2h en weekend', '18K followers TikTok en 3 mois', '+165% de réservations', 'Note Google 4.9/5'], icon: '🍽️', platform: 'TikTok + Instagram' },
  ]

  const platforms = [
    { name: 'Instagram', users: '2Mds', color: '#E4405F' },
    { name: 'TikTok', users: '1.5Mds', color: '#000000' },
    { name: 'LinkedIn', users: '900M', color: '#0A66C2' },
    { name: 'Facebook', users: '3Mds', color: '#1877F2' },
    { name: 'YouTube', users: '2.5Mds', color: '#FF0000' },
    { name: 'Twitter/X', users: '550M', color: '#000000' },
  ]

  const tools = [
    { name: 'Meta Business Suite', category: 'Social Media' },
    { name: 'Google Ads', category: 'Publicité' },
    { name: 'Canva Pro', category: 'Création' },
    { name: 'Hootsuite', category: 'Planification' },
    { name: 'Semrush', category: 'SEO' },
    { name: 'Mailchimp', category: 'Email' },
    { name: 'Google Analytics', category: 'Analytics' },
    { name: 'Hotjar', category: 'UX Research' },
  ]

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
          service: 'Marketing Digital',
          message: `${formData.objectifs}\n\nRéseaux actuels: ${formData.reseaux || 'Non renseigné'}`
        })
      })

      const result = await response.json()

      if (result.success) {
        setSubmitMessage({ type: 'success', text: '✅ Parfait ! Nous analysons votre besoin et vous recontacterons sous 24h.' })
        setFormData({ nom: '', prenom: '', email: '', entreprise: '', telephone: '', reseaux: '', objectifs: '', rgpd: false })
      } else {
        setSubmitMessage({ type: 'error', text: `❌ Erreur : ${result.message}` })
      }
    } catch (error) {
      setSubmitMessage({ type: 'error', text: '❌ Impossible de contacter le serveur.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-dark text-light min-h-screen">
      <PaperPlane />
      
      <motion.button onClick={() => navigate('/')} className="fixed top-32 left-8 z-50 flex items-center space-x-2 text-light/70 hover:text-primary transition-colors" whileHover={{ x: -5 }} aria-label="Retour à l'accueil">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        <span>Retour</span>
      </motion.button>

      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-32 pb-20" id="hero">
        <img src="/images/marketing-hero.jpg" alt="Marketing digital" className="absolute inset-0 w-full h-full object-cover z-0 opacity-30" width="1920" height="1080" />
        <motion.div className="absolute inset-0 z-0" animate={{ background: ['linear-gradient(135deg, rgba(236, 72, 153, 0.2) 0%, rgba(251, 146, 60, 0.2) 100%)', 'linear-gradient(135deg, rgba(251, 146, 60, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%)'] }} transition={{ duration: 8, repeat: Infinity, repeatType: 'reverse' }} />
        
        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
          <motion.div {...fadeInUp}>
            <h1 className="font-title text-5xl md:text-7xl font-bold mb-6">
              Marketing <span className="text-gradient bg-gradient-to-r from-pink-400 via-orange-400 to-yellow-400 bg-clip-text">Digital</span>
            </h1>
            <p className="font-body text-xl md:text-2xl text-light/80 mb-8 max-w-3xl mx-auto">
              Développez votre présence en ligne, engagez votre communauté et générez des leads qualifiés.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {['Instagram', 'TikTok', 'LinkedIn', 'Meta Ads'].map((tech) => (
                <span key={tech} className="px-4 py-2 bg-glass border border-primary/30 rounded-full text-sm font-semibold">{tech}</span>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#services" className="bg-gradient-to-r from-pink-500 to-orange-500 text-white font-bold px-8 py-4 rounded-full text-lg">Découvrir nos Services</a>
              <a href="#contact" className="bg-transparent border-2 border-pink-400 text-pink-400 font-bold px-8 py-4 rounded-full text-lg hover:bg-pink-400/10">Demander une Stratégie</a>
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
                <div className="font-title text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-orange-400 mb-2">{stat.number}</div>
                <div className="font-body text-sm text-light/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">Nos Services <span className="text-gradient">Marketing Digital</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }} className="bg-glass border border-primary/20 rounded-2xl p-8">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="font-title text-2xl font-bold mb-3">{service.title}</h3>
                <p className="font-body text-light/70 mb-6">{service.description}</p>
                <div className="border-t border-light/10 pt-4 mb-4">
                  <p className="text-xs text-light/50 mb-3">Ce qui est inclus :</p>
                  <ul className="space-y-2">
                    {service.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-light/60">
                        <span className="text-primary">✓</span>{detail}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-2">
                  {service.platforms.map((platform, idx) => (
                    <span key={idx} className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full">{platform}</span>
                  ))}
                </div>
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
                <div className="text-4xl mb-4">{step.icon}</div>
                <div className="text-5xl font-bold text-primary/30 mb-2">{step.number}</div>
                <h3 className="font-title text-2xl font-bold mb-3">{step.title}</h3>
                <p className="font-body text-light/70 mb-4">{step.description}</p>
                <span className="inline-block text-sm text-primary font-semibold bg-primary/10 px-4 py-2 rounded-full">⏱ {step.duration}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bénéfices */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">Les <span className="text-gradient">Bénéfices</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((b, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }} className="bg-glass border border-primary/20 rounded-2xl p-8">
                <div className="text-5xl mb-4">{b.icon}</div>
                <h3 className="font-title text-xl font-bold mb-3">{b.title}</h3>
                <p className="font-body text-sm text-light/70 mb-4">{b.description}</p>
                <div className="pt-4 border-t border-light/10">
                  <span className="text-xs font-semibold text-primary">{b.impact}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24 bg-gradient-to-b from-dark to-dark/95">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">Ils Ont <span className="text-gradient">Réussi Avec Nous</span></h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((study, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }} className="bg-glass border border-primary/20 rounded-2xl overflow-hidden">
                <div className="relative h-48">
                  <img src={`/images/marketing-case-${i+1}.webp`} alt={study.title} className="w-full h-full object-cover" width="400" height="250" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <div className="text-4xl mb-2">{study.icon}</div>
                    <span className="text-xs bg-primary/20 text-primary px-3 py-1 rounded-full font-semibold">{study.platform}</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-title text-xl font-bold mb-3">{study.title}</h3>
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-primary mb-1">Le Défi :</p>
                    <p className="font-body text-sm text-light/70">{study.challenge}</p>
                  </div>
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-primary mb-1">La Solution :</p>
                    <p className="font-body text-sm text-light/70">{study.solution}</p>
                  </div>
                  <div className="border-t border-light/10 pt-4">
                    <p className="text-xs text-light/50 mb-3">Résultats obtenus :</p>
                    <div className="grid grid-cols-2 gap-2">
                      {study.results.map((result, idx) => (
                        <div key={idx} className="text-xs bg-primary/5 rounded-lg p-2 text-center">
                          <span className="font-bold text-primary">{result}</span>
                        </div>
                      ))}
                    </div>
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
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">Ce Que Disent <span className="text-gradient">Nos Clients</span></h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }} className="bg-glass border border-primary/20 rounded-2xl p-6">
                <div className="flex items-center gap-4 mb-4">
                  <img src={`/images/temoignage-${i}.webp`} alt={`Témoignage ${i}`} className="w-16 h-16 rounded-full object-cover border-2 border-primary/30" width="64" height="64" />
                  <div>
                    <h4 className="font-bold">Nom Prénom</h4>
                    <p className="text-sm text-light/60">Fondateur, Brand X</p>
                  </div>
                </div>
                <div className="text-primary mb-2">★★★★★</div>
                <p className="font-body text-sm text-light/70 italic">"En 6 mois, notre présence en ligne a explosé ! Des contenus de qualité, une stratégie rodée et des résultats au-delà de nos attentes."</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Plateformes */}
      <section className="py-16 bg-gradient-to-b from-dark/95 to-dark">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-8" {...fadeInUp}>
            <h3 className="font-title text-2xl font-bold">Les Plateformes que Nous <span className="text-gradient">Maîtrisons</span></h3>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {platforms.map((platform, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5 }} className="bg-glass border border-primary/20 rounded-xl p-4 text-center">
                <div className="font-bold text-light mb-1">{platform.name}</div>
                <div className="text-xs text-light/50">{platform.users} users</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Outils */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-8" {...fadeInUp}>
            <h3 className="font-title text-2xl font-bold">Nos <span className="text-gradient">Outils Pro</span></h3>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {tools.map((tool, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5 }} className="bg-glass border border-primary/20 rounded-xl p-4">
                <div className="font-bold text-light mb-1">{tool.name}</div>
                <div className="text-xs text-light/50">{tool.category}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulaire */}
      <section id="contact" className="py-24 bg-gradient-to-br from-primary/10 via-dark to-secondary/10">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div className="text-center mb-12" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">Développez Votre <span className="text-gradient">Communauté</span></h2>
          </motion.div>

          <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="bg-glass border border-primary/20 rounded-3xl p-8 md:p-12">
            {submitMessage.text && (
              <div className={`mb-6 p-4 rounded-xl border-2 ${submitMessage.type === 'success' ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
                <p className="text-center font-semibold">{submitMessage.text}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div><label className="block text-sm font-semibold mb-3 text-light">Nom *</label><input type="text" name="nom" value={formData.nom} onChange={handleInputChange} required className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-primary focus:outline-none" /></div>
                <div><label className="block text-sm font-semibold mb-3 text-light">Prénom *</label><input type="text" name="prenom" value={formData.prenom} onChange={handleInputChange} required className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-primary focus:outline-none" /></div>
              </div>
              <div><label className="block text-sm font-semibold mb-3 text-light">Email *</label><input type="email" name="email" value={formData.email} onChange={handleInputChange} required className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-primary focus:outline-none" /></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div><label className="block text-sm font-semibold mb-3 text-light">Entreprise *</label><input type="text" name="entreprise" value={formData.entreprise} onChange={handleInputChange} required className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-primary focus:outline-none" /></div>
                <div><label className="block text-sm font-semibold mb-3 text-light">Téléphone</label><input type="tel" name="telephone" value={formData.telephone} onChange={handleInputChange} className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-primary focus:outline-none" /></div>
              </div>
              <div><label className="block text-sm font-semibold mb-3 text-light">Vos Réseaux Actuels</label><input type="text" name="reseaux" value={formData.reseaux} onChange={handleInputChange} placeholder="Ex: @votre_instagram, TikTok..." className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-primary focus:outline-none" /></div>
              <div><label className="block text-sm font-semibold mb-3 text-light">Vos Objectifs Marketing *</label><textarea name="objectifs" value={formData.objectifs} onChange={handleInputChange} rows={5} required className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light resize-none focus:border-primary focus:outline-none" /></div>
              <div className="flex items-start gap-3"><input type="checkbox" name="rgpd" checked={formData.rgpd} onChange={handleInputChange} required className="mt-1" id="rgpd" /><label htmlFor="rgpd" className="text-sm text-light/70">J'accepte que mes données soient utilisées pour être recontacté. *</label></div>
              <button type="submit" disabled={isSubmitting} className={`w-full font-bold px-8 py-5 rounded-full text-lg ${isSubmitting ? 'bg-gray-500 text-gray-300 cursor-not-allowed' : 'bg-gradient-gold text-dark'}`}>{isSubmitting ? '⏳ Envoi...' : '🚀 Recevoir Mon Audit Gratuit'}</button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="relative rounded-3xl overflow-hidden">
            <img src="/images/accompagnement-cta.webp" alt="CTA Marketing" className="absolute inset-0 w-full h-full object-cover z-0" width="1200" height="500" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60 z-10"></div>
            <div className="relative z-20 p-12 md:p-16 text-center">
              <h2 className="font-title text-3xl md:text-4xl font-bold mb-6">Prêt à Devenir Viral ?</h2>
              <p className="font-body text-lg text-light/80 mb-8 max-w-2xl mx-auto">Commencez dès aujourd'hui à construire une communauté engagée.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="tel:+33123456789" className="bg-gradient-gold text-dark font-bold px-8 py-4 rounded-full text-lg">📞 06 66 38 02 43</a>
                <a href="mailto:marketing@agence-imp.com" className="bg-transparent border-2 border-primary text-primary font-bold px-8 py-4 rounded-full text-lg hover:bg-primary/10">✉️ Nous Écrire</a>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}

export default MarketingDigital