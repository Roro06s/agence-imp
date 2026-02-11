// BackgroundPalms.jsx - Palmiers subtils pour l'arrière-plan global

const BackgroundPalms = () => {
  return (
    <div className="fixed inset-0 overflow-hidden opacity-15 pointer-events-none z-10">

      {/* Palmier bas gauche - visible sur mobile et desktop */}
      <img 
        src="/images/palm-1.webp" 
        alt="" 
        className="absolute -bottom-20 -left-20 w-[500px] h-auto grayscale invert brightness-50 blur-[1px]
                   sm:-bottom-20 sm:-left-20 sm:w-[500px]"
      />

      {/* Palmier bas droit (palm-4) - visible sur mobile et desktop */}
      <img 
        src="/images/palm-4.webp" 
        alt="" 
        className="absolute -bottom-20 right-0 w-[280px] h-auto grayscale invert brightness-50 blur-[1px] opacity-60
                   sm:-bottom-28 sm:right-28 sm:w-[280px]"
      />

      {/* Palmier haut droit - caché sur mobile */}
      <img 
        src="/images/palm-2.webp" 
        alt="" 
        className="hidden sm:block absolute -bottom-20 right-0 w-[350px] h-auto grayscale invert brightness-50 blur-[1px] opacity-70"
      />

      {/* Palmier centre gauche - caché sur mobile */}
      <img 
        src="/images/palm-3.webp" 
        alt="" 
        className="hidden sm:block absolute -bottom-20 left-1/4 w-[300px] h-auto grayscale invert brightness-40 blur-[2px] opacity-50"
      />


      {/* Palmier haut gauche - caché sur mobile */}
 
    </div>
  )
}

export default BackgroundPalms
