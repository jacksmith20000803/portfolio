"use client"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { Code2, Lightbulb, Rocket, Users, Sparkles } from "lucide-react"
import { useRef, useCallback, useState } from "react"

const highlights = [
  {
    icon: Code2,
    title: "8+ Years",
    description: "Building production-grade applications",
    gradient: "from-cyan-500/30 to-blue-500/30",
    accentColor: "oklch(0.70 0.2 200)",
    bgImage: "./about/bg-1.webp",
  },
  {
    icon: Rocket,
    title: "50+ Projects",
    description: "From startups to enterprise",
    gradient: "from-violet-500/30 to-purple-500/30",
    accentColor: "oklch(0.72 0.22 310)",
    bgImage: "./about/bg-2.webp",
  },
  {
    icon: Users,
    title: "Team Lead",
    description: "Led teams of 5-15 engineers",
    gradient: "from-emerald-500/30 to-teal-500/30",
    accentColor: "oklch(0.75 0.18 145)",
    bgImage: "./about/bg-3.webp",
  },
  {
    icon: Lightbulb,
    title: "Product Focus",
    description: "Engineering with business impact",
    gradient: "from-amber-500/30 to-orange-500/30",
    accentColor: "oklch(0.7 0.18 60)",
    bgImage: "./about/bg-4.webp",
  },
]

function HighlightCard({ item, index }: { item: typeof highlights[0], index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { stiffness: 150, damping: 20 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), springConfig)
  
  const spotlightX = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 100]), springConfig)
  const spotlightY = useSpring(useTransform(mouseY, [-0.5, 0.5], [0, 100]), springConfig)

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x)
    mouseY.set(y)
  }, [mouseX, mouseY])

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0)
    mouseY.set(0)
    setIsHovered(false)
  }, [mouseX, mouseY])

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        transformPerspective: 1000,
      }}
      className="group"
    >
      <div className="relative h-full overflow-hidden rounded-2xl">
        {/* Animated border gradient */}
        <motion.div 
          className="absolute inset-0 rounded-2xl p-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `linear-gradient(135deg, ${item.accentColor}, oklch(0.70 0.2 270), ${item.accentColor})`,
          }}
        />
        
        <div className="relative h-full bg-card rounded-2xl p-6 overflow-hidden border border-border/50 group-hover:border-transparent transition-colors">
            {/* Background image (optional) */}
            {item.bgImage && (
              <div
                className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none"
                style={{ backgroundImage: `url(${item.bgImage})` }}
              />
            )}

            {/* Spotlight effect */}
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background: `radial-gradient(300px circle at ${spotlightX.get()}% ${spotlightY.get()}%, ${item.accentColor.replace(')', ' / 0.15)')}, transparent 50%)`,
              }}
            />

            {/* Gradient background on hover */}
            <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
          
          <div className="relative z-10" style={{ transform: "translateZ(30px)" }}>
            <motion.div 
              className="w-12 h-12 rounded-xl bg-secondary/70 border border-border/50 flex items-center justify-center mb-4 group-hover:border-transparent transition-all duration-300"
              style={{
                boxShadow: isHovered ? `0 0 20px ${item.accentColor.replace(')', ' / 0.3)')}` : 'none',
              }}
            >
              <item.icon className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" style={{ color: isHovered ? item.accentColor : undefined }} />
            </motion.div>
            <h3 className="font-bold text-foreground text-lg mb-1">{item.title}</h3>
            <p className="text-sm text-muted-foreground">{item.description}</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    })
  }, [])

  return (
    <section id="about" ref={sectionRef} onMouseMove={handleMouseMove} className="relative py-32 overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 section-veil" />
      
      {/* Mouse-responsive glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(800px circle at ${mousePosition.x}% ${mousePosition.y}%, oklch(0.72 0.22 310 / 0.04), transparent 50%)`,
        }}
      />
      
      <div className="relative container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          {/* Section header */}
          <div className="flex items-center gap-4 mb-4">
            <span className="text-accent font-mono text-sm">01</span>
            <h2 className="text-3xl md:text-4xl font-bold gradient-text">About</h2>
          </div>
          <p className="text-muted-foreground mb-16 max-w-xl">
            A brief introduction to who I am and what I do.
          </p>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left column - Story */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Highlight text with gradient */}
              <div className="relative mb-8">
                <Sparkles className="absolute -top-4 -left-4 w-6 h-6 text-accent/50" />
                <p className="text-2xl md:text-3xl font-light text-foreground leading-relaxed">
                  <span className="gradient-text-rainbow font-medium">Crafting digital experiences</span> that 
                  combine technical excellence with thoughtful design.
                </p>
              </div>
              
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  I&apos;m a Senior Full Stack Developer with over 8 years of experience 
                  building scalable systems that serve millions of users. My expertise 
                  spans the entire development lifecycle, from architecture design to 
                  deployment and optimization.
                </p>
                <p>
                  My focus areas include cloud infrastructure, AI integrations, and 
                  creating performant applications that don&apos;t compromise on user 
                  experience. I believe in writing clean, maintainable code that 
                  teams can build upon.
                </p>
                <p>
                  Beyond coding, I&apos;m passionate about mentoring developers, contributing 
                  to open source, and exploring the intersection of AI and software 
                  engineering.
                </p>
              </div>

              {/* Tech icons with hover effect */}
              <div className="flex gap-3 mt-8">
                {[
                  { name: "React", color: "oklch(0.70 0.2 200)" },
                  { name: "Node.js", color: "oklch(0.75 0.18 145)" },
                  { name: "AWS", color: "oklch(0.7 0.18 60)" },
                  { name: "AI", color: "oklch(0.72 0.22 310)" },
                ].map((tech, i) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    whileHover={{ 
                      scale: 1.1,
                      boxShadow: `0 0 20px ${tech.color.replace(')', ' / 0.3)')}`,
                    }}
                    className="px-4 py-2 rounded-lg bg-secondary/50 border border-border/50 text-sm font-mono text-muted-foreground hover:text-foreground hover:border-accent/50 transition-all cursor-default"
                  >
                    {tech.name}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right column - Highlights */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 gap-4"
            >
              {highlights.map((item, index) => (
                <HighlightCard key={item.title} item={item} index={index} />
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
