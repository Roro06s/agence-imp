import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    entreprise: '',
    service: '',
    message: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)
    setErrorMessage('')
    
    try {
      // 🔥 CONNEXION AU BACKEND PHP - URL CORRIGÉE
      const response = await fetch('https://agenceimperial.fr/backend/api/contact.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      // 🔍 DEBUG : Afficher la réponse dans la console
      console.log('Réponse du serveur:', data)

      if (data.success) {
        // ✅ Succès
        setSubmitStatus('success')
        setFormData({
          nom: '',
          email: '',
          telephone: '',
          entreprise: '',
          service: '',
          message: '',
        })
      } else {
        // ❌ Erreur du serveur
        setSubmitStatus('error')
        
        // Afficher les erreurs de validation détaillées si disponibles
        if (data.errors && typeof data.errors === 'object') {
          const errorList = Object.entries(data.errors)
            .map(([field, error]) => `${field}: ${error}`)
            .join(' | ')
          setErrorMessage(`${data.message} - ${errorList}`)
        } else {
          setErrorMessage(data.message || 'Une erreur est survenue')
        }
        
        console.error('Erreurs de validation:', data.errors)
      }
      
    } catch (error) {
      // ❌ Erreur réseau
      console.error('Erreur:', error)
      setSubmitStatus('error')
      setErrorMessage('Impossible de contacter le serveur.')
    } finally {
      setIsSubmitting(false)
      
      // Effacer le message après 5 secondes
      if (submitStatus === 'success') {
        setTimeout(() => setSubmitStatus(null), 5000)
      }
    }
  }

  const services = [
    'Audit & Stratégie',
    'Création & Design',
    'Développement',
    'Intelligence Artificielle',
    'SEO & SEA',
    'Marketing Digital',
    'Formation',
    'Accompagnement Premium',
  ]

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'Contact@agenceimperial.fr',
      link: 'mailto:Contact@agenceimperial.fr',
    },
    {
      icon: '📱',
      title: 'Téléphone',
      value: '06.66.38.02.43',
      link: 'tel:+33666380243',
    },
    {
      icon: '📍',
      title: 'Adresse',
      value: 'Fréjus, France',
      link: null,
    },
  ]

  return (
    <section id="contact" ref={ref} className="relative py-24 bg-dark overflow-hidden">
      
      {/* Effet de fond */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block font-body text-white text-sm uppercase tracking-widest mb-4">
            Contact
          </span>
          <h2 className="font-title text-4xl md:text-5xl lg:text-6xl font-bold text-light mb-6">
            Démarrons Votre{' '}
            <span className="text-gradient">Projet Ensemble</span>
          </h2>
          <p className="font-body text-lg text-light/70 max-w-3xl mx-auto leading-relaxed">
            Parlez-nous de votre projet et recevez un devis gratuit sous 24h
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Formulaire */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Nom */}
              <div>
                <label htmlFor="nom" className="block font-body text-sm text-light/80 mb-2">
                  Nom complet *
                </label>
                <input
                  type="text"
                  id="nom"
                  name="nom"
                  value={formData.nom}
                  onChange={handleChange}
                  required
                  className="w-full bg-glass backdrop-blur-sm border border-primary/20 rounded-xl px-4 py-3 text-light font-body focus:outline-none focus:border-primary/50 transition-all duration-300"
                  placeholder="Jean Dupont"
                />
              </div>

              {/* Email & Téléphone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="block font-body text-sm text-light/80 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-glass backdrop-blur-sm border border-primary/20 rounded-xl px-4 py-3 text-light font-body focus:outline-none focus:border-primary/50 transition-all duration-300"
                    placeholder="jean@exemple.fr"
                  />
                </div>
                <div>
                  <label htmlFor="telephone" className="block font-body text-sm text-light/80 mb-2">
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    id="telephone"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleChange}
                    className="w-full bg-glass backdrop-blur-sm border border-primary/20 rounded-xl px-4 py-3 text-light font-body focus:outline-none focus:border-primary/50 transition-all duration-300"
                    placeholder="+33 6 12 34 56 78"
                  />
                </div>
              </div>

              {/* Entreprise & Service */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="entreprise" className="block font-body text-sm text-light/80 mb-2">
                    Entreprise
                  </label>
                  <input
                    type="text"
                    id="entreprise"
                    name="entreprise"
                    value={formData.entreprise}
                    onChange={handleChange}
                    className="w-full bg-glass backdrop-blur-sm border border-primary/20 rounded-xl px-4 py-3 text-light font-body focus:outline-none focus:border-primary/50 transition-all duration-300"
                    placeholder="Nom de votre entreprise"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block font-body text-sm text-light/80 mb-2">
                    Service souhaité *
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full bg-glass backdrop-blur-sm border border-primary/20 rounded-xl px-4 py-3 text-light font-body focus:outline-none focus:border-primary/50 transition-all duration-300"
                  >
                    <option value="">Sélectionner...</option>
                    {services.map((service, index) => (
                      <option key={index} value={service}>{service}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block font-body text-sm text-light/80 mb-2">
                  Votre message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full bg-glass backdrop-blur-sm border border-primary/20 rounded-xl px-4 py-3 text-light font-body focus:outline-none focus:border-primary/50 transition-all duration-300 resize-none"
                  placeholder="Décrivez votre projet..."
                />
              </div>

              {/* Bouton Submit */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                className={`w-full bg-gradient-gold text-dark font-body font-bold px-8 py-4 rounded-full text-lg shadow-gold hover:shadow-2xl transition-all duration-300 ${
                  isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? 'Envoi en cours...' : 'Envoyer la demande'}
              </motion.button>

              {/* Message de confirmation/erreur */}
              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-primary/20 border border-primary/50 rounded-xl p-4 text-center"
                >
                  <p className="font-body text-primary font-semibold">
                    ✓ Message envoyé avec succès ! Nous vous répondrons sous 24h.
                  </p>
                </motion.div>
              )}
              
              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-red-500/20 border border-red-500/50 rounded-xl p-4 text-center"
                >
                  <p className="font-body text-red-400 font-semibold">
                    ✗ {errorMessage}
                  </p>
                </motion.div>
              )}

            </form>
          </motion.div>

          {/* Informations de contact */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-8"
          >
            
            {/* Carte principale */}
            <div className="bg-gradient-gold rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute inset-0 shimmer opacity-20"></div>
              <div className="relative z-10">
                <h3 className="font-title text-3xl font-bold text-dark mb-4">
                  Contactez-nous Directement
                </h3>
                <p className="font-body text-dark/80 mb-6">
                  Notre équipe est disponible pour répondre à toutes vos questions
                </p>
                
                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ x: 5 }}
                      className="flex items-start space-x-4"
                    >
                      <span className="text-3xl">{info.icon}</span>
                      <div>
                        <p className="font-body text-sm text-dark/60">{info.title}</p>
                        {info.link ? (
                          <a
                            href={info.link}
                            className="font-body font-semibold text-dark hover:text-dark/80 transition-colors"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="font-body font-semibold text-dark">{info.value}</p>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Horaires */}
            <div className="bg-glass backdrop-blur-sm border border-primary/20 rounded-2xl p-8">
              <h4 className="font-title text-2xl font-bold text-light mb-4">
                Nos Horaires
              </h4>
              <div className="space-y-3 font-body text-light/70">
                <div className="flex justify-between">
                  <span>Lundi - Vendredi</span>
                  <span className="text-primary font-semibold">9h - 19h</span>
                </div>
                <div className="flex justify-between">
                  <span>Samedi</span>
                  <span className="text-light/50">Fermé</span>
                </div>
                <div className="flex justify-between">
                  <span>Dimanche</span>
                  <span className="text-light/50">Fermé</span>
                </div>
              </div>
            </div>

            {/* Badge réponse rapide */}
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="bg-glass backdrop-blur-sm border border-primary/20 rounded-2xl p-6 text-center"
            >
              <div className="text-5xl mb-3">⚡</div>
              <p className="font-body text-primary font-bold text-lg">
                Réponse sous 48h garantie
              </p>
             
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default Contact