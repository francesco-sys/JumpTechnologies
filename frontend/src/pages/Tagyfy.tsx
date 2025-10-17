import React from 'react'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '../utils/animations'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { Key, Users, PlayCircle, BarChart, Globe, Rocket, Brain, Shield, Zap, Languages, Timer, Settings, MonitorPlay, UserCircle, Building2, Upload, Search, Tags, Edit3, FolderSearch, Activity, Eye, Users2, FileBarChart, FileJson, FileCode } from 'lucide-react'

export default function Tagyfy() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      {/* Hero Section */}
      <motion.section
        className="relative overflow-hidden min-h-screen bg-cover bg-center bg-no-repeat flex items-center"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.8)), url('https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/Products%2Fjumpdiscovery%2FHeroBannerTagify.png?alt=media&token=4c6149bf-de7a-4523-938f-35c977fba91b')`
        }}
        initial="initial"
        animate="animate"
        variants={staggerContainer}
      >
        <div className="container mx-auto px-4 py-20 md:py-24 lg:py-32">
          <motion.div className="flex justify-center mb-8" variants={fadeInUp}>
            <motion.img
              src="https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/Products%2Fjump_tagify_positive.png?alt=media&token=5572370f-813c-4719-bfbb-7cb8ee3027b7"
              alt="Tagyfy Logo"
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
            <span className="gradient-text">AI-Powered Video Tagging</span>
            <br />
            <span className="text-gray-200">for Every Need</span>
          </motion.h1>
          <motion.p
            className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto text-center"
            variants={fadeInUp}
          >
            Unlock the full potential of your videos with advanced AI technology that automatically generates relevant tags, tailored to your industry and needs.
          </motion.p>

          <motion.div className="flex justify-center" variants={fadeInUp}>
            <motion.a
              href="https://www.tagifyai.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-gradient-to-r from-[#00A3FF] to-[#BF00FF] rounded-lg text-white font-semibold inline-flex items-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Want to know more?
            </motion.a>
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <section className="py-16 bg-gray-900/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3 mb-12">
            <Key className="w-8 h-8 text-[#00A3FF]" />
            <h2 className="text-3xl font-bold text-center">Key Features</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: "AI-Powered Tagging",
                description: "Automatically generate accurate, relevant tags for your videos using cutting-edge AI algorithms. Whether you're tagging movies, tutorials, or training videos, we provide detailed, contextually relevant tags to enhance searchability and SEO."
              },
              {
                icon: Shield,
                title: "Secure Storage",
                description: "Your video data is stored securely with enterprise-grade encryption and robust access controls, ensuring complete privacy for sensitive business communications or public content."
              },
              {
                icon: Zap,
                title: "Fast, Scalable Processing",
                description: "Process and tag large video libraries swiftly, from a single episode to hundreds of hours of content, with our fast and scalable tagging solution."
              },
              {
                icon: Languages,
                title: "Multi-Language Support",
                description: "Generate tags in multiple languages, making your content accessible to global audiences, whether you're a content creator or a business expanding into new markets."
              },
              {
                icon: Timer,
                title: "Real-Time Updates",
                description: "See tags being generated in real-time as videos are processed, enabling you to make quick edits or decisions on your video metadata."
              },
              {
                icon: Settings,
                title: "Customizable Workflows",
                description: "Create tagging workflows that fit your specific needs—whether you're a video platform customizing genre tags or a business organizing internal training videos."
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-gray-800/50 rounded-lg hover:bg-gray-800/70 transition-colors"
              >
                <feature.icon className="w-8 h-8 mb-4 text-[#00A3FF]" />
                <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3 mb-12">
            <Users className="w-8 h-8 text-[#7A00FF]" />
            <h2 className="text-3xl font-bold text-center">Who It's For</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="p-6 bg-gray-900/50 rounded-lg">
              <MonitorPlay className="w-8 h-8 mb-4 text-[#7A00FF]" />
              <h3 className="text-xl font-semibold mb-4">Direct-to-Consumer (D2C) Video Services</h3>
              <p className="text-gray-300">
                D2C platforms often struggle to manage large content libraries, making it hard to categorize content and improve viewer recommendations. Tagify automatically generates relevant tags that enhance content discovery, streamline recommendations, and save time by reducing manual tagging efforts.
              </p>
            </div>
            <div className="p-6 bg-gray-900/50 rounded-lg">
              <UserCircle className="w-8 h-8 mb-4 text-[#7A00FF]" />
              <h3 className="text-xl font-semibold mb-4">Content Creators</h3>
              <p className="text-gray-300">
                Independent creators, like YouTubers and influencers, frequently face the challenge of ensuring their content gets found in search results. Manually tagging each video can be overwhelming. Tagify simplifies this by automatically generating SEO-friendly tags, boosting visibility, and freeing up time for creators to focus on making more content.
              </p>
            </div>
            <div className="p-6 bg-gray-900/50 rounded-lg">
              <Building2 className="w-8 h-8 mb-4 text-[#7A00FF]" />
              <h3 className="text-xl font-semibold mb-4">Corporate & Internal Video Teams</h3>
              <p className="text-gray-300">
                Businesses producing internal videos for onboarding, training, or communication often find it difficult to organize and retrieve their video assets efficiently. Tagify solves this by generating tags that make it easy to search, organize, and manage video libraries, streamlining the process for internal teams.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-gray-900/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3 mb-12">
            <PlayCircle className="w-8 h-8 text-[#BF00FF]" />
            <h2 className="text-3xl font-bold text-center">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Upload,
                title: "Upload Your Video",
                description: "Upload your video files easily through our secure platform, no matter the size or volume."
              },
              {
                icon: Search,
                title: "AI-Powered Analysis",
                description: "Our advanced AI analyzes the content, automatically identifying key topics, scenes, and moments."
              },
              {
                icon: Tags,
                title: "Automatic Tag Generation",
                description: "Contextually relevant tags are instantly generated based on your video's content."
              },
              {
                icon: Edit3,
                title: "Review and Edit",
                description: "Review the tags generated and make any necessary adjustments to suit your needs."
              },
              {
                icon: FolderSearch,
                title: "Organize and Search",
                description: "Use the tags to organize, manage, and search your video library effortlessly."
              }
            ].map((step, index) => (
              <div key={index} className="p-6 bg-gray-800/50 rounded-lg relative">
                <step.icon className="w-8 h-8 mb-4 text-[#BF00FF]" />
                <div className="text-3xl font-bold text-blue-400 mb-4">{index + 1}</div>
                <h3 className="text-xl font-semibold mb-4">{step.title}</h3>
                <p className="text-gray-300">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Analytics Section */}
      <section className="py-16 bg-gray-900/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3 mb-12">
            <BarChart className="w-8 h-8 text-[#00A3FF]" />
            <h2 className="text-3xl font-bold text-center">Advanced Analytics</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="p-6 bg-gray-800/50 rounded-lg">
              <Activity className="w-8 h-8 mb-4 text-[#00A3FF]" />
              <h3 className="text-xl font-semibold mb-4">Performance Metrics</h3>
              <p className="text-gray-300">
                Track comprehensive metrics including viewer engagement, watch time, drop-off rates, and content performance across different platforms and regions.
              </p>
            </div>
            <div className="p-6 bg-gray-800/50 rounded-lg">
              <Eye className="w-8 h-8 mb-4 text-[#00A3FF]" />
              <h3 className="text-xl font-semibold mb-4">Quality of Experience</h3>
              <p className="text-gray-300">
                Monitor and optimize viewer experience through advanced analytics, measuring video delivery performance, buffering rates, and playback quality to ensure maximum audience retention.
              </p>
            </div>
            <div className="p-6 bg-gray-800/50 rounded-lg">
              <Users2 className="w-8 h-8 mb-4 text-[#00A3FF]" />
              <h3 className="text-xl font-semibold mb-4">Audience Insights</h3>
              <p className="text-gray-300">
                Gain deep understanding of your audience through demographic data, viewing patterns, and content preferences to inform content strategy.
              </p>
            </div>
            <div className="p-6 bg-gray-800/50 rounded-lg">
              <FileBarChart className="w-8 h-8 mb-4 text-[#00A3FF]" />
              <h3 className="text-xl font-semibold mb-4">Custom Reports</h3>
              <p className="text-gray-300">
                Create tailored reports and dashboards to track the metrics that matter most to your business, with automated scheduling and sharing capabilities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* International Standards Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3 mb-12">
            <Globe className="w-8 h-8 text-[#7A00FF]" />
            <h2 className="text-3xl font-bold text-center">International Standards</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div>
              <FileJson className="w-8 h-8 mb-4 text-[#7A00FF]" />
              <h3 className="text-2xl font-semibold mb-6">Metadata Standards</h3>
              <ul className="space-y-4 text-gray-300">
                <li>Schema.org VideoObject specification</li>
                <li>Dublin Core Metadata Initiative (DCMI)</li>
                <li>IPTC Video Metadata Hub</li>
              </ul>
            </div>
            <div>
              <FileCode className="w-8 h-8 mb-4 text-[#7A00FF]" />
              <h3 className="text-2xl font-semibold mb-6">Technical Standards</h3>
              <ul className="space-y-4 text-gray-300">
                <li>W3C Media Fragments URI</li>
                <li>ISO/IEC 15938 (MPEG-7)</li>
                <li>EBU Core Metadata Set</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gray-900/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-8">
              <Rocket className="w-8 h-8 text-[#BF00FF]" />
              <h2 className="text-3xl font-bold">Ready to Start Tagging?</h2>
            </div>
            <motion.a
              href="https://www.tagifyai.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-gradient-to-r from-[#00A3FF] to-[#BF00FF] rounded-lg text-white font-semibold inline-flex items-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Want to know more?
            </motion.a>
          </div>
          
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-semibold mb-6">Office Information</h3>
            <address className="text-gray-300 not-italic">
              <p>C. de José de Abascal, 41, Chamberi</p>
              <p>28005 Madrid, Spain</p>
            </address>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}
