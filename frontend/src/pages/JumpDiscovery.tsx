import React from 'react'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '../utils/animations'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { ArrowRight, Users, Sparkles, BarChart3, PlayCircle, ThumbsUp, History, TrendingUp, Zap, Forward, Rewind, Star, FastForward, Play, Brain, MessageSquare, Cpu, Settings, Filter, Database, Target, LineChart, UserCheck, PieChart, Activity, BarChart2, Radio, MousePointer } from 'lucide-react'

const features = [
  {
    title: 'Discovery Experience',
    description: 'Interactive exploration process that elevates content search into a captivating exchange about cinematic preferences.',
    icon: Brain
  },
  {
    title: 'Natural Language Interaction',
    description: 'Advanced comprehension of natural language enables users to express preferences as they would to a movie expert.',
    icon: MessageSquare
  },
  {
    title: 'Advanced Custom Gen AI',
    description: 'State-of-the-art technology ensuring contextual relevance in every recommendation through deep query understanding.',
    icon: Cpu
  },
  {
    title: 'Customized Recommendations',
    description: 'Meticulously tailored film suggestions based on individual tastes, emotional states, and interests.',
    icon: Settings
  },
  {
    title: 'Extensive Genre Coverage',
    description: 'Versatile accommodation of diverse genres and themes, encouraging exploration beyond usual preferences.',
    icon: Filter
  },
  {
    title: 'Content Enrichment',
    description: 'Automatic metadata enrichment including plot, character, genre, cinematography, and mood analysis.',
    icon: Database
  }
]

const analytics = [
  { title: 'Business Snapshot', description: 'Clear overview of subscribers, revenue, engagement, and content ranking.', icon: LineChart },
  { title: 'Acquisition', description: 'Insights into subscriber growth and package migration patterns.', icon: UserCheck },
  { title: 'Monetization', description: 'Comprehensive view of service revenues and subscriber lifetime value.', icon: PieChart },
  { title: 'Engagement', description: 'Deep dive into user behavior and engagement patterns.', icon: Activity },
  { title: 'Retention', description: 'Valuable insights into cancellations and churn rate.', icon: BarChart2 },
  { title: 'Content Performance', description: 'Detailed analysis of content consumption and performance.', icon: BarChart3 },
  { title: 'FAST Audience', description: 'Channel performance insights including share, reach, and AMA.', icon: Radio },
  { title: 'UX Performance', description: 'Analysis of user journeys and navigation patterns.', icon: MousePointer },
  { title: 'Personalization', description: 'Insights into personalization reach and content consumption uplift.', icon: Target }
]

