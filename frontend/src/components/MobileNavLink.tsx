import React from 'react'
import { motion } from 'framer-motion'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { scrollToAnchor } from '../utils/scroll'

interface MobileNavLinkProps {
  href: string
  children: React.ReactNode
  onClick: () => void
}

// MobileNavLink component - Handles navigation for mobile menu items
export const MobileNavLink = React.memo(function MobileNavLink({ 
  href, 
  children, 
  onClick 
}: MobileNavLinkProps) {
  const location = useLocation()
  const navigate = useNavigate()

  React.useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0)
    }
  }, [location.pathname])

  const handleClick = React.useCallback((e: React.MouseEvent) => {
    if (href.includes('#')) {
      e.preventDefault()
      if (location.pathname !== '/' && href.includes('#')) {
        navigate('/', { replace: true })
        setTimeout(() => scrollToAnchor(href), 100)
      } else {
        scrollToAnchor(href)
      }
    }
    onClick()
  }, [href, location.pathname, navigate, onClick])

  if (href.startsWith('#') || href.includes('#')) {
    return (
      <motion.a
        href={href}
        className="block text-gray-200 hover:text-white transition-colors px-4 py-2 relative group"
        whileTap={{ scale: 0.95 }}
        onClick={handleClick}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.div whileTap={{ scale: 0.95 }}>
      <Link
        to={href}
        className="block text-gray-200 hover:text-white transition-colors px-4 py-2 relative group"
        onClick={onClick}
      >
        {children}
      </Link>
    </motion.div>
  )
})