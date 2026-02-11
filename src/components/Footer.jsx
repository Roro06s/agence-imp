import { motion } from 'framer-motion'
import { FaLinkedin, FaInstagram, FaFacebookF, FaTwitter, FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaArrowUp, FaTiktok } from 'react-icons/fa'
import { Link } from 'react-router-dom'
const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Accueil', href: '#hero' },
    { name: 'À propos', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Réalisations', href: '#realisations' },
    { name: 'Contact', href: '#contact' },
  ]

  const services = [
    { name: 'Formations', href: '/services/formations' },
    { name: 'Audit & Stratégie', href: '/services/audit-strategie' },
    { name: 'Création & Design', href: '/services/creation-design' },
    { name: 'Développement', href: '/services/developpement' },
    { name: 'Intelligence Artificielle', href: '/services/intelligence-artificielle' },
    { name: 'SEO & SEA', href: '/services/seo-sea' },
    { name: 'Marketing Digital', href: '/services/marketing-digital' },
  ]

  const socialLinks = [
    { 
      name: 'LinkedIn', 
      icon: FaLinkedin, 
      href: 'https://www.linkedin.com/company/imperialagency/',
      hoverColor: 'hover:bg-[#0A66C2]'
    },
    { 
      name: 'Instagram', 
      icon: FaInstagram, 
      href: 'https://www.instagram.com/agence_imperial/',
      hoverColor: 'hover:bg-gradient-to-br hover:from-[#F58529] hover:via-[#E4405F] hover:to-[#C13584]'
    },
    { 
      name: 'Facebook', 
      icon: FaFacebookF, 
      href: 'https://www.facebook.com/agenceimperial.contact',
      hoverColor: 'hover:bg-[#1877F2]'
    },
    { 
      name: 'TikTok', 
      icon: FaTiktok, 
      href: 'https://www.tiktok.com/@agence.imperial?_t=ZN-90CyQuOxzfC&_r=1',
      hoverColor: 'hover:bg-[#F21D2B]'
    },
  ]

  const contactInfo = [
    { icon: FaEnvelope, text: 'Contact@agenceimperial.fr', href: 'mailto:Contact@agenceimperial.fr' },
    { icon: FaPhone, text: '06.66.38.02.43', href: 'tel:+33666380243' },
    { icon: FaMapMarkerAlt, text: 'Fréjus, France', href: null },
    { icon: FaClock, text: 'Lun-Ven: 9h-19h', href: null },
  ]

  return (
    <footer className="relative bg-dark overflow-hidden">
      
      {/* Bande Newsletter élégante */}
      <div className="relative bg-black/50 backdrop-blur-sm border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="font-title text-xl md:text-2xl font-semibold text-light mb-1">
                Adhérez à notre Newsletter !
              </h3>
              <p className="font-body text-light/50 text-sm">
                Restez informé de nos actualités et offres exclusives .  📬
              </p>
            </div>
            
            <a  href="https://e53cc537.sibforms.com/serve/MUIFAD5UyDwYh9kTScGx1WRfJYsoRdJX-8n9qXBz3z0Kl0uGLzOxKFSw2cYXZQefjO3cuRq3_l8b2iJpb6cQTMDer_Gld4vM9wXpkGRcH2-y6beCEyt3Gb4MwUjlhp_mo7b2jDSadOJtgzmKfXHDBj7laJQGxODz6oFAVQ-ijTCHp2HHC7nNmtgr7_8xpBVot_wDPGtrdhKSiRyf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-gold text-dark font-body font-semibold px-6 py-3 rounded-lg text-sm transition-opacity duration-300 hover:opacity-90 flex items-center gap-2"
            >
              <FaEnvelope />
              S'abonner
            </a>
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(212, 175, 55, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(212, 175, 55, 0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}></div>
        </div>

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-64 bg-gradient-radial from-primary/10 via-transparent to-transparent opacity-30"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-4 flex flex-col items-center "
            >
              <div className="mb-0 ml-2">
                <img 
                  src="/images/logo1.webp" 
                  alt="Logo Agence Imperial" 
                  className="h-auto w-auto"
                  width="200" height="64"
                />
              </div>
              <p className="font-body text-light/60 text-sm leading-relaxed mb-8 max-w-xs">
                Votre partenaire 360° pour une transformation digitale réussie. 
                Excellence, innovation et résultats mesurables.
              </p>
              <div className="flex items-center space-x-3">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon
                  return (
                    
                    <a  key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-11 h-11 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl flex items-center justify-center text-light/70 hover:text-white hover:border-primary/50 ${social.hoverColor} transition-all duration-300`}
                      title={social.name}
                    >
                      <Icon className="text-lg" />
                    </a>
                  )
                })}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-2"
            >
              <h3 className="font-title text-lg font-bold text-light mb-6 relative inline-block ml-5">
                Navigation
                <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-primary to-transparent"></span>
              </h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                  <a  
                      href={link.href}
                      className="font-body text-sm text-light/60 hover:text-primary transition-colors duration-300 inline-flex items-center group"
                    >
                      <span className="w-0 group-hover:w-2 h-0.5 bg-primary mr-0 group-hover:mr-2 transition-all duration-300"></span>
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="lg:col-span-3"
            >
              <h3 className="font-title text-lg font-bold text-light mb-6 relative inline-block">
                Nos Services
                <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-primary to-transparent"></span>
              </h3>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    
                 <Link to={service.href}
                      className="font-body text-sm text-light/60 hover:text-primary transition-colors duration-300 inline-flex items-center group"
                    >
                      <span className="w-1 h-1 bg-primary/50 rounded-full mr-2 group-hover:scale-150 transition-transform duration-300"></span>
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="lg:col-span-3"
            >
              <h3 className="font-title text-lg font-bold text-light mb-6 relative inline-block mr-24">
                Contactez-nous
                <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-gradient-to-r from-primary to-transparent"></span>
              </h3>
              <div className="space-y-4">
                {contactInfo.map((item, index) => {
                  const Icon = item.icon
                  const content = (
                    <>
                      <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                        <Icon className="text-primary text-sm" />
                      </div>
                      <span className="font-body text-sm text-light/60 group-hover:text-light transition-colors">
                        {item.text}
                      </span>
                    </>
                  )

                  return item.href ? (
                    
                  <a    key={index}
                      href={item.href}
                      className="flex items-center space-x-3 group"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={index} className="flex items-center space-x-3 group">
                      {content}
                    </div>
                  )
                })}
              </div>
            </motion.div>

          </div>

          <div className="border-t border-white/5"></div>

          <div className="py-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              
              <p className="font-body text-sm text-light/40">
                © {currentYear} <span className="text-primary font-semibold">Agence Imperial</span>. Tous droits réservés.
              </p>

              <div className="flex flex-wrap justify-center gap-6 font-body text-sm text-light/40">
                <Link to={"/mentions-legales"} className="hover:text-primary transition-colors duration-300">
                  Mentions légales
                </Link>
                <Link to="/politique-confidentialite" className="hover:text-primary transition-colors duration-300">
                  Confidentialité
                </Link>
                <a href="#" className="hover:text-primary transition-colors duration-300">
                  CGV
                </a>
                <a href="#" className="hover:text-primary transition-colors duration-300">
                  Cookies
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>

      
     <a   href="#hero"
        className="fixed bottom-8 right-8 bg-gradient-gold text-dark w-14 h-14 rounded-full flex items-center justify-center shadow-gold hover:shadow-2xl transition-all duration-300 z-50 group"
      >
        <FaArrowUp className="text-xl group-hover:-translate-y-1 transition-transform" />
      </a>

    </footer>
  )
}

export default Footer