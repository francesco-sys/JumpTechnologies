import React from 'react'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '../utils/animations'
import { useNavigate } from 'react-router-dom'

export function Businesses() {
  const navigate = useNavigate()

  return (
    <section className="py-24 bg-gray-900/30" id="products">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          <motion.h2
            className="text-4xl font-bold mb-6"
            variants={fadeInUp}
          >
            Our Products
          </motion.h2>
          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto"
            variants={fadeInUp}
          >
            Innovative solutions powering the future of technology
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* JUMP Discovery Card */}
          <motion.div
            className="bg-gray-800/50 rounded-xl p-8 hover:bg-gray-800/70 transition-colors"
            variants={fadeInUp}
          >
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-[#00A3FF] to-[#BF00FF] bg-clip-text text-transparent">
              JUMP Discovery
            </h3>
            <p className="text-gray-300 mb-6">
              Enhancing viewer satisfaction through optimized content discovery. Our AI-powered solution redefines video services with unmatched personalization.
            </p>
            <div className="flex gap-4">
              <motion.button
                onClick={() => navigate('/jump-discovery')}
                className="px-6 py-2 bg-gradient-to-r from-[#00A3FF] to-[#BF00FF] rounded-lg text-white font-semibold"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Learn More
              </motion.button>
              <motion.button
                className="px-6 py-2 border border-gray-600 rounded-lg text-white font-semibold hover:bg-gray-800/50"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Request Demo
              </motion.button>
            </div>
          </motion.div>

          {/* Placeholder for future products */}
          <motion.div
            className="bg-gray-800/50 rounded-xl p-8 opacity-50"
            variants={fadeInUp}
          >
            <h3 className="text-2xl font-bold mb-4">Coming Soon</h3>
            <p className="text-gray-300 mb-6">
              More innovative solutions are on the way. Stay tuned for upcoming announcements.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
