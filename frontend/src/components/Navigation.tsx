import React from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

import { slideIn } from '../utils/animations'
import { Link } from 'react-router-dom'
import { NavLink } from './NavLink'
import { MobileNavLink } from './MobileNavLink'



export function Navigation() {
  const [isOpen, setIsOpen] = React.useState(false)

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <motion.nav 
      className="fixed w-full z-50 bg-black/80 backdrop-blur-sm border-b border-gray-800"
      initial="initial"
      animate="animate"
      variants={slideIn}
    >
      <div className="container mx-auto px-6 py-8 relative">
        <div className="flex items-center justify-between">
          {/* Text-based logo design */}
          <Link to="/" className="absolute left-6 my-4" onClick={scrollToTop}>
            <motion.div 
              className="relative cursor-pointer"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex flex-col">
                <div className="flex items-center gap-3">
                <img 
                  src="https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/Logos%20JUMP%2Fjump_icon-shapes.png?alt=media&token=fc78beda-d61d-42f7-9280-2bfda0547d1e" 
                  alt="JUMP AI Logo"
                  className="w-8 h-8 object-contain [filter:invert(47%)_sepia(82%)_saturate(1642%)_hue-rotate(191deg)_brightness(91%)_contrast(101%)]" 
                />
                <span className="text-3xl font-bold tracking-tight">
                  <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">jump</span>
                  <span className="text-pink-500 ml-2">Ai</span>
                </span>
                </div>
                <span className="text-gray-400 text-sm -mt-1.25 ml-12">Technologies</span>
              </div>
            </motion.div>
          </Link>
          
          <div className="hidden md:flex justify-center space-x-8 w-full pl-32">
            <NavLink href="/#products">Our Products</NavLink>
            <NavLink href="/team">Team</NavLink>
            <NavLink href="/company">Our Company</NavLink>
            <NavLink href="/#contact">Contact</NavLink>
          </div>

          <button 
            className="md:hidden text-white absolute right-4"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <motion.div 
            className="md:hidden pt-4 pb-2 space-y-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <MobileNavLink href="/#products" onClick={() => setIsOpen(false)}>Our Products</MobileNavLink>
            <MobileNavLink href="/team" onClick={() => setIsOpen(false)}>Team</MobileNavLink>
            <MobileNavLink href="/company" onClick={() => setIsOpen(false)}>Our Company</MobileNavLink>
            <MobileNavLink href="/#contact" onClick={() => setIsOpen(false)}>Contact</MobileNavLink>
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}
