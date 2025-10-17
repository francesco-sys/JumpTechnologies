import React, { useEffect, useRef } from 'react'
import { motion, useAnimation, useMotionValue, useSpring, useTransform } from 'framer-motion'

type Particle = {
  x: number
  y: number
  size: number
  color: string
  velocity: { x: number; y: number }
}

export function DynamicBackground() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  const springConfig = { damping: 25, stiffness: 150 }
  const springX = useSpring(mouseX, springConfig)
  const springY = useSpring(mouseY, springConfig)

  // Floating shapes configuration
  const shapes = Array.from({ length: 6 }).map((_, i) => ({
    initialDelay: i * 0.2,
    color: `rgba(${i * 40}, ${100 + i * 20}, 255, 0.3)`,
    position: {
      left: `${(i % 3) * 33}%`,
      top: `${Math.floor(i / 3) * 50}%`
    }
  }))

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect()
      if (rect) {
        const x = (e.clientX - rect.left) / rect.width
        const y = (e.clientY - rect.top) / rect.height
        mouseX.set(x)
        mouseY.set(y)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])



  const particleX = useTransform(springX, [0, 1], [-50, 50])
  const particleY = useTransform(springY, [0, 1], [-50, 50])
  
  const glowX = useTransform(springX, [0, 1], ['30%', '70%'])
  const glowY = useTransform(springY, [0, 1], ['30%', '70%'])

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      {/* Gradient Mesh Background */}
      <motion.div 
        className="absolute inset-0" 
        style={{
          background: `radial-gradient(circle at ${glowX}px ${glowY}px, rgba(0, 163, 255, 0.3) 0%, rgba(191, 0, 255, 0.3) 50%, rgba(0, 0, 0, 0) 70%)`
        }}
        animate={{
          opacity: [0.4, 0.6, 0.4]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />
      
      {/* Animated Geometric Shapes */}
      {shapes.map((animations, index) => (
        <motion.div
          key={index}
          className="absolute w-64 h-64 rounded-full"
          style={{
            background: `radial-gradient(circle, ${animations.color} 0%, rgba(0, 0, 0, 0) 70%)`,
            boxShadow: `0 0 100px ${animations.color}`,
            ...animations.position,
            filter: 'blur(8px)'
          }}
          animate={{
            rotate: [0, 360],
            y: ['-10%', '10%', '-10%'],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
            delay: animations.initialDelay,
            y: {
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut'
            },
            scale: {
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut'
            }
          }}
        />
      ))}

      {/* Interactive Particle Layer */}
      <motion.div
        className="absolute inset-0"
        style={{ x: particleX, y: particleY }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(120,_120,_255,_0.5)_1px,_transparent_1px)] [background-size:40px_40px] opacity-95" />
      </motion.div>

      {/* Mesh Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_90%)] opacity-35" />
    </div>
  )
}
