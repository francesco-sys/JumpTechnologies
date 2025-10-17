import React from 'react'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '../utils/animations'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { ArrowRight, BarChart4, Layers, Share2, Target, Rocket, Users2, BarChart2 } from 'lucide-react'

export default function Postyfy() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      {/* Hero Section */}
      <motion.section
        className="relative overflow-hidden min-h-screen bg-cover bg-center bg-no-repeat flex items-center"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.8)), url('https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/Products%2Fjumpdiscovery%2Fherobannerpostyfy.png?alt=media&token=6bcaeabb-7947-4bdb-adc1-22f351e9dc34')`
        }}
        initial="initial"
        animate="animate"
        variants={staggerContainer}
      >
        <div className="container mx-auto px-4 py-20 md:py-24 lg:py-32">
          <div className="max-w-4xl">
            <motion.div className="mb-8" variants={fadeInUp}>
              <motion.img
                src="https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/Products%2Fjump_postyfy_positive.png?alt=media&token=d8addb65-30d7-478a-9d46-a1d7607fdd7e"
                alt="Postyfy Logo"
                className="w-full max-w-md h-auto brightness-0 invert"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>
            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8"
              variants={fadeInUp}
            >
              <span className="gradient-text">Create and Publish Content</span>
              <br />
              <span className="text-gray-200">Automatically Across All Your Social Media with AI</span>
            </motion.h1>
            
            <motion.p
              className="text-xl text-gray-200 mb-8"
              variants={fadeInUp}
            >
              Create professional content for social media, blogs, emails, and graphic designs in minutes
            </motion.p>

            <motion.div className="flex gap-4 flex-wrap" variants={fadeInUp}>
              <a
                href="https://www.postyfy.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gradient-to-r from-[#00A3FF] to-[#BF00FF] rounded-lg font-semibold flex items-center gap-2 hover:scale-105 transition-transform"
              >
                Want to know more? <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>


        </div>
      </motion.section>

      {/* Features Section */}
      <section className="py-16 bg-gray-900/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Rocket className="w-8 h-8 text-[#00A3FF]" />
            <h2 className="text-3xl font-bold text-center">
              <span className="text-gray-200">Make Your Business</span> <span className="gradient-text">Stand Out Online</span>
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {[
              {
                title: 'Multichannel Content Generation',
                description: 'Create optimized content in seconds with AI, tailored for each platform with strategic hashtags and calls to action.',
                icon: Share2
              },
              {
                title: 'Automated Graphic Design',
                description: 'Generate customized AI images in seconds with full personalization options and smart format optimization.',
                icon: Layers
              },
              {
                title: 'Multi-Platform Publishing',
                description: 'Manage and publish content across social media, blogs, and email campaigns from a single unified dashboard.',
                icon: Share2
              },
              {
                title: 'Performance Analytics',
                description: 'Track and analyze your content performance across all channels with comprehensive metrics and insights.',
                icon: BarChart4
              }
            ].map((feature, index) => (
              <div key={index} className="p-6 bg-gray-800/50 rounded-lg hover:bg-gray-800/70 transition-colors">
                <feature.icon className="w-8 h-8 mb-4 text-[#00A3FF]" />
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Users2 className="w-8 h-8 text-[#7A00FF]" />
            <h2 className="text-3xl font-bold text-center">
              <span className="text-gray-200">Who Is This</span> <span className="gradient-text">For?</span>
            </h2>
          </div>
          <p className="text-center text-gray-300 mb-12 max-w-3xl mx-auto">
            Solutions specially designed for SMEs like yours
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Small and Medium Business Owners',
                description: 'Restaurants, gyms, fashion stores, schools, and more: stand out in your sector with attractive content and designs that draw and retain customers across all your communication channels.',
                icon: Target
              },
              {
                title: 'Professionals & Independent Services',
                description: 'Consultants, real estate agents, lawyers, and more can boost their digital presence and connect with more clients through our intuitive tool that facilitates professional content and design creation.',
                icon: Target
              },
              {
                title: 'Content Creators & Bloggers',
                description: 'Independent content creators need to stand out on increasingly saturated platforms and adapt to each social network. Postyfy simplifies the content creation process by automatically generating optimized posts.',
                icon: Target
              }
            ].map((audience, index) => (
              <div key={index} className="p-6 bg-gray-900/50 rounded-lg hover:bg-gray-800/50 transition-colors">
                <audience.icon className="w-8 h-8 mb-4 text-[#00A3FF]" />
                <h3 className="text-xl font-semibold mb-4">{audience.title}</h3>
                <p className="text-gray-300">{audience.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900/30">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <BarChart2 className="w-8 h-8 text-[#BF00FF]" />
            <h2 className="text-3xl font-bold">
              <span className="text-gray-200">Need to Optimize Your</span> <span className="gradient-text">Content Strategy?</span>
            </h2>
          </div>
          <p className="text-gray-300 mb-8 max-w-3xl mx-auto">
            Analyze your content performance and get valuable insights to improve your strategy. Identify what works best and adjust your approach to maximize the impact of your digital communication.
          </p>
          <motion.a
            href="https://www.postyfy.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-gradient-to-r from-[#00A3FF] to-[#BF00FF] rounded-lg text-white font-semibold flex items-center gap-2 mx-auto inline-flex"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Want to know more? <ArrowRight className="w-4 h-4" />
          </motion.a>
        </div>
      </section>
      <Footer />
    </div>
  )
}
