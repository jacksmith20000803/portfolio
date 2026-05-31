"use client"

import { motion } from "framer-motion"
import { useEffect, useRef } from "react"

interface LightMote {
  angle: number
  dist: number
  speed: number
  size: number
  hue: number
  phase: number
}

export function BootSophisticatedLight() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const resize = () => {
      const rect = container.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      canvas.style.width = `${rect.width}px`
      canvas.style.height = `${rect.height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const motes: LightMote[] = Array.from({ length: 55 }, (_, i) => ({
      angle: (i / 55) * Math.PI * 2 + Math.random() * 0.5,
      dist: Math.random() * 0.05,
      speed: 0.0008 + Math.random() * 0.0012,
      size: 2 + Math.random() * 5,
      hue: [280, 310, 200, 330, 270][i % 5] + Math.random() * 20,
      phase: Math.random() * Math.PI * 2,
    }))

    const start = performance.now()
    let raf = 0

    const draw = (now: number) => {
      const elapsed = (now - start) / 1000
      const w = container.clientWidth
      const h = container.clientHeight
      const cx = w / 2
      const cy = h / 2
      const maxR = Math.max(w, h) * 0.65

      ctx.clearRect(0, 0, w, h)

      const intensity = Math.min(1, elapsed * 1.8) * Math.max(0, 1 - (elapsed - 1) * 0.8)

      for (const m of motes) {
        if (reduced) continue
        m.dist += m.speed * (1 + intensity * 0.5)
        if (m.dist > 1) m.dist = 0

        const r = m.dist * maxR
        const x = cx + Math.cos(m.angle + elapsed * 0.3) * r
        const y = cy + Math.sin(m.angle + elapsed * 0.25) * r * 0.85
        const pulse = 0.5 + 0.5 * Math.sin(elapsed * 3 + m.phase)
        const alpha = intensity * pulse * (1 - m.dist) * 0.7

        const grad = ctx.createRadialGradient(x, y, 0, x, y, m.size * 4)
        grad.addColorStop(0, `hsla(${m.hue}, 90%, 75%, ${alpha})`)
        grad.addColorStop(0.4, `hsla(${m.hue + 15}, 85%, 60%, ${alpha * 0.5})`)
        grad.addColorStop(1, `hsla(${m.hue}, 70%, 50%, 0)`)

        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(x, y, m.size * 4, 0, Math.PI * 2)
        ctx.fill()
      }

      // Soft center bloom on canvas
      const bloom = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR * 0.9)
      const bloomA = intensity * 0.55
      bloom.addColorStop(0, `oklch(0.95 0.08 310 / ${bloomA})`)
      bloom.addColorStop(0.2, `oklch(0.8 0.18 300 / ${bloomA * 0.7})`)
      bloom.addColorStop(0.45, `oklch(0.65 0.2 270 / ${bloomA * 0.4})`)
      bloom.addColorStop(0.7, `oklch(0.55 0.18 200 / ${bloomA * 0.2})`)
      bloom.addColorStop(1, "oklch(0.5 0.15 330 / 0)")
      ctx.fillStyle = bloom
      ctx.fillRect(0, 0, w, h)

      if (elapsed < 1.35) {
        raf = requestAnimationFrame(draw)
      }
    }

    raf = requestAnimationFrame(draw)
    const ro = new ResizeObserver(resize)
    ro.observe(container)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-30 overflow-visible pointer-events-none"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Prismatic core */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 boot-light-prism"
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: [0.4, 1.05, 1.15], opacity: [0, 0.85, 0.7] }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Rotating spectral ring */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[115%] w-[115%] -translate-x-1/2 -translate-y-1/2 boot-light-spectrum"
        initial={{ scale: 0.5, opacity: 0, rotate: 0 }}
        animate={{
          scale: [0.5, 1, 1.08],
          opacity: [0, 0.75, 0.5],
          rotate: 120,
        }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />

      {/* Directional light beams */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute left-1/2 top-1/2 origin-bottom boot-light-beam"
          style={{
            width: "28%",
            height: "55%",
            marginLeft: "-14%",
            rotate: `${i * 45}deg`,
          }}
          initial={{ scaleY: 0.1, opacity: 0 }}
          animate={{ scaleY: [0.1, 1, 0.85], opacity: [0, 0.5, 0] }}
          transition={{
            duration: 1,
            ease: [0.22, 1, 0.36, 1],
            delay: i * 0.04,
          }}
        />
      ))}

      {/* Horizontal lens flare */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-px w-[140%] -translate-x-1/2 -translate-y-1/2 boot-light-flare-h"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: [0, 1, 1.1], opacity: [0, 0.9, 0.4] }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />
      <motion.div
        className="absolute left-1/2 top-1/2 h-[140%] w-px -translate-x-1/2 -translate-y-1/2 boot-light-flare-v"
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: [0, 1, 1.05], opacity: [0, 0.7, 0.35] }}
        transition={{ duration: 0.9, ease: "easeOut", delay: 0.05 }}
      />

      {/* Chromatic edge wash */}
      <motion.div
        className="absolute inset-0 boot-light-chromatic"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.65, 0.35] }}
        transition={{ duration: 1.1 }}
      />

      {/* Gentle pulse ring */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[90%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full border boot-light-ring"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: [0.6, 1.35, 1.5], opacity: [0, 0.6, 0] }}
        transition={{ duration: 1.15, ease: "easeOut" }}
      />
    </div>
  )
}
