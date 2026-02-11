import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const MentionsLegales = () => {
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
            Mentions Légales
          </h1>
          
          <div className="space-y-8 font-body text-light/70 leading-relaxed">
            
            <section>
              <h2 className="text-2xl font-bold text-light mb-4">1. Éditeur du site</h2>
              <p className="mb-2"><strong>Raison sociale :</strong> IMPERIAL </p>
              <p className="mb-2"><strong>Statut juridique :</strong> Entrepreneur individuel</p>
              <p className="mb-2"><strong>Siège social :</strong> [ADRESSE COMPLÈTE]</p>
              <p className="mb-2"><strong>SIRET :</strong> 90278659900016</p>
              <p className="mb-2"><strong>Email :</strong> contact.agenceimperial@gmail.com</p>
              <p className="mb-2"><strong>Téléphone :</strong> +33 [NUMÉRO]</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-light mb-4">2. Directeur de publication</h2>
              <p>DUFOUR LILIA</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-light mb-4">3. Hébergement</h2>
              <p className="mb-2"><strong>Hébergeur :</strong> OVH</p>
              <p className="mb-2"><strong>Adresse :</strong> 2 rue Kellermann, 59100 Roubaix, France</p>
              <p className="mb-2"><strong>Téléphone :</strong> 1007</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-light mb-4">4. Propriété intellectuelle</h2>
              <p>
                L'ensemble de ce site relève de la législation française et internationale 
                sur le droit d'auteur et la propriété intellectuelle. Tous les droits de 
                reproduction sont réservés, y compris pour les documents téléchargeables et 
                les représentations iconographiques et photographiques.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-light mb-4">5. Données personnelles</h2>
              <p>
                Conformément à la loi « Informatique et Libertés » du 6 janvier 1978 modifiée 
                et au Règlement Général sur la Protection des Données (RGPD), vous disposez 
                d'un droit d'accès, de rectification et de suppression des données vous concernant. 
                Pour exercer ce droit, contactez-nous à : contact.agenceimperial@gmail.com
              </p>
            </section>

          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default MentionsLegales