import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { fadeInUp, staggerContainer } from '../utils/animations'
import { Send, Loader2, CheckCircle, XCircle, MapPin } from 'lucide-react'
import brain from '../brain'

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setFormData(prev => ({ ...prev, [id]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error')
      setErrorMessage('Please fill in all fields')
      return
    }

    if (!formData.email.includes('@')) {
      setStatus('error')
      setErrorMessage('Please enter a valid email address')
      return
    }

    setStatus('loading')
    try {
      const response = await brain.send_email(formData)
      const data = await response.json()
      
      if (data.success) {
        setStatus('success')
        setFormData({ name: '', email: '', message: '' })
      } else {
        throw new Error(data.message)
      }
    } catch (error) {
      setStatus('error')
      setErrorMessage('Failed to send message. Please try again.')
    }
  }

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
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
            <span className="text-gray-200">Get in</span> <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-xl text-gray-300">
            Ready to transform your business with AI? Let's start a conversation.
          </p>
          <div className="mt-8 text-left bg-gray-900/30 p-6 rounded-lg border border-gray-800">
            <h3 className="text-xl font-semibold text-gray-200 mb-4">Office Information</h3>
            <a 
              href="https://maps.google.com/?q=Calle+de+José+de+Abascal+41+Madrid+Spain" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-white transition-colors group inline-flex items-start"
            >
              <MapPin className="h-5 w-5 mt-0.5 mr-2 text-pink-500 group-hover:text-pink-400 transition-colors" />
              <span>
                C. de José de Abascal, 41, Chamberi<br />
                28005 Madrid, Spain
              </span>
            </a>
          </div>
        </motion.div>

        <motion.div 
          className="max-w-2xl mx-auto"
          variants={fadeInUp}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 bg-gray-900/50 border border-gray-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-white placeholder-gray-400"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={status === 'loading'}
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 bg-gray-900/50 border border-gray-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-white placeholder-gray-400"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={status === 'loading'}
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-white placeholder-gray-400"
                placeholder="How can we help?"
                value={formData.message}
                onChange={handleChange}
                disabled={status === 'loading'}
              />
            </div>

            <motion.button
              type="submit"
              className="w-full px-8 py-4 bg-gradient-to-r from-[#00A3FF] to-[#BF00FF] rounded-lg text-white font-semibold flex items-center justify-center group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {status === 'loading' ? (
                <>
                  Sending
                  <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                </>
              ) : status === 'success' ? (
                <>
                  Sent Successfully
                  <CheckCircle className="ml-2 h-4 w-4" />
                </>
              ) : (
                <>
                  Send Message
                  <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </motion.button>

            {status === 'error' && (
              <div className="mt-4 flex items-center text-red-500">
                <XCircle className="h-4 w-4 mr-2" />
                <span>{errorMessage}</span>
              </div>
            )}
          </form>


        </motion.div>
      </motion.div>
    </section>
  )
}
