import React from 'react'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '../utils/animations'
import { Lightbulb, Target, Users } from 'lucide-react'

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation First',
    description: 'Pushing the boundaries of AI technology to create groundbreaking solutions.'
  },
  {
    icon: Target,
    title: 'Results Driven',
    description: 'Focused on delivering measurable impact and ROI for our clients.'
  },
  {
    icon: Users,
    title: 'Client Partnership',
    description: 'Working closely with clients to understand and exceed their expectations.'
  }
]

export function About() {
  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black opacity-50" />
      
      <motion.div 
        className="container mx-auto px-4 relative z-10"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <motion.div className="max-w-3xl mx-auto text-center mb-16" variants={fadeInUp}>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            <span className="text-gray-200">About</span> <span className="gradient-text">JUMP AI Technologies</span>
          </h2>
          <p className="text-xl text-gray-300">
            We are pioneers in artificial intelligence, dedicated to transforming businesses
            through innovative AI solutions. Our mission is to make advanced AI technology
            accessible and impactful for organizations of all sizes.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              className="card group hover:border-gray-700 transition-colors"
              variants={fadeInUp}
            >
              <motion.div
                className="w-12 h-12 rounded-lg bg-gradient-to-r from-[#00A3FF] to-[#BF00FF] p-2.5 mb-6"
                whileHover={{ scale: 1.05 }}
              >
                <value.icon className="w-full h-full text-white" />
              </motion.div>
              
              <h3 className="text-xl font-semibold mb-4 text-gray-200 group-hover:text-white transition-colors">
                {value.title}
              </h3>
              
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
