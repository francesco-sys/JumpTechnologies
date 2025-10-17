import React from 'react'
import { motion } from 'framer-motion'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { scrollToAnchor } from '../utils/scroll'

interface NavLinkProps {
  href: string
  children: React.ReactNode
}

export function NavLink({ href, children }: NavLinkProps) {
  const location = useLocation()
  const navigate = useNavigate()

  React.useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0)
    }
  }, [location.pathname])

  const handleClick = (e: React.MouseEvent) => {
    if (href.includes('#')) {
      e.preventDefault()
      if (location.pathname !== '/' && href.includes('#')) {
        navigate('/', { replace: true })
        setTimeout(() => scrollToAnchor(href), 100)
      } else {
        scrollToAnchor(href)
      }
    }
  }

  return href.startsWith('#') || href.includes('#') ? (
    <motion.a
      href={href}
      onClick={handleClick}
      className="text-gray-200 hover:text-white transition-colors relative group"
      whileHover={{
        scale: 1.05,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.a>
  ) : (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
      <Link
        to={href}
        className="text-gray-200 hover:text-white transition-colors relative group"
      >
        {children}
      </Link>
    </motion.div>
  )
}