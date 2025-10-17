import React from 'react'
import { motion } from 'framer-motion'
import { Linkedin, X, Heart, Instagram, Facebook } from 'lucide-react'
import { Link } from 'react-router-dom'

const social = [
  { name: 'X', href: 'https://twitter.com/jumpaitech', icon: X },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/jump-technologies-ai', icon: Linkedin },
  { name: 'Instagram', href: 'https://www.instagram.com/jumptechnologiesai', icon: Instagram },
  { name: 'Facebook', href: 'https://www.facebook.com/jumpdatadriven', icon: Facebook },
]

export function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-12">
            {/* Logo Section */}
            <motion.div 
              className="flex items-center gap-3 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <img 
                src="https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/Logos%20JUMP%2Fjump_icon-shapes.png?alt=media&token=fc78beda-d61d-42f7-9280-2bfda0547d1e" 
                alt="JUMP AI Logo"
                className="w-8 h-8 object-contain [filter:invert(47%)_sepia(82%)_saturate(1642%)_hue-rotate(191deg)_brightness(91%)_contrast(101%)]" 
              />
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tight">
                  <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">jump</span>
                  <span className="text-pink-500 ml-1">Ai</span>
                </span>
                <span className="text-gray-400 text-xs -mt-1">Technologies</span>
              </div>
            </motion.div>

            {/* Connect Section */}
            <div className="flex items-center space-x-8">
              <span className="text-gray-200 font-semibold">Connect</span>
              {social.map((item) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="text-gray-400 hover:text-white transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Copyright Section */}
          <div className="flex items-center space-x-6 text-sm text-gray-400">
            <span>© {new Date().getFullYear()} JUMP AI Technologies S.L. All rights reserved.</span>
            <div className="flex items-center gap-1">
              Made with <Heart className="h-3 w-3 text-pink-500 fill-pink-500" /> from Chamberi, Madrid
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
