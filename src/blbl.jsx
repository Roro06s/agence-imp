     {/* Bénéfices */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div className="text-center mb-12" {...fadeInUp}>
            <h2 className="font-title text-3xl md:text-4xl font-bold mb-4">Les <span className="text-gradient">Bénéfices</span></h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }} className="bg-glass border border-primary/20 rounded-xl p-6 text-center">
                <div className="text-4xl mb-3">{benefit.icon}</div>
                <h4 className="font-title text-lg font-bold mb-2">{benefit.title}</h4>
                <p className="text-sm text-light/70">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


<section className="py-24">
  <div className="max-w-7xl mx-auto px-4">
    <motion.div 
      className="text-center mb-12"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="font-title text-3xl md:text-4xl font-bold mb-4">
        Les <span className="text-gradient">Bénéfices</span>
      </h2>
      <p className="font-body text-light/70">
        Ce que vous gagnez concrètement avec un audit professionnel.
      </p>
    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {benefits.map((benefit, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ 
            duration: 0.4,
            delay: i * 0.15,
          }}
          whileHover={{ y: -8 }}
          className="bg-glass border border-primary/20 rounded-xl p-6 text-center hover:border-primary/40 transition-all"
        >
          <div className="text-4xl mb-3">{benefit.icon}</div>
          <h4 className="font-title text-lg font-bold mb-2">{benefit.title}</h4>
          <p className="text-sm text-light/70">{benefit.description}</p>
        </motion.div>
      ))}
    </div>
  </div>
</section>