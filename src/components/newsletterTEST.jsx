{/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="py-12 border-t border-white/5"
        >
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-title text-2xl font-bold text-light mb-3">
              Restez Informés
            </h3>
            <p className="font-body text-light/60 text-sm mb-6">
              Recevez nos dernières actualités et conseils digitaux
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-5 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl text-light placeholder-light/40 focus:outline-none focus:border-primary/50 transition-all"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-gold text-dark font-bold rounded-xl hover:shadow-gold transition-all duration-300"
              >
                S'inscrire
              </motion.button>
            </form>
          </div>
        </motion.div>