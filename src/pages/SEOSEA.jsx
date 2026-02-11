import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import PaperPlane from '../components/PaperPlane'

const SEOSEA = () => {
  const navigate = useNavigate()
  
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    entreprise: '',
    telephone: '',
    siteWeb: '',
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
    { number: '93%', label: 'Des Expériences en Ligne Commencent sur Google' },
    { number: '75%', label: 'Ne Vont Jamais au-delà de la Page 1' },
    { number: '5.6x', label: 'Plus de Clics pour le Top 3 Google' },
    { number: '200+', label: 'Critères de Classement Google' },
  ]

  const seoVsSea = {
    seo: { title: 'SEO (Référencement Naturel)', icon: '🔍', avantages: ['Trafic gratuit et durable', 'Crédibilité et confiance', 'ROI long terme excellent', 'Effet cumulatif dans le temps'], inconvenients: ['Résultats après 3-6 mois', 'Travail continu nécessaire', 'Très concurrentiel'], idealpour: ['Stratégie long terme', 'Budget limité', 'Crédibilité', 'Trafic récurrent'] },
    sea: { title: 'SEA (Google Ads)', icon: '🎯', avantages: ['Résultats immédiats', 'Ciblage ultra-précis', 'Budget contrôlé', 'Tests A/B rapides'], inconvenients: ['Coût par clic', 'Trafic s\'arrête si budget = 0', 'Nécessite optimisation constante'], idealpour: ['Lancement produit', 'Promotions', 'Tests marché', 'Résultats rapides'] }
  }

  const services = [
    { category: 'SEO', icon: '🔍', items: [
      { title: 'Audit SEO Complet', description: 'Analyse technique approfondie de votre site : crawl, indexation, vitesse, mobile-first, structure, maillage interne.', livrables: ['Rapport 40+ pages', 'Liste priorisée', 'Recommandations'] },
      { title: 'Stratégie Mots-Clés', description: 'Recherche et sélection des mots-clés stratégiques pour votre activité.', livrables: ['50-200 mots-clés', 'Analyse concurrence', 'Mapping'] },
      { title: 'Optimisation On-Page', description: 'Optimisation pages : balises, structure, maillage interne.', livrables: ['10-50 pages', 'Réécriture', 'Suivi positions'] },
      { title: 'Contenus SEO', description: 'Articles de blog optimisés SEO.', livrables: ['4-8 articles/mois', '800-1500 mots', 'Optimisés'] },
      { title: 'Netlinking', description: 'Acquisition backlinks qualité.', livrables: ['5-15/mois', 'Forte autorité', 'Ancres naturelles'] },
      { title: 'SEO Local', description: 'Optimisation recherches locales.', livrables: ['GMB optimisé', 'Gestion avis', 'Citations'] }
    ]},
    { category: 'SEA', icon: '🎯', items: [
      { title: 'Google Ads', description: 'Campagnes Search haut Google.', livrables: ['Création campagnes', 'Groupes annonces', 'Rédaction'] },
      { title: 'Google Shopping', description: 'Campagnes Shopping e-commerce.', livrables: ['Flux produits', 'Campagnes', 'Smart Bidding'] },
      { title: 'Display', description: 'Campagnes display et remarketing.', livrables: ['Bannières', 'Audiences', 'Retargeting'] },
      { title: 'YouTube Ads', description: 'Publicités vidéo YouTube.', livrables: ['Campagnes vidéo', 'Ciblage', 'Suivi'] },
      { title: 'A/B Testing', description: 'Tests continus annonces.', livrables: ['Tests hebdo', 'Optimisation', 'QS'] },
      { title: 'Reporting', description: 'Dashboards et reporting.', livrables: ['Dashboard', 'Rapport mensuel', 'Recommandations'] }
    ]}
  ]

  const processSteps = [
    { number: '01', title: 'Audit & Analyse', description: 'Audit technique SEO complet. Analyse campagnes Google Ads. Étude concurrence.', duration: '1 semaine', icon: '🔍' },
    { number: '02', title: 'Stratégie', description: 'Définition stratégie SEO/SEA. Recherche mots-clés. Roadmap 6-12 mois.', duration: '1 semaine', icon: '📋' },
    { number: '03', title: 'Mise en Place', description: 'Corrections techniques SEO. Configuration Google Ads. Tracking.', duration: '2 semaines', icon: '⚙️' },
    { number: '04', title: 'Optimisation', description: 'Contenu SEO régulier. Backlinks. Optimisation Ads.', duration: 'Continu', icon: '🚀' },
    { number: '05', title: 'Reporting', description: 'Points mensuels. Reporting détaillé. Ajustements.', duration: 'Mensuel', icon: '📊' },
  ]

  const benefits = [
    { icon: '📈', title: 'Visibilité Maximale', description: 'Combiner SEO et SEA vous permet de dominer la page 1 de Google.', stat: 'Jusqu\'à 40% en plus' },
    { icon: '💰', title: 'ROI Optimisé', description: 'SEA génère résultats immédiats pendant que SEO construit trafic gratuit.', stat: 'Court ET long terme' },
    { icon: '🎯', title: 'Ciblage Précis', description: 'Atteignez les bonnes personnes au bon moment.', stat: '2-3x conversion' },
    { icon: '📊', title: 'Mesure', description: 'Tout est mesurable : positions, trafic, conversions.', stat: 'Transparence totale' },
    { icon: '🔄', title: 'Synergie', description: 'Les données Ads informent votre SEO et inversement.', stat: 'Apprentissage accéléré' },
    { icon: '🏆', title: 'Avantage', description: 'En faisant les deux, vous prenez l\'avantage.', stat: 'Dominance marché' },
  ]

  const caseStudies = [
    { type: 'SEO', title: 'Cabinet Avocat Paris', challenge: 'Cabinet invisible sur Google, concurrence forte.', actions: ['Audit SEO', '40 articles blog', 'Netlinking ciblé', 'SEO local'], results: ['1ère page 15 requêtes', 'Trafic x4 en 8 mois', '+12 demandes/mois', '#1 avocat Paris'], duration: '8 mois', icon: '⚖️' },
    { type: 'SEA', title: 'E-commerce Mobilier', challenge: 'Nouveau site devait générer ventes rapidement.', actions: ['Google Shopping', 'Search transactionnel', 'Remarketing', 'A/B testing'], results: ['180 ventes mois 1', 'CPC 0.45€', 'ROAS 4.2', 'QS 8/10'], duration: '3 mois', icon: '🛋️' },
    { type: 'SEO + SEA', title: 'SaaS RH B2B', challenge: 'Générer leads qualifiés rapidement ET long terme.', actions: ['Google Ads', 'SEO + contenus', 'Landing pages', 'Retargeting'], results: ['45 leads/mois', 'CPL 85€→32€', 'Organique 60%', 'Conversion 4.2%'], duration: '6 mois', icon: '💼' },
  ]

  const tools = [
    { name: 'Google Search Console', category: 'SEO' },
    { name: 'Google Analytics 4', category: 'Analytics' },
    { name: 'Google Ads', category: 'SEA' },
    { name: 'Semrush', category: 'SEO' },
    { name: 'Ahrefs', category: 'Backlinks' },
    { name: 'Screaming Frog', category: 'Audit' },
    { name: 'Tag Manager', category: 'Tracking' },
    { name: 'Hotjar', category: 'UX' },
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
      const response = await fetch('/backend/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nom: `${formData.prenom} ${formData.nom}`,
          email: formData.email,
          telephone: formData.telephone || '',
          entreprise: formData.entreprise || '',
          service: 'SEO & SEA',
          message: `${formData.objectifs}\n\nSite web: ${formData.siteWeb}`
        })
      })

      const result = await response.json()

      if (result.success) {
        setSubmitMessage({ type: 'success', text: '✅ Parfait ! Nous vous recontacterons sous 24h.' })
        setFormData({ nom: '', prenom: '', email: '', entreprise: '', telephone: '', siteWeb: '', objectifs: '', rgpd: false })
      } else {
        setSubmitMessage({ type: 'error', text: `❌ Erreur : ${result.message}` })
      }
    } catch (error) {
      setSubmitMessage({ type: 'error', text: '❌ Erreur de connexion.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-dark text-light min-h-screen">
      <PaperPlane />
      
      <motion.button onClick={() => navigate('/')} className="fixed top-32 left-8 z-50 flex items-center space-x-2 text-light/70 hover:text-primary transition-colors" whileHover={{ x: -5 }} aria-label="Retour">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        <span>Retour</span>
      </motion.button>

      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-32 pb-20">
        <img src="/images/seosea-hero.webp" alt="SEO SEA Google" className="absolute inset-0 w-full h-full object-cover z-0 opacity-30" width="1920" height="1080" />
        <motion.div className="absolute inset-0 z-0" animate={{ background: ['linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(6, 182, 212, 0.2) 100%)', 'linear-gradient(135deg, rgba(6, 182, 212, 0.2) 0%, rgba(16, 185, 129, 0.2) 100%)'] }} transition={{ duration: 8, repeat: Infinity, repeatType: 'reverse' }} />
        
        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
          <motion.div {...fadeInUp}>
            <h1 className="font-title text-5xl md:text-7xl font-bold mb-6">
              SEO & <span className="text-gradient bg-gradient-to-r from-green-400 via-cyan-400 to-teal-400 bg-clip-text">SEA</span>
            </h1>
            <p className="font-body text-xl md:text-2xl text-light/80 mb-8 max-w-3xl mx-auto">
              Dominez la première page de Google avec SEO et Google Ads.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {['Google SEO', 'Google Ads', 'Analytics', 'Semrush'].map((tech) => (
                <span key={tech} className="px-4 py-2 bg-glass border border-primary/30 rounded-full text-sm font-semibold">{tech}</span>
              ))}
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="#services" className="bg-gradient-to-r from-green-500 to-cyan-500 text-white font-bold px-8 py-4 rounded-full text-lg">Découvrir nos Services</a>
              <a href="#contact" className="bg-transparent border-2 border-green-400 text-green-400 font-bold px-8 py-4 rounded-full text-lg hover:bg-green-400/10">Audit SEO Gratuit</a>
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
                <div className="font-title text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400 mb-2">{stat.number}</div>
                <div className="font-body text-sm text-light/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO vs SEA */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">SEO vs SEA : <span className="text-gradient">Quelle Différence ?</span></h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div {...fadeInUp} className="bg-glass border border-primary/20 rounded-2xl p-8">
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">{seoVsSea.seo.icon}</div>
                <h3 className="font-title text-3xl font-bold">{seoVsSea.seo.title}</h3>
              </div>
              <div className="mb-6">
                <p className="text-sm font-semibold text-green-400 mb-3">✓ Avantages :</p>
                <ul className="space-y-2">{seoVsSea.seo.avantages.map((av, i) => (<li key={i} className="flex items-start gap-2 text-sm text-light/70"><span className="text-green-400 mt-1">●</span>{av}</li>))}</ul>
              </div>
              <div className="mb-6">
                <p className="text-sm font-semibold text-orange-400 mb-3">⚠ Inconvénients :</p>
                <ul className="space-y-2">{seoVsSea.seo.inconvenients.map((inc, i) => (<li key={i} className="flex items-start gap-2 text-sm text-light/70"><span className="text-orange-400 mt-1">●</span>{inc}</li>))}</ul>
              </div>
              <div className="border-t border-light/10 pt-4">
                <p className="text-sm font-semibold text-primary mb-3">Idéal pour :</p>
                <div className="flex flex-wrap gap-2">{seoVsSea.seo.idealpour.map((ideal, i) => (<span key={i} className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full">{ideal}</span>))}</div>
              </div>
            </motion.div>

            <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="bg-glass border border-secondary/20 rounded-2xl p-8">
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">{seoVsSea.sea.icon}</div>
                <h3 className="font-title text-3xl font-bold">{seoVsSea.sea.title}</h3>
              </div>
              <div className="mb-6">
                <p className="text-sm font-semibold text-green-400 mb-3">✓ Avantages :</p>
                <ul className="space-y-2">{seoVsSea.sea.avantages.map((av, i) => (<li key={i} className="flex items-start gap-2 text-sm text-light/70"><span className="text-green-400 mt-1">●</span>{av}</li>))}</ul>
              </div>
              <div className="mb-6">
                <p className="text-sm font-semibold text-orange-400 mb-3">⚠ Inconvénients :</p>
                <ul className="space-y-2">{seoVsSea.sea.inconvenients.map((inc, i) => (<li key={i} className="flex items-start gap-2 text-sm text-light/70"><span className="text-orange-400 mt-1">●</span>{inc}</li>))}</ul>
              </div>
              <div className="border-t border-light/10 pt-4">
                <p className="text-sm font-semibold text-secondary mb-3">Idéal pour :</p>
                <div className="flex flex-wrap gap-2">{seoVsSea.sea.idealpour.map((ideal, i) => (<span key={i} className="text-xs px-3 py-1 bg-secondary/10 text-secondary rounded-full">{ideal}</span>))}</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-gradient-to-b from-dark/95 to-dark">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">Nos Services <span className="text-gradient">SEO & SEA</span></h2>
          </motion.div>

          {services.map((cat, catIndex) => (
            <div key={catIndex} className="mb-16">
              <div className="flex items-center gap-4 mb-8">
                <div className="text-5xl">{cat.icon}</div>
                <h3 className="font-title text-3xl font-bold">Services <span className="text-primary">{cat.category}</span></h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cat.items.map((service, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }} className="bg-glass border border-primary/20 rounded-2xl p-6">
                    <h4 className="font-title text-xl font-bold mb-3">{service.title}</h4>
                    <p className="font-body text-sm text-light/70 mb-4">{service.description}</p>
                    <div className="border-t border-light/10 pt-4">
                      <p className="text-xs text-light/50 mb-2">Livrables :</p>
                      <ul className="space-y-1">{service.livrables.map((liv, idx) => (<li key={idx} className="flex items-center gap-2 text-xs text-light/60"><span className="text-primary">•</span>{liv}</li>))}</ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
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
      <section className="py-24 bg-gradient-to-b from-dark to-dark/95">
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
                  <span className="text-xs font-semibold text-primary">{b.stat}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">Ils Ont Réussi <span className="text-gradient">Sur Google</span></h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((study, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }} className="bg-glass border border-primary/20 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-4xl">{study.icon}</div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${study.type === 'SEO' ? 'bg-green-500/20 text-green-400' : study.type === 'SEA' ? 'bg-blue-500/20 text-blue-400' : 'bg-purple-500/20 text-purple-400'}`}>{study.type}</span>
                </div>
                <h3 className="font-title text-xl font-bold mb-3">{study.title}</h3>
                <div className="mb-4">
                  <p className="text-xs font-semibold text-primary mb-2">Défi :</p>
                  <p className="font-body text-sm text-light/70">{study.challenge}</p>
                </div>
                <div className="mb-4">
                  <p className="text-xs font-semibold text-primary mb-2">Actions :</p>
                  <ul className="space-y-1">{study.actions.map((act, idx) => (<li key={idx} className="flex items-start gap-2 text-xs text-light/60"><span className="text-primary mt-1">•</span>{act}</li>))}</ul>
                </div>
                <div className="border-t border-light/10 pt-4">
                  <p className="text-xs text-light/50 mb-3">Résultats ({study.duration}) :</p>
                  <div className="space-y-2">{study.results.map((res, idx) => (<div key={idx} className="text-xs bg-primary/5 rounded-lg p-2"><span className="font-semibold text-primary">{res}</span></div>))}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Outils */}
      <section className="py-16 bg-gradient-to-b from-dark/95 to-dark">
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
      <section id="contact" className="py-24 bg-gradient-to-br from-primary/10 via-dark to-secondary/10" id="hero">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div className="text-center mb-12" {...fadeInUp}>
            <h2 className="font-title text-4xl md:text-5xl font-bold mb-6">Audit SEO <span className="text-gradient">Gratuit</span></h2>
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
              <div><label className="block text-sm font-semibold mb-3 text-light">URL site web *</label><input type="url" name="siteWeb" value={formData.siteWeb} onChange={handleInputChange} placeholder="https://votre-site.com" required className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light focus:border-primary focus:outline-none" /></div>
              <div><label className="block text-sm font-semibold mb-3 text-light">Objectifs *</label><textarea name="objectifs" value={formData.objectifs} onChange={handleInputChange} rows={4} required className="w-full px-6 py-4 bg-dark/50 border border-light/10 rounded-xl text-light resize-none focus:border-primary focus:outline-none" /></div>
              <div className="flex items-start gap-3"><input type="checkbox" name="rgpd" checked={formData.rgpd} onChange={handleInputChange} required className="mt-1" id="rgpd" /><label htmlFor="rgpd" className="text-sm text-light/70">J'accepte que mes données soient utilisées pour être recontacté. *</label></div>
              <button type="submit" disabled={isSubmitting} className={`w-full font-bold px-8 py-5 rounded-full text-lg ${isSubmitting ? 'bg-gray-500 text-gray-300 cursor-not-allowed' : 'bg-gradient-gold text-dark'}`}>{isSubmitting ? '⏳ Analyse...' : '🔍 Recevoir Mon Audit Gratuit'}</button>
            </form>
          </motion.div>
        </div>
      </section>

    </div>
  )
}

export default SEOSEA