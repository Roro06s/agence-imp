import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

const PaperPlane = () => {
  const planeRef = useRef(null)
  const [isMobile, setIsMobile] = useState(false)
  
  const { scrollYProgress } = useScroll({
    target: planeRef,
    offset: ["start start", "end start"],
   
  })

  // ✅ Détection mobile pour adapter la trajectoire
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // ✅ Trajectoire adaptative selon l'écran
  const planeX = useTransform(
    scrollYProgress, 
    [0, 0.25, 0.5, 0.7], 
    isMobile 
      ? [-50, 100, 300, 500]      // Mobile : valeurs plus petites
      : [-100, 200, 600, 1400]    // Desktop : valeurs originales
  )
  
  const planeY = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.7], [-50, 150, -100, -400])
  const planeRotate = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.7], [45, 10, -30, -60])
  const planeOpacity = useTransform(scrollYProgress, [0, 0.05, 0.6, 0.7], [0, 1, 1, 0])

  // ✅ Trainée plus courte sur mobile
  const trailWidth = useTransform(
    scrollYProgress, 
    [0, 0.05, 0.5], 
    isMobile ? [0, 150, 150] : [0, 300, 300]
  )

  return (
    <>
      {/* Élément invisible pour le scroll tracking */}
      <div ref={planeRef} className="absolute top-0 left-0 w-full h-[200vh] pointer-events-none"
       />
      
      {/* Avion en papier avec trainée */}
      <motion.div
        style={{ 
          x: planeX, 
          y: planeY, 
          rotate: planeRotate,
          opacity: planeOpacity,
        }}
        className="fixed top-0 left-0 z-50 pointer-events-none"
      >
        {/* Trainée de l'avion */}
        <motion.div
          className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-primary via-primary/50 to-transparent blur-sm"
          style={{
            width: trailWidth,
            opacity: useTransform(scrollYProgress, [0, 0.05, 0.5, 0.7], [0, 0.8, 0.8, 0])
          }}
        />
        
        {/* SVG Avion en papier - ✅ Plus petit sur mobile */}
        <svg 
          width={isMobile ? "60" : "100"} 
          height={isMobile ? "60" : "100"} 
          viewBox="0 0 24 24" 
          fill="none" 
          className="drop-shadow-2xl"
        >
          <path 
            d="M2 21L23 12L2 3V10L17 12L2 14V21Z" 
            fill="#D4AF37"
            stroke="#D4AF37"
            strokeWidth="0.5"
          />
          <path 
            d="M2 21L23 12L2 3V10L17 12L2 14V21Z" 
            fill="url(#shine)"
            opacity="0.5"
          />
          <defs>
            <linearGradient id="shine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="white" stopOpacity="0.8"/>
              <stop offset="100%" stopColor="white" stopOpacity="0"/>
            </linearGradient>
          </defs>
        </svg>
      </motion.div>
    </>
  )
}

export default PaperPlane