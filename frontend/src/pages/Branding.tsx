import React from 'react'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '../utils/animations'
import { Navigation } from '../components/Navigation'
import { Footer } from '../components/Footer'
import { Download } from 'lucide-react'
import { LinkedInLogo } from '../components/LinkedInLogo'

// Function to download canvas as PNG
function downloadCanvasAsPNG(canvas: HTMLCanvasElement, filename: string) {
  const link = document.createElement('a')
  link.download = filename
  link.href = canvas.toDataURL('image/png')
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

const brandAssets = [
  {
    name: 'LinkedIn Logo',
    description: 'Official JUMP AI Technologies logo optimized for LinkedIn',
    specs: '300x300px, PNG format'
  }
]

export default function BrandingPage() {
  return (
    <div className="min-h-screen bg-black">
      <Navigation />
      
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black opacity-50" />
        
        <motion.div 
          className="container mx-auto px-4 relative z-10"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          <motion.div className="text-center mb-16" variants={fadeInUp}>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gray-200">Brand</span> <span className="gradient-text">Assets</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Download official JUMP AI Technologies brand assets
            </p>
          </motion.div>

          <div className="max-w-md mx-auto">
            {brandAssets.map((asset, index) => (
              <motion.div
                key={index}
                className="bg-gray-900/30 rounded-lg overflow-hidden group hover:bg-gray-800/50 transition-all duration-300"
                variants={fadeInUp}
              >
                <div className="aspect-square overflow-hidden bg-black flex items-center justify-center p-8 rounded-t-lg">
                  <LinkedInLogo width={300} height={300} />
                </div>
                
                <div className="p-6 space-y-4">
                  <h3 className="text-2xl font-bold text-white">
                    {asset.name}
                  </h3>
                  
                  <p className="text-gray-400">
                    {asset.description}
                  </p>

                  <p className="text-blue-400">
                    {asset.specs}
                  </p>

                  <motion.button
                    onClick={() => {
                      const canvas = document.querySelector('canvas')
                      if (canvas) {
                        downloadCanvasAsPNG(canvas, 'jump-ai-linkedin-logo.png')
                      }
                    }}
                    className="w-full flex items-center justify-center px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 
                             rounded-lg text-white text-lg font-semibold hover:opacity-90 transition-opacity gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Download className="w-5 h-5" />
                    Download
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div className="mt-16 text-center" variants={fadeInUp}>
            <p className="text-gray-400 max-w-2xl mx-auto">
              For additional brand assets or specific format requests, please contact our team.
            </p>
          </motion.div>
        </motion.div>
      </section>
      <Footer />
    </div>
  )
}
