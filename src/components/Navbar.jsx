import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    const sectionId = href.replace('#', '')

    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        const section = document.getElementById(sectionId)
        if (section) section.scrollIntoView({ behavior: 'smooth' })
      }, 500)
    } else {
      const section = document.getElementById(sectionId)
      if (section) section.scrollIntoView({ behavior: 'smooth' })
    }

    setIsMobileMenuOpen(false)
  }

  const handleServiceClick = (route) => {
    navigate(route)
    setIsServicesOpen(false)
    setIsMobileMenuOpen(false)
  }

  const services = [
    { name: 'Intelligence Artificielle', route: '/services/intelligence-artificielle' },
    { name: 'Audit & Stratégie', route: '/services/audit-strategie' },
    { name: 'Création & Design', route: '/services/creation-design' },
    { name: 'Développement', route: '/services/developpement' },
    { name: 'SEO & SEA', route: '/services/seo-sea' },
    { name: 'Marketing Digital', route: '/services/marketing-digital' },
    { name: 'Formations', route: '/services/formations' },
    { name: 'Accompagnement Premium', route: '/services/accompagnement-premium' },
  ]

  const navLinks = [
    { name: 'Accueil', href: '#hero' },
    { name: 'À propos', href: '#about' },
    { name: 'Services', isDropdown: true, href: '#services' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-dark/95 backdrop-blur-lg shadow-gold' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo - ✅ TAILLE AUGMENTÉE EN MOBILE */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center cursor-pointer"
              onClick={() => navigate('/')}
            >
              <img 
                src="/images/logos2.webp" 
                alt="Logo Agence IMP" 
                className="md:h-35 md:w-44" 
                width="150"
                height="550"
                loading="eager"
              />
            </motion.div>

            {/* Liens Desktop */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link, index) => (
                link.isDropdown ? (
                  // ✅ MENU DROPDOWN CLASSIQUE (plus de glass card)
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setIsServicesOpen(true)}
                    onMouseLeave={() => setIsServicesOpen(false)}
                  >
                    <motion.button
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="font-body text-light hover:text-primary transition-colors duration-300 relative group flex items-center gap-1"
                    >
                      {link.name}
                      <svg 
                        className={`w-4 h-4 transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                    </motion.button>

                    {/* ✅ Dropdown Desktop - MENU CLASSIQUE OPAQUE */}
                    <AnimatePresence>
                      {isServicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 bg-dark border-2 border-primary/40 rounded-2xl shadow-2xl overflow-hidden"
                        >
                          <div className="p-4 grid grid-cols-1 gap-2">
                            {services.map((service, i) => (
                              <motion.button
                                key={service.name}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                onClick={() => handleServiceClick(service.route)}
                                className="flex items-center gap-3 p-3 rounded-xl hover:bg-primary/20 transition-all duration-300 text-left group"
                              >
                                <div className="w-1.5 h-1.5 rounded-full bg-primary group-hover:scale-150 transition-transform duration-300"></div>
                                <span className="font-body text-light group-hover:text-primary transition-colors duration-300 text-sm">
                                  {service.name}
                                </span>
                              </motion.button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  // Lien normal
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.1 }}
                    className="font-body text-light hover:text-primary transition-colors duration-300 relative group"
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
                  </motion.a>
                )
              ))}
              
              {/* Bouton CTA */}
              <motion.button
                onClick={(e) => handleNavClick(e, '#contact')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-gold text-dark font-body font-semibold px-6 py-2.5 rounded-full hover:shadow-gold transition-all duration-300"
              >
                Devis Gratuit
              </motion.button>
            </div>

            {/* Burger Menu Mobile */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-primary focus:outline-none"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-dark/98 backdrop-blur-lg border-t border-primary/20"
            >
              <div className="px-4 py-6 space-y-4 max-h-[80vh] overflow-y-auto">
                {/* Accueil */}
                <motion.a
                  href="#hero"
                  onClick={(e) => handleNavClick(e, '#hero')}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="block font-body text-light hover:text-primary transition-colors duration-300 text-lg"
                >
                  Accueil
                </motion.a>

                {/* À propos */}
                <motion.a
                  href="#about"
                  onClick={(e) => handleNavClick(e, '#about')}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="block font-body text-light hover:text-primary transition-colors duration-300 text-lg"
                >
                  À propos
                </motion.a>

                {/* ✅ Services Mobile - ALIGNÉ À GAUCHE COMME LES AUTRES */}
                <div>
                  <motion.button
                    onClick={() => setIsServicesOpen(!isServicesOpen)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="font-body text-light hover:text-primary transition-colors duration-300 text-lg flex justify-center items-center gap-2 w-full"
                  >
                    Services
                    <svg 
                      className={`w-5 h-5 transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`}
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </motion.button>

                  {/* Sous-menu Services Mobile */}
                  <AnimatePresence>
                    {isServicesOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-3 ml-4 space-y-3 overflow-hidden"
                      >
                        {services.map((service, i) => (
                          <motion.button
                            key={service.name}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            onClick={() => handleServiceClick(service.route)}
                            className="flex items-center gap-3 w-full p-3 rounded-xl bg-glass hover:bg-primary/10 transition-all duration-300 text-left"
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                            <span className="font-body text-light text-sm">{service.name}</span>
                          </motion.button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Contact */}
                <motion.a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, '#contact')}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="block font-body text-light hover:text-primary transition-colors duration-300 text-lg"
                >
                  Contact
                </motion.a>

                {/* Bouton CTA Mobile */}
                <motion.button
                  onClick={(e) => handleNavClick(e, '#contact')}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="w-full bg-gradient-gold text-dark font-body font-semibold px-6 py-3 rounded-full hover:shadow-gold transition-all duration-300"
                >
                  Devis Gratuit
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  )
}

export default Navbar