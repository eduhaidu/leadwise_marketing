'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface ScrollFadeProps {
  children: ReactNode
  direction?: 'up' | 'down' | 'left' | 'right'
  delay?: number
  duration?: number
  className?: string
}

export default function ScrollFade({ 
  children, 
  direction = 'up', 
  delay = 0, 
  duration = 0.6,
  className = ''
}: ScrollFadeProps) {
  
  // Define initial positions based on direction
  const directionOffset = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { y: 0, x: 40 },
    right: { y: 0, x: -40 }
  }

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        ...directionOffset[direction]
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0
      }}
      viewport={{ 
        once: true,  // Animation triggers only once
        amount: 0.3  // Trigger when 30% of element is visible
      }}
      transition={{
        duration: duration,
        delay: delay,
        ease: [0.25, 0.4, 0.25, 1] // Smooth easing
      }}
    >
      {children}
    </motion.div>
  )
}
