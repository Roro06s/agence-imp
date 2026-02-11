import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

const LiliaSection = () => {
  const [showSocialsLilia, setShowSocialsLilia] = useState(false)
  const [showSocialsLynn, setShowSocialsLynn] = useState(false)

  return (
    <section className="relative overflow-hidden bg-gradient-gold py-16 md:py-20">
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-dark via-dark/50 to-transparent z-20 pointer-events-none"></div>
      
      {/* Texte défilant en arrière-plan */}
      <div className="absolute top-[60%] left-0 right-0 flex overflow-hidden opacity-20">
        <motion.div
          animate={{
            x: [0, -2000],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            },
          }}
          className="flex gap-12 whitespace-nowrap"
        >
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex gap-12 items-center">
              <span className="font-title text-5xl md:text-6xl font-bold text-dark">★ BEST AGENCY #1</span>
              <span className="font-title text-5xl md:text-6xl font-bold text-dark">★ EXCELLENCE DIGITALE</span>
              <span className="font-title text-5xl md:text-6xl font-bold text-dark">★ INNOVATION AWARD</span>
              <span className="font-title text-5xl md:text-6xl font-bold text-dark">★ TOP RATED 2024</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Contenu principal */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* MOBILE : Layout en colonne */}
        <div className="md:hidden space-y-8">
          {/* Badge + Texte + Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-left mt-8"
          >
            <div className="inline-block bg-dark/10 px-4 py-2 rounded-full mb-4">
              <span className="font-body text-sm font-semibold text-dark">🏆 Award Winning Agency</span>
            </div>
            
            <p className="font-body text-lg text-dark/80 leading-relaxed mb-6">
              Dirigée par Lilia, notre agence primée vous accompagne vers l'excellence digitale avec 
              passion et expertise depuis plus de 3 ans. Chaque projet est une aventure unique où nous 
              mettons notre savoir-faire au service de votre vision, en créant des solutions digitales qui 
              résonnent avec votre audience et génèrent des résultats concrets.
            </p>
            
            {/* Stats */}
            
          </motion.div>

          {/* Photos Lilia + Lynn côte à côte */}
          <div className="flex items-start gap-4">
            {/* Photo Lilia */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative flex-shrink-0"
            >
              <motion.div whileHover={{ scale: 1.05 }} className="relative">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full bg-gradient-to-br from-dark/20 to-transparent blur-2xl"
                  style={{ width: '120%', height: '120%', left: '-10%', top: '-10%' }}
                />
                <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-dark/30 shadow-2xl">
                  <img src="/images/Lilia2.webp" alt="Lilia - CEO Agence IMP" className="w-full h-full object-contain grayscale" />
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                  className="absolute -bottom-3 -right-3 bg-dark text-primary font-body font-bold rounded-full shadow-xl border-2 border-primary overflow-hidden"
                >
                  <div className="relative px-4 py-2">
                    <AnimatePresence mode="wait">
                      {!showSocialsLilia ? (
                        <motion.div key="text" initial={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-1">
                          <motion.div exit={{ x: -50, opacity: 0, transition: { duration: 0.3 } }} className="text-center">
                            <div className="text-[10px] opacity-80">CEO</div>
                            <div className="text-sm font-title">Lilia</div>
                          </motion.div>
                          <motion.button
                            onClick={() => setShowSocialsLilia(true)}
                            whileHover={{ scale: 1.2, rotate: 90 }}
                            whileTap={{ scale: 0.9 }}
                            className="ml-1 w-5 h-5 rounded-full bg-primary text-dark flex items-center justify-center text-xs font-bold hover:bg-primary/80 transition-colors"
                          >
                            +
                          </motion.button>
                        </motion.div>
                      ) : (
                        <motion.div key="socials" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, delay: 0.1 }} className="flex items-center gap-2">
                          <motion.a href="https://www.linkedin.com/in/lilia-dufour-imperial/?originalSubdomain=fr" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.2, y: -2 }} whileTap={{ scale: 0.9 }} className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors">
                            <svg className="w-3 h-3 fill-primary" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                          </motion.a>
                          <motion.a href="https://twitter.com" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.2, y: -2 }} whileTap={{ scale: 0.9 }} className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors">
                            <svg className="w-3 h-3 fill-primary" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                          </motion.a>
                          <motion.a href="https://instagram.com" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.2, y: -2 }} whileTap={{ scale: 0.9 }} className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors">
                            <svg className="w-3 h-3 fill-primary" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                          </motion.a>
                          <motion.button onClick={() => setShowSocialsLilia(false)} whileHover={{ scale: 1.2, rotate: 90 }} whileTap={{ scale: 0.9 }} className="ml-1 w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold hover:bg-primary/30 transition-colors">×</motion.button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Photo Lynn (descendue) */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ scale: 1.05 }}
              className="relative flex-shrink-0 mt-8"
            >
              <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-dark/30 shadow-xl">
                <img src="/images/Lynn.webp" alt="Lynn - Community Manager" className="w-full h-full object-cover grayscale" />
              </div>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
                className="absolute -bottom-2 -right-2 bg-dark text-primary font-body font-semibold rounded-full shadow-xl border-2 border-primary overflow-hidden"
              >
                <div className="relative px-3 py-1.5">
                  <AnimatePresence mode="wait">
                    {!showSocialsLynn ? (
                      <motion.div key="text" initial={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-1">
                        <motion.div exit={{ x: -50, opacity: 0, transition: { duration: 0.3 } }} className="text-center">
                          <div className="text-[9px] opacity-80">CM</div>
                          <div className="text-xs font-title">Lynn</div>
                        </motion.div>
                        <motion.button onClick={() => setShowSocialsLynn(true)} whileHover={{ scale: 1.2, rotate: 90 }} whileTap={{ scale: 0.9 }} className="ml-1 w-4 h-4 rounded-full bg-primary text-dark flex items-center justify-center text-[10px] font-bold hover:bg-primary/80 transition-colors">+</motion.button>
                      </motion.div>
                    ) : (
                      <motion.div key="socials" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, delay: 0.1 }} className="flex items-center gap-1.5">
                        <motion.a href="https://www.linkedin.com/in/boiziaux-lynn-6895a5242/" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.2, y: -2 }} whileTap={{ scale: 0.9 }} className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors">
                          <svg className="w-2.5 h-2.5 fill-primary" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                        </motion.a>
                        <motion.a href="https://twitter.com" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.2, y: -2 }} whileTap={{ scale: 0.9 }} className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors">
                          <svg className="w-2.5 h-2.5 fill-primary" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                        </motion.a>
                        <motion.a href="https://instagram.com" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.2, y: -2 }} whileTap={{ scale: 0.9 }} className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors">
                          <svg className="w-2.5 h-2.5 fill-primary" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                        </motion.a>
                        <motion.button onClick={() => setShowSocialsLynn(false)} whileHover={{ scale: 1.2, rotate: 90 }} whileTap={{ scale: 0.9 }} className="ml-0.5 w-4 h-4 rounded-full bg-primary/20 text-primary flex items-center justify-center text-[10px] font-bold hover:bg-primary/30 transition-colors">×</motion.button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Texte Lynn */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-left"
          >
            <div className="inline-block bg-dark/10 px-4 py-2 rounded-full mb-3">
              <span className="font-body text-sm font-semibold text-dark">Lynn - Community Manager</span>
            </div>
            <p className="font-body text-base text-dark/80 leading-relaxed">
              Notre Community Manager gère notre présence digitale avec créativité et engagement, 
              créant du contenu impactant qui connecte avec votre audience. Elle développe des stratégies 
              de communication innovantes et anime nos communautés avec authenticité.
            </p>
          </motion.div>
        
        <div className="flex flex-wrap gap-6 mb-8 justify-center">
              <motion.div whileHover={{ scale: 1.1 }} className="text-center">
                <div className="font-title text-4xl font-bold text-dark">#1</div>
                <div className="font-body text-sm text-dark/70">Région</div>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} className="text-center">
                <div className="font-title text-4xl font-bold text-dark">120+</div>
                <div className="font-body text-sm text-dark/70">Clients</div>
              </motion.div>
              <motion.div whileHover={{ scale: 1.1 }} className="text-center">
                <div className="font-title text-4xl font-bold text-dark">98%</div>
                <div className="font-body text-sm text-dark/70">Satisfaction</div>
              </motion.div>
            </div>
            </div>

        {/* DESKTOP : Layout original */}
        <div className="hidden md:flex items-start justify-between gap-12">
          
          {/* Texte à gauche + Lynn en dessous */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-left space-y-24"
          >
            {/* Texte principal + Stats */}
            <div className="mt-24">
              <div className="inline-block bg-dark/10 px-4 py-2 rounded-full mb-6">
                <span className="font-body text-sm font-semibold text-dark">🏆 Award Winning Agency</span>
              </div>
              
              <p className="font-body text-lg md:text-xl text-dark/80 leading-relaxed max-w-xl mb-10">
                Dirigée par Lilia, notre agence primée vous accompagne vers l'excellence digitale avec
                 passion et expertise depuis plus de 3 ans. Chaque projet est une aventure unique où nous
                  mettons notre savoir-faire au service de votre vision, en créant des solutions digitales 
                  qui résonnent avec votre audience et génèrent des résultats concrets.
              </p>
              
              {/* Stats */}
              <div className="flex flex-wrap gap-8">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="text-center"
                >
                  <div className="font-title text-4xl md:text-5xl font-bold text-dark">#1</div>
                  <div className="font-body text-sm text-dark/70">Région</div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="text-center"
                >
                  <div className="font-title text-4xl md:text-5xl font-bold text-dark">120+</div>
                  <div className="font-body text-sm text-dark/70">Clients</div>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="text-center"
                >
                  <div className="font-title text-4xl md:text-5xl font-bold text-dark">98%</div>
                  <div className="font-body text-sm text-dark/70">Satisfaction</div>
                </motion.div>
              </div>
            </div>

            {/* Lynn - Photo à gauche + Texte à droite ÉTALÉ */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-start gap-20"
            >
              {/* Photo Lynn */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative flex-shrink-0 mt-12"
              >
                <div className="relative w-36 h-36 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-dark/30 shadow-xl">
                  <img
                    src="/images/Lynn.webp"
                    alt="Lynn - Community Manager"
                    className="w-full h-full object-cover grayscale"
                  />
                </div>

                {/* Badge CM avec bouton + */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
                  className="absolute -bottom-2 -right-2 bg-dark text-primary font-body font-semibold rounded-full shadow-xl border-2 border-primary overflow-hidden"
                >
                  <div className="relative px-4 py-2">
                    <AnimatePresence mode="wait">
                      {!showSocialsLynn ? (
                        <motion.div
                          key="text"
                          initial={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2"
                        >
                          <motion.div
                            exit={{ 
                              x: -50, 
                              opacity: 0,
                              transition: { duration: 0.3 }
                            }}
                            className="text-center"
                          >
                            <div className="text-[10px] opacity-80">Community Manager</div>
                            <div className="text-sm font-title">Lynn</div>
                          </motion.div>

                          {/* Bouton + */}
                          <motion.button
                            onClick={() => setShowSocialsLynn(true)}
                            whileHover={{ scale: 1.2, rotate: 90 }}
                            whileTap={{ scale: 0.9 }}
                            className="ml-2 w-5 h-5 rounded-full bg-primary text-dark flex items-center justify-center text-xs font-bold hover:bg-primary/80 transition-colors"
                          >
                            +
                          </motion.button>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="socials"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: 0.1 }}
                          className="flex items-center gap-2"
                        >
                          {/* Icônes sociales Lynn */}
                          <motion.a
                            href="https://www.linkedin.com/in/boiziaux-lynn-6895a5242/"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.2, y: -2 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors"
                          >
                            <svg className="w-3.5 h-3.5 fill-primary" viewBox="0 0 24 24">
                              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                            </svg>
                          </motion.a>

                          <motion.a
                            href="https://twitter.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.2, y: -2 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors"
                          >
                            <svg className="w-3.5 h-3.5 fill-primary" viewBox="0 0 24 24">
                              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                            </svg>
                          </motion.a>

                          <motion.a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.2, y: -2 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors"
                          >
                            <svg className="w-3.5 h-3.5 fill-primary" viewBox="0 0 24 24">
                              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                            </svg>
                          </motion.a>

                          {/* Bouton X pour fermer */}
                          <motion.button
                            onClick={() => setShowSocialsLynn(false)}
                            whileHover={{ scale: 1.2, rotate: 90 }}
                            whileTap={{ scale: 0.9 }}
                            className="ml-1 w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold hover:bg-primary/30 transition-colors"
                          >
                            ×
                          </motion.button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </motion.div>

              {/* Texte présentation Lynn */}
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="flex-1"
              >
                {/* Titre Lynn - Style Award */}
                <div className="inline-block bg-dark/10 px-8 py-2 rounded-full mb-4 mt-12">
                  <span className="font-body text-sm font-semibold text-dark">Lynn - Community Manager</span>
                </div>
                
                {/* Texte allongé et étalé */}
                <p className="w-full break-words font-body text-base md:text-lg text-dark/80 leading-relaxed">
                  Notre community Manager gère notre présence digitale avec créativité et engagement, 
                  créant du contenu impactant qui connecte avec votre audience. Elle développe des stratégies 
                  de communication innovantes et anime nos communautés avec authenticité.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Photo Lilia à droite */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex-shrink-0 mt-12"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              {/* Cercle de fond animé */}
              <motion.div
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 rounded-full bg-gradient-to-br from-dark/20 to-transparent blur-2xl"
                style={{ width: '120%', height: '120%', left: '-10%', top: '-10%' }}
              />

              {/* Image Lilia */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-dark/30 shadow-2xl">
                <img
                  src="/images/Lilia2.webp"
                  alt="Lilia - CEO Agence IMP"
                  className="w-full h-full object-contain grayscale"
                />
              </div>

              {/* Badge CEO */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                className="absolute -bottom-4 -right-4 bg-dark text-primary font-body font-bold rounded-full shadow-xl border-2 border-primary overflow-hidden"
              >
                <div className="relative px-6 py-3">
                  <AnimatePresence mode="wait">
                    {!showSocialsLilia ? (
                      <motion.div
                        key="text"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        <motion.div
                          exit={{ 
                            x: -50, 
                            opacity: 0,
                            transition: { duration: 0.3 }
                          }}
                          className="text-center"
                        >
                          <div className="text-xs opacity-80">CEO & Founder</div>
                          <div className="text-lg font-title">Lilia</div>
                        </motion.div>

                        <motion.button
                          onClick={() => setShowSocialsLilia(true)}
                          whileHover={{ scale: 1.2, rotate: 90 }}
                          whileTap={{ scale: 0.9 }}
                          className="ml-2 w-6 h-6 rounded-full bg-primary text-dark flex items-center justify-center text-sm font-bold hover:bg-primary/80 transition-colors"
                        >
                          +
                        </motion.button>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="socials"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                        className="flex items-center gap-3"
                      >
                        <motion.a
                          href="https://www.linkedin.com/in/lilia-dufour-imperial/?originalSubdomain=fr"
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.2, y: -2 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors"
                        >
                          <svg className="w-4 h-4 fill-primary" viewBox="0 0 24 24">
                            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                          </svg>
                        </motion.a>

                        <motion.a
                          href="https://twitter.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.2, y: -2 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors"
                        >
                          <svg className="w-4 h-4 fill-primary" viewBox="0 0 24 24">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                          </svg>
                        </motion.a>

                        <motion.a
                          href="https://instagram.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.2, y: -2 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors"
                        >
                          <svg className="w-4 h-4 fill-primary" viewBox="0 0 24 24">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                          </svg>
                        </motion.a>

                        <motion.button
                          onClick={() => setShowSocialsLilia(false)}
                          whileHover={{ scale: 1.2, rotate: 90 }}
                          whileTap={{ scale: 0.9 }}
                          className="ml-1 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold hover:bg-primary/30 transition-colors"
                        >
                          ×
                        </motion.button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default LiliaSection