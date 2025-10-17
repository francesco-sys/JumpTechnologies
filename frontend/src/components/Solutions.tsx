import React from 'react'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '../utils/animations'
import { ArrowRight } from 'lucide-react'
import { Helmet } from 'react-helmet'
export function Solutions() {
  const products = [
  {
    name: 'JUMP Discovery',
    logo: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/jump_profile-logo-tagline-01%402x.png?alt=media&token=95fd4be2-db12-4e6c-b359-07591542d29a',
    description: 'AI-powered solution for optimized content discovery and personalized video service experiences.',
    gradient: 'from-[#00A3FF] to-[#BF00FF]',
    url: 'https://www.jumpdiscovery.com',
    actionText: 'Learn More'
  },
  {
    name: 'Tagyfy',
    logo: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/jump_tagifyAi_1.1_positive.png?alt=media&token=40d8b4c7-7c1b-4512-91a8-7ade83dc5dc6',
    description: 'Automate video content organization with intelligent AI-powered tagging and categorization.',
    gradient: 'from-[#7A00FF] to-[#FF00AA]',
    url: 'https://www.tagifyai.com',
    actionText: 'Learn More'
  },
  {
    name: 'Kuerify',
    logo: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/Products%2Fkuerify-logo%20(2).png?alt=media&token=a5ae1879-164c-4b56-9810-b4b4a2387373',
    description: 'Transform business data into actionable insights with natural language queries and visualizations.',
    gradient: 'from-[#00A3FF] to-[#00FF8A]',
    url: 'https://kuerify.com',
    actionText: 'Learn More'
  },
  {
    name: 'Pulse Marketing AI',
    logo: 'https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/Products%2FPulseMarketingAI_transparent.png?alt=media&token=c9bf67ed-93a9-4d93-bab6-2c6681718d16',
    description: 'Achieve 40% higher conversions with AI-powered personalized marketing strategies and analytics.',
    gradient: 'from-[#5B00FF] to-[#00BFFF]',
    url: 'https://www.pulsemarketingai.com/',
    actionText: 'Learn More'
  },
  {
    name: 'rylei.ai',
    logo: 'https://static.databutton.com/public/736c7d9b-5eeb-4fb0-bc2b-1ae84c8c4117/rylei-logo-white.svg',
    tagline: 'AI-Powered Knowledge Assistants for Your Business',
    description: 'AI-Powered Knowledge Assistants for Your Business.',
    featuresTitle: 'Everything You Need for Intelligent Support',
    features: [
      'Document Understanding: Agents understand your docs for accurate info.',
      'Contextual Responses: Intelligent answers combining knowledge & context.',
      'Easy Integration: Embed anywhere with a simple widget.'
    ],
    useCasesTitle: 'Transform Your Documentation Into Action',
    useCases: [
      '24/7 Knowledge Support: Instant, accurate answers for customers.',
      'Internal Knowledge Base: Fast info lookup for employees.'
    ],
    url: 'https://www.rylei.ai/',
    actionText: 'Learn More'
  }
]

  // JSON-LD structured data for products
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": products.map((product, index) => ({
      "@type": "Product",
      "position": index + 1,
      "name": product.name,
      "description": product.description,
      "url": product.url,
      "image": product.logo
    }))
  }

  return (
    <>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>
    <section id="products" className="py-20 relative overflow-hidden" aria-label="Our Products">
      <div className="absolute inset-0 bg-gradient-to-b from-black to-gray-900 opacity-50" />
      
      <motion.div 
        className="container mx-auto px-4 relative z-10"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
      >
        <motion.div className="text-center mb-16" variants={fadeInUp}>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            <span className="text-white">Our</span> <span className="text-white">Products</span>
          </h2>
          <p className="text-xl text-white max-w-3xl mx-auto">
            Explore our established AI-powered solutions that are transforming industries
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pb-4">
          {products.map((product, index) => (
            <motion.div
              key={index}
              className="bg-black/80 backdrop-blur-sm rounded-lg p-4 group hover:border-gray-700 transition-all duration-300 min-w-[250px] flex flex-col"
              variants={fadeInUp}
              whileHover={{ scale: 1.03 }} // Added scale effect on hover
            >
              <header className="flex flex-col items-center mb-4">
                {/* Added H3 tag for product name for SEO */}
                <h3 className="sr-only" role="heading" aria-level="3">
                  {product.name}
                </h3>
                <div className="w-32 h-20 flex items-center justify-center">
                  <img
                    src={product.logo}
                    alt={`${product.name} logo`}
                    loading="lazy"
                    className={`w-full h-full object-contain transition-all duration-300 group-hover:drop-shadow-lg ${product.name === 'rylei.ai' ? '' : 'filter brightness-0 invert'}`}
                  />
                </div>
                
              </header>

              {/* Use the main description for all cards */}
              <p className="text-white group-hover:text-white transition-colors mb-4 text-sm h-16 overflow-hidden flex-grow" role="contentinfo">
                {product.description}
              </p>

              {/* Removed features and use cases rendering */}

              <motion.button
                onClick={() => window.open(product.url, '_blank')}
                role="link"
                aria-label={`Visit ${product.name} website`}
                className="inline-flex items-center text-white font-semibold group-hover:text-white transition-colors mt-auto"
                whileHover={{ x: 5 }}
              >
                {product.actionText}
                <ArrowRight className="ml-2 h-4 w-4" />
              </motion.button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
    </>
  )
}
