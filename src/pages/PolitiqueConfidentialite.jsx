import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const PolitiqueConfidentialite = () => {
  const navigate = useNavigate()
  
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="bg-dark text-light min-h-screen">
      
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

      <div className="max-w-4xl mx-auto px-4 py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-title text-4xl md:text-5xl font-bold mb-12 text-gradient">
            Politique de Confidentialité
          </h1>
          
          <div className="space-y-8 font-body text-light/70 leading-relaxed">
            
            <section>
              <h2 className="text-2xl font-bold text-light mb-4">1. Collecte des données</h2>
              <p className="mb-4">
                Nous collectons les données personnelles suivantes lorsque vous remplissez 
                nos formulaires de contact :
              </p>
              <ul className="list-disc ml-6 space-y-2">
                <li>Nom et prénom</li>
                <li>Adresse email</li>
                <li>Numéro de téléphone (facultatif)</li>
                <li>Nom de l'entreprise (facultatif)</li>
                <li>Message</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-light mb-4">2. Utilisation des données</h2>
              <p className="mb-4">Vos données personnelles sont utilisées uniquement pour :</p>
              <ul className="list-disc ml-6 space-y-2">
                <li>Répondre à vos demandes de contact</li>
                <li>Vous envoyer des devis ou propositions commerciales</li>
                <li>Améliorer nos services</li>
                <li>Respecter nos obligations légales</li>
              </ul>
              <p className="mt-4">
                Nous ne vendons, ne louons ni ne partageons vos données personnelles 
                avec des tiers sans votre consentement explicite.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-light mb-4">3. Durée de conservation</h2>
              <p>
                Vos données sont conservées pendant la durée nécessaire à la gestion de 
                votre demande, puis archivées conformément aux obligations légales (3 ans maximum).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-light mb-4">4. Vos droits (RGPD)</h2>
              <p className="mb-4">
                Conformément au Règlement Général sur la Protection des Données (RGPD), 
                vous disposez des droits suivants :
              </p>
              <ul className="list-disc ml-6 space-y-2">
                <li><strong>Droit d'accès :</strong> obtenir une copie de vos données</li>
                <li><strong>Droit de rectification :</strong> corriger vos données inexactes</li>
                <li><strong>Droit à l'effacement :</strong> supprimer vos données</li>
                <li><strong>Droit d'opposition :</strong> vous opposer au traitement de vos données</li>
                <li><strong>Droit à la portabilité :</strong> récupérer vos données dans un format structuré</li>
              </ul>
              <p className="mt-4">
                Pour exercer ces droits, contactez-nous à : 
                <a href="mailto:contact.agenceimperial@gmail.com" className="text-primary hover:underline ml-1">
                  contact.agenceimperial@gmail.com
                </a>
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-light mb-4">5. Cookies</h2>
              <p>
                Ce site n'utilise pas de cookies de tracking ou de publicité. 
                Seuls des cookies techniques strictement nécessaires au fonctionnement 
                du site peuvent être utilisés.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-light mb-4">6. Sécurité</h2>
              <p>
                Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles 
                pour protéger vos données contre tout accès non autorisé, modification, 
                divulgation ou destruction.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-light mb-4">7. Contact</h2>
              <p>
                Pour toute question concernant cette politique de confidentialité, 
                contactez-nous à : contact.agenceimperial@gmail.com
              </p>
            </section>

            <section className="bg-white/5 p-6 rounded-xl border border-primary/20">
              <p className="text-sm text-light/60">
                Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
              </p>
            </section>

          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default PolitiqueConfidentialite