export default function JumpDiscovery() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      
      {/* Hero Section */}
      <motion.section
        className="relative overflow-hidden min-h-screen bg-cover bg-center bg-no-repeat flex items-center"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.8)), url('https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/Products%2Fjumpdiscovery%2Fherobannerjumpdiscovery.png?alt=media&token=9d17526b-2df6-4416-9841-1f470d206880')`
        }}
        initial="initial"
        animate="animate"
        variants={staggerContainer}
      >
        <div className="container mx-auto px-4 relative z-10 py-20 md:py-24 lg:py-32">
          <motion.div className="flex justify-center mb-8" variants={fadeInUp}>
            <motion.img
              src="https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/Products%2Fjump_profile-logo-tagline-02%20(3).png?alt=media&token=9968ed57-619f-4b9a-89c4-0c6536bdc691"
              alt="JUMP Discovery Logo"
              className="w-full max-w-md h-auto brightness-0 invert"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            />
          </motion.div>
          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-center"
            variants={fadeInUp}
          >
            <span className="gradient-text">Discover Perfect Content</span>
            <br />
            <span className="text-gray-200">Automatically with Advanced AI Technology</span>
          </motion.h1>
          <motion.p
            className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto text-center"
            variants={fadeInUp}
          >
            Enhances viewer satisfaction through optimized content discovery using advanced AI technology
          </motion.p>

          <motion.div className="flex justify-center gap-4" variants={fadeInUp}>
            <a
              href="https://www.jumpdiscovery.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gradient-to-r from-[#00A3FF] to-[#BF00FF] rounded-lg font-semibold flex items-center gap-2 hover:scale-105 transition-transform"
            >
              Want to know more? <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Key Metrics */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-16"
            variants={fadeInUp}
          >
            <div className="text-center p-6 bg-gray-900/50 rounded-lg">
              <div className="text-4xl font-bold text-[#00A3FF] mb-2">+250%</div>
              <div className="text-gray-300">Viewing Time</div>
            </div>
            <div className="text-center p-6 bg-gray-900/50 rounded-lg">
              <div className="text-4xl font-bold text-[#7A00FF] mb-2">+80%</div>
              <div className="text-gray-300">Reach</div>
            </div>
            <div className="text-center p-6 bg-gray-900/50 rounded-lg">
              <div className="text-4xl font-bold text-[#BF00FF] mb-2">+180%</div>
              <div className="text-gray-300">Marketing ROI</div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Personalization Features */}
      <section className="py-16 bg-gray-900/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Users className="w-8 h-8 text-[#00A3FF]" />
            <h2 className="text-3xl font-bold text-center">
              <span className="text-gray-200">Personalized</span> <span className="gradient-text">Experiences</span>
            </h2>
          </div>
          <p className="text-center text-gray-300 mb-12 max-w-3xl mx-auto">
            Multiple personalization experiences for both VOD, FAST and Linear TV
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {[
              { name: "For You", icon: Target },
              { name: "Similar Content", icon: ThumbsUp },
              { name: "Because You Watched", icon: History },
              { name: "Most Popular", icon: Star },
              { name: "Trending Now", icon: TrendingUp },
              { name: "Continue Watching", icon: PlayCircle },
              { name: "Watch Again", icon: Rewind },
              { name: "New Releases", icon: Zap },
              { name: "Next Episode", icon: FastForward },
              { name: "In-Player Recommendations", icon: Play }
            ].map((feature, index) => (
              <div
                key={index}
                className="p-4 bg-gray-800/50 rounded-lg hover:bg-gray-800/70 transition-colors text-center"
              >
                <feature.icon className="w-6 h-6 mx-auto mb-2 text-[#00A3FF]" />
                <h3 className="text-lg font-semibold">{feature.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Sparkles className="w-8 h-8 text-[#7A00FF]" />
            <h2 className="text-3xl font-bold text-center">
              <span className="text-gray-200">Advanced</span> <span className="gradient-text">Features</span>
            </h2>
          </div>
          <p className="text-center text-gray-300 mb-12 max-w-3xl mx-auto">
            Reimagining content discovery by humanizing interactions through natural language conversations
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="p-6 bg-gray-900/50 rounded-lg hover:bg-gray-800/50 transition-colors">
                <feature.icon className="w-8 h-8 mb-4 text-[#7A00FF]" />
                <h3 className="text-xl font-semibold mb-4 gradient-text">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Analytics Section */}
      <section className="py-16 bg-gray-900/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3 mb-6">
            <BarChart3 className="w-8 h-8 text-[#BF00FF]" />
            <h2 className="text-3xl font-bold text-center">
              <span className="text-gray-200">Advanced</span> <span className="gradient-text">Analytics</span>
            </h2>
          </div>
          <p className="text-center text-gray-300 mb-12 max-w-3xl mx-auto">
            Optimize your content strategy with advanced analytics for understanding performance and fine-tuning strategies
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {analytics.map((item, index) => (
              <div key={index} className="p-6 bg-gray-800/50 rounded-lg hover:bg-gray-800/70 transition-colors">
                <item.icon className="w-8 h-8 mb-4 text-[#BF00FF]" />
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">Ready to Transform Your Content Discovery?</h2>
          <motion.a
            href="https://www.jumpdiscovery.com"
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
