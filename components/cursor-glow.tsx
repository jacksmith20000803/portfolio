"use client"

import { useEffect, useState, useCallback } from "react"
import { motion, useSpring, useMotionValue, useTransform } from "framer-motion"

interface TrailParticle {
  id: number
  x: number
  y: number
  opacity: number
}

export function CursorGlow() {
  const [isVisible, setIsVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [trail, setTrail] = useState<TrailParticle[]>([])

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  const springConfig = { damping: 30, stiffness: 200, mass: 0.5 }
  const cursorX = useSpring(mouseX, springConfig)
  const cursorY = useSpring(mouseY, springConfig)
  
  // Slower follower for second glow
  const slowSpringConfig = { damping: 50, stiffness: 100, mass: 1 }
  const slowX = useSpring(mouseX, slowSpringConfig)
  const slowY = useSpring(mouseY, slowSpringConfig)

  // Scale based on movement speed
  const velocityX = useMotionValue(0)
  const velocityY = useMotionValue(0)
  
  const glowScale = useTransform(
    [velocityX, velocityY],
    ([vx, vy]: number[]) => {
      const speed = Math.sqrt(vx * vx + vy * vy)
      return 1 + Math.min(speed * 0.001, 0.5)
    }
  )

  const addTrailParticle = useCallback((x: number, y: number) => {
    const newParticle = {
      id: Date.now() + Math.random(),
      x,
      y,
      opacity: 0.6
    }
    setTrail(prev => [...prev.slice(-12), newParticle])
  }, [])

  useEffect(() => {
    let lastX = 0
    let lastY = 0
    let lastTime = Date.now()
    let frameCount = 0

    const handleMouseMove = (e: MouseEvent) => {
      const currentTime = Date.now()
      const dt = currentTime - lastTime
      
      if (dt > 0) {
        velocityX.set((e.clientX - lastX) / dt * 16)
        velocityY.set((e.clientY - lastY) / dt * 16)
      }

      lastX = e.clientX
      lastY = e.clientY
      lastTime = currentTime

      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      setIsVisible(true)

      // Add trail particles every few frames
      frameCount++
      if (frameCount % 3 === 0) {
        addTrailParticle(e.clientX, e.clientY)
      }

      // Check if hovering over interactive element
      const target = e.target as HTMLElement
      const isInteractive = target.closest('a, button, [role="button"], input, textarea, [data-interactive]')
      setIsHovering(!!isInteractive)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
      setTrail([])
    }

    window.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseleave", handleMouseLeave)

    // Fade out trail particles
    const fadeInterval = setInterval(() => {
      setTrail(prev => 
        prev
          .map(p => ({ ...p, opacity: p.opacity - 0.08 }))
          .filter(p => p.opacity > 0)
      )
    }, 50)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
      clearInterval(fadeInterval)
    }
  }, [mouseX, mouseY, velocityX, velocityY, addTrailParticle])

  return (
    <>
      {/* Trail particles */}
      <div className="pointer-events-none fixed inset-0 z-40 hidden md:block overflow-hidden">
        {trail.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-2 h-2 rounded-full"
            style={{
              left: particle.x - 4,
              top: particle.y - 4,
              background: `radial-gradient(circle, oklch(0.72 0.22 310 / ${particle.opacity}), transparent)`,
              filter: 'blur(2px)',
            }}
            initial={{ scale: 1, opacity: particle.opacity }}
            animate={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
        ))}
      </div>

      {/* Main cursor glow */}
      <motion.div
        className="pointer-events-none fixed z-30 hidden md:block"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          className="relative"
          animate={{
            scale: isHovering ? 1.5 : 1,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {/* Inner glow */}
          <motion.div
            className="absolute rounded-full"
            style={{
              width: 400,
              height: 400,
              x: -200,
              y: -200,
              background: isVisible 
                ? `radial-gradient(circle, oklch(0.72 0.22 310 / 0.12), oklch(0.70 0.2 270 / 0.06) 40%, transparent 70%)`
                : 'transparent',
              scale: glowScale,
            }}
            animate={{
              opacity: isVisible ? 1 : 0,
            }}
            transition={{ duration: 0.2 }}
          />
          
          {/* Interactive ring */}
          {isHovering && (
            <motion.div
              className="absolute rounded-full border-2"
              style={{
                width: 50,
                height: 50,
                x: -25,
                y: -25,
                borderColor: 'oklch(0.72 0.22 310 / 0.5)',
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            />
          )}
        </motion.div>
      </motion.div>

      {/* Secondary slower glow */}
      <motion.div
        className="pointer-events-none fixed z-20 hidden md:block"
        style={{
          x: slowX,
          y: slowY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          className="rounded-full"
          style={{
            width: 600,
            height: 600,
            x: -300,
            y: -300,
            background: isVisible 
              ? `radial-gradient(circle, oklch(0.70 0.2 200 / 0.06), transparent 60%)`
              : 'transparent',
          }}
          animate={{
            opacity: isVisible ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </>
  )
}
