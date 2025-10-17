import React from 'react'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '../utils/animations'
import { Lightbulb, ExternalLink, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

const innovations = [
  {
    name: 'Reeach',
    description: 'AI sales agent that works 24/7 to find, engage, and convert prospects, delivering 300% increase in response rates and 70% less time spent prospecting.',
    status: 'Early Access',
    link: 'https://dreamstream.databutton.app/reeach',
    gradient: 'from-[#4F46E5] to-[#7C3AED]'
  },
  // Add more innovations as they come
]

export function Lab() {
  return (
    <section id="lab" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black opacity-50" />
      
      <motion.div 
        className="container mx-auto px-4 relative z-10"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <motion.div className="text-center mb-16" variants={fadeInUp}>
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="w-6 h-6 text-yellow-400 mr-2" />
            <span className="text-yellow-400 font-semibold">Innovation Hub</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            <span className="text-gray-200">Our</span> <span className="gradient-text">Lab</span>
          </h2>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Where breakthrough AI technologies meet innovative business solutions.
            We're constantly exploring new frontiers to transform cutting-edge research into
            meaningful applications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {innovations.map((innovation, index) => (
            <motion.div
              key={index}
              className="card group hover:border-gray-700 transition-all duration-300 overflow-hidden"
              variants={fadeInUp}
            >
              <div className="relative">
                <div className={`h-2 w-32 rounded-full bg-gradient-to-r ${innovation.gradient} mb-8`} />
                <span className="absolute top-0 right-0 text-sm font-medium px-3 py-1 rounded-full bg-yellow-400/10 text-yellow-400">
                  {innovation.status}
                </span>
              </div>
              
              <h3 className="text-2xl font-bold mb-4 text-gray-200 group-hover:text-white transition-colors flex items-center">
                {innovation.name}
                <Lightbulb className="w-5 h-5 ml-2 text-yellow-400" />
              </h3>
              
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors mb-8">
                {innovation.description}
              </p>

              <motion.div whileHover={{ x: 5 }}>
                {innovation.link.startsWith('http') ? (
                  <a
                    href={innovation.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-white font-semibold group-hover:text-yellow-400 transition-colors"
                  >
                    Explore Project
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                ) : (
                  <Link
                    to={innovation.link}
                    className="inline-flex items-center text-white font-semibold group-hover:text-yellow-400 transition-colors"
                  >
                    Explore Project
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Link>
                )}
              </motion.div>

            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-16 text-center"
          variants={fadeInUp}
        >
          <p className="text-gray-200 italic">
            Stay tuned for more exciting innovations from our lab!
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}
