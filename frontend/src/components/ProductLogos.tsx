import React from 'react'
import { motion } from 'framer-motion'
import { fadeInUp } from '../utils/animations'
const products = [
  {
    name: 'JUMP Discovery',
    logo: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/jump_profile-logo-tagline-01%402x.png?alt=media&token=95fd4be2-db12-4e6c-b359-07591542d29a',
    url: 'https://www.jumpdiscovery.com'
  },
  {
    name: 'Tagyfy',
    logo: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/jump_tagifyAi_1.1_positive.png?alt=media&token=40d8b4c7-7c1b-4512-91a8-7ade83dc5dc6',
    url: 'https://www.tagifyai.com'
  },
  {
    name: 'Kuerify',
    logo: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/Products%2Fkuerify-logo%20(2).png?alt=media&token=a5ae1879-164c-4b56-9810-b4b4a2387373',
    url: 'https://kuerify.com'
  },
  {
    name: 'Pulse Marketing AI',
    logo: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/Products%2FPulseMarketingAI_transparent.png?alt=media&token=c9bf67ed-93a9-4d93-bab6-2c6681718d16',
    url: 'https://www.pulsemarketingai.com/'
  },
  {
    name: 'rylei.ai',
    logo: 'https://static.databutton.com/public/736c7d9b-5eeb-4fb0-bc2b-1ae84c8c4117/rylei-logo-white.svg',
    url: 'https://www.rylei.ai/'
  }
]

export function ProductLogos() {
  return (
    <motion.div 
      className="flex flex-row flex-wrap gap-6 max-w-6xl mx-auto mt-12 justify-evenly pb-4"
      initial="initial"
      whileInView="animate"
      viewport={{ once: true }}
      variants={fadeInUp}
    >
      {products.map((product, index) => (
        <motion.div
          key={index}
          className="flex flex-col items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => window.open(product.url, '_blank')}
          style={{ cursor: 'pointer' }}
          role="link"
          aria-label={`Visit ${product.name} website`}
        >
          <div className="w-32 h-16 flex items-center justify-center hover:shadow-lg transition-shadow">
            <img
              src={product.logo}
              alt={product.name}
              className={`w-full h-full object-contain transition-all duration-300 hover:drop-shadow-lg ${product.name === 'rylei.ai' ? '' : 'filter brightness-0 invert'}`}
            />
          </div>
        </motion.div>
      ))}
    </motion.div>
  )
}
