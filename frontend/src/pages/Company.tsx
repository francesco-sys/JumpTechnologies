import React from 'react'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '../utils/animations'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { Rocket, Target, Users, Shield, Globe, Lightbulb } from 'lucide-react'

const values = [
  {
    icon: Rocket,
    title: 'Innovation First',
    description: 'Pushing the boundaries of AI technology to create groundbreaking solutions.'
  },
  {
    icon: Target,
    title: 'Results Driven',
    description: 'Focused on delivering measurable impact and value to our clients.'
  },
  {
    icon: Users,
    title: 'Client Success',
    description: 'Dedicated to helping our clients achieve their business objectives.'
  },
  {
    icon: Shield,
    title: 'Trust & Security',
    description: 'Maintaining the highest standards of data security and ethical AI practices.'
  },
  {
    icon: Globe,
    title: 'Global Impact',
    description: 'Creating solutions that make a difference on a global scale.'
  },
  {
    icon: Lightbulb,
    title: 'Continuous Learning',
    description: 'Committed to staying at the forefront of AI advancement.'
  }
]

export default function Company() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{
            backgroundImage: `url('https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/Products%2Fjumpdiscovery%2FHeroBannerOurCompany.png?alt=media&token=82bbced2-a159-45b8-886a-0ee5fa25a376')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black opacity-70" />
        
        <motion.div 
          className="container mx-auto px-4 relative z-10"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          <motion.div className="text-center mb-16" variants={fadeInUp}>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Our</span> <span className="text-gray-200">Company</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Building the future of business through AI innovation
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-20 bg-gray-900/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div 
              className="p-8 bg-gray-800/30 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-6 gradient-text">Our Vision</h2>
              <p className="text-gray-200 leading-relaxed">
                To be the global leader in AI-powered business solutions, transforming how companies operate and innovate in the digital age. We envision a future where AI technology enhances every aspect of business operations, making them more efficient, intelligent, and successful.
              </p>
            </motion.div>

            <motion.div 
              className="p-8 bg-gray-800/30 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-6 gradient-text">Our Mission</h2>
              <p className="text-gray-200 leading-relaxed">
                To deliver cutting-edge AI solutions that empower businesses to achieve their full potential. We're committed to developing innovative, ethical, and accessible AI technologies that drive real business results while maintaining the highest standards of security and reliability.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.h2 
            className="text-3xl font-bold text-center mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <span className="text-gray-200">Our</span> <span className="gradient-text">Values</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="p-6 bg-gray-900/30 rounded-lg group hover:bg-gray-800/50 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="mb-4">
                  <value.icon className="w-8 h-8 text-blue-400 group-hover:text-blue-300 transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-200 group-hover:text-white transition-colors">
                  {value.title}
                </h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 bg-gray-900/30">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">
              <span className="text-gray-200">Making a</span> <span className="gradient-text">Global Impact</span>
            </h2>
            <p className="text-xl text-gray-200 leading-relaxed">
              Our AI solutions are helping businesses across the globe transform their operations and achieve unprecedented success. Join us in shaping the future of business through innovative AI technology.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
