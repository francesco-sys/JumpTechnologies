import React from 'react'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '../utils/animations'
import { LogoCarousel } from './LogoCarousel'
import { ProductLogos } from './ProductLogos'
import { DynamicBackground } from './DynamicBackground'
import { Calendar, MapPin } from 'lucide-react'

export function Hero() {
  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault() // Prevent default anchor behavior
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <motion.section
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black"
      initial="initial"
      animate="animate"
      variants={staggerContainer}
    >
      <DynamicBackground />
      
      <div className="container mx-auto px-4 py-16 text-center relative z-10"> // Reduced padding
        
        <motion.h1 
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8"
          variants={fadeInUp}
        >
          <span className="gradient-text">Transform</span> <span className="text-gray-200">Your Business</span>
          <br />
          <span className="text-gray-200">into an</span> <span className="gradient-text">AI-Powered Enterprise</span>
        </motion.h1>

        <motion.p 
          className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed" // Reduced margin
          variants={fadeInUp}
        >
          Seamlessly integrate AI into your existing operations and unlock new opportunities.
          We help businesses evolve from traditional to AI-enhanced, delivering real results today.
        </motion.p>

        <motion.div 
          className="mt-10" // Reduced margin
          variants={fadeInUp} 
        >
          <motion.a
            onClick={handleScrollToContact}
            style={{ cursor: 'pointer' }} // Add pointer cursor as href is removed
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-white text-base font-semibold hover:opacity-90 transition-opacity shadow-lg" // Reduced padding and font size
            animate={{
              scale: [1, 1.03, 1], // Subtle pulse
              opacity: [1, 0.9, 1]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatType: "loop",
              ease: "easeInOut"
            }}
            whileHover={{ scale: 1.05 }} // Slightly larger scale on hover
            whileTap={{ scale: 0.95 }}
          >
            Contact Us
          </motion.a>
        </motion.div>

        <ProductLogos />
        
        <div className="mt-2"> // Further reduced margin
          <LogoCarousel />
        </div>



      </div>
    </motion.section>
  )
}