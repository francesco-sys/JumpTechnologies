import React, { useEffect, useRef } from 'react'

interface Props {
  width?: number
  height?: number
}

const ICON_URL = "https://firebasestorage.googleapis.com/v0/b/jumpaitechnologies.firebasestorage.app/o/Logos%20JUMP%2Fjump_icon-shapes.png?alt=media&token=fc78beda-d61d-42f7-9280-2bfda0547d1e"

export function LinkedInLogo({ width = 300, height = 300 }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    canvas.width = width
    canvas.height = height

    // Clear canvas
    ctx.fillStyle = 'transparent'
    ctx.fillRect(0, 0, width, height)

    // Calculate center position
    const centerX = width / 2
    const centerY = height / 2

    // Load and draw the icon
    const icon = new Image()
    icon.src = ICON_URL
    
    icon.onload = () => {
      // Clear canvas with black background
      ctx.fillStyle = '#000000'
      ctx.fillRect(0, 0, width, height)

      // Calculate sizes and positions
      const iconSize = height * 0.32 // Icon takes 32% of height
      const textHeight = height * 0.22 // Text takes 22% of height
      
      // Position calculations
      const iconY = height * 0.08 // Icon at 8% from top
      const textY = height * 0.60 // Main text at 60% from top
      const subTextY = height * 0.75 // Sub text at 75% from top
      
      // Set up text properties to measure width
      ctx.font = `bold ${textHeight}px Inter, sans-serif`
      
      // Measure text widths
      const jumpWidth = ctx.measureText('jump').width
      const aiWidth = ctx.measureText('Ai').width
      const totalTextWidth = jumpWidth + aiWidth + 10 // 10 is the gap between words
      
      // Calculate text start position to center both text and icon
      const textStartX = centerX - totalTextWidth / 2
      
      // Draw and apply filter to icon
      ctx.save()
      // Apply the blue filter
      ctx.filter = 'invert(47%) sepia(82%) saturate(1642%) hue-rotate(191deg) brightness(91%) contrast(101%)'
      ctx.drawImage(
        icon,
        textStartX + (totalTextWidth - iconSize) / 2, // Center icon with text
        iconY,
        iconSize,
        iconSize
      )
      ctx.restore()

      // Create gradient for 'jump'
      const gradient = ctx.createLinearGradient(
        centerX - textHeight * 1.5, 
        textY, 
        centerX + textHeight, 
        textY
      )
      gradient.addColorStop(0, '#3B82F6')   // blue-500
      gradient.addColorStop(0.5, '#A855F7') // purple-500
      gradient.addColorStop(1, '#EC4899')   // pink-500

      // Draw 'jump'
      ctx.textAlign = 'left'
      ctx.fillStyle = gradient
      ctx.fillText('jump', textStartX, textY)

      // Draw 'Ai'
      ctx.fillStyle = '#EC4899' // pink-500
      ctx.fillText('Ai', textStartX + jumpWidth + 10, textY) // 10px gap

      // Draw 'Technologies'
      ctx.font = `${textHeight * 0.35}px Inter, sans-serif`
      ctx.textAlign = 'center'
      ctx.fillStyle = '#9CA3AF' // gray-400
      ctx.fillText('Technologies', centerX, subTextY)
    }

    // Handle loading errors
    icon.onerror = () => {
      console.error('Failed to load icon image')
    }
  }, [width, height])

  return (
    <canvas 
      ref={canvasRef} 
      width={width} 
      height={height}
      style={{ width: width, height: height }}
    />
  )
}
