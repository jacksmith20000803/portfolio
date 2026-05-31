"use client"

import { useState, useRef, useCallback } from "react"
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion"

const categories = [
  { id: "frontend", label: "Frontend", color: "oklch(0.70 0.2 200)" },
  { id: "backend", label: "Backend", color: "oklch(0.72 0.22 310)" },
  { id: "cloud", label: "Cloud", color: "oklch(0.75 0.18 145)" },
  { id: "database", label: "Database", color: "oklch(0.7 0.18 60)" },
  { id: "devops", label: "DevOps", color: "oklch(0.72 0.2 270)" },
  { id: "ai", label: "AI Tools", color: "oklch(0.72 0.22 310)" },
]

const skills = {
  frontend: [
    { name: "React", level: 95 },
    { name: "Next.js", level: 95 },
    { name: "TypeScript", level: 90 },
    { name: "Tailwind CSS", level: 90 },
    { name: "Vue.js", level: 75 },
    { name: "Framer Motion", level: 85 },
  ],
  backend: [
    { name: "Node.js", level: 95 },
    { name: "Python", level: 85 },
    { name: "Go", level: 70 },
    { name: "GraphQL", level: 85 },
    { name: "REST APIs", level: 95 },
    { name: "tRPC", level: 80 },
  ],
  cloud: [
    { name: "AWS", level: 90 },
    { name: "Google Cloud", level: 80 },
    { name: "Vercel", level: 95 },
    { name: "Azure", level: 70 },
    { name: "Cloudflare", level: 85 },
    { name: "Serverless", level: 90 },
  ],
  database: [
    { name: "PostgreSQL", level: 90 },
    { name: "MongoDB", level: 85 },
    { name: "Redis", level: 85 },
    { name: "Prisma", level: 90 },
    { name: "Supabase", level: 85 },
    { name: "Drizzle", level: 80 },
  ],
  devops: [
    { name: "Docker", level: 90 },
    { name: "Kubernetes", level: 75 },
    { name: "CI/CD", level: 90 },
    { name: "Terraform", level: 75 },
    { name: "GitHub Actions", level: 90 },
    { name: "Monitoring", level: 85 },
  ],
  ai: [
    { name: "OpenAI API", level: 90 },
    { name: "LangChain", level: 85 },
    { name: "Vector DBs", level: 80 },
    { name: "RAG Systems", level: 85 },
    { name: "AI SDK", level: 90 },
    { name: "Prompt Engineering", level: 85 },
  ],
}

function SkillCard({ skill, index, activeColor }: { skill: { name: string, level: number }, index: number, activeColor: string }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  const springConfig = { stiffness: 200, damping: 20 }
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
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="group relative overflow-hidden rounded-xl"
    >
      {/* Animated border gradient */}
      <motion.div 
        className="absolute inset-0 rounded-xl p-px opacity-0 transition-opacity duration-500"
        animate={{ opacity: isHovered ? 1 : 0 }}
        style={{
          background: `linear-gradient(135deg, ${activeColor}, oklch(0.70 0.2 270), ${activeColor})`,
        }}
      />
      
      <div className="relative bg-card rounded-xl p-5 overflow-hidden border border-border/50 group-hover:border-transparent transition-colors">
        {/* Spotlight effect */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(200px circle at ${spotlightX.get()}% ${spotlightY.get()}%, ${activeColor.replace(')', ' / 0.15)')}, transparent 50%)`,
          }}
        />
        
        {/* Hover gradient */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `linear-gradient(135deg, ${activeColor.replace(')', ' / 0.1)')}, transparent)`,
          }}
        />
        
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-foreground group-hover:text-foreground transition-colors">{skill.name}</h3>
            <motion.span 
              className="text-sm font-mono"
              style={{ color: activeColor }}
              animate={{ 
                textShadow: isHovered ? `0 0 10px ${activeColor.replace(')', ' / 0.5)')}` : 'none'
              }}
            >
              {skill.level}%
            </motion.span>
          </div>
          
          {/* Progress bar */}
          <div className="h-1.5 bg-secondary/70 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full relative overflow-hidden"
              style={{
                background: `linear-gradient(90deg, ${activeColor}, ${activeColor.replace('0.7', '0.85')})`,
              }}
              initial={{ width: 0 }}
              animate={{ width: `${skill.level}%` }}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.05, ease: "easeOut" }}
            >
              {/* Shimmer effect */}
              <motion.div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(90deg, transparent, oklch(1 0 0 / 0.3), transparent)',
                  backgroundSize: '200% 100%',
                }}
                animate={isHovered ? { 
                  backgroundPosition: ['200% 0', '-200% 0']
                } : {}}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function TechStackSection() {
  const [activeCategory, setActiveCategory] = useState("frontend")
  const sectionRef = useRef<HTMLElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  
  const activeColor = categories.find(c => c.id === activeCategory)?.color || "oklch(0.70 0.2 200)"

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    })
  }, [])

  return (
    <section id="skills" ref={sectionRef} onMouseMove={handleMouseMove} className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 section-veil" />
      
      {/* Mouse-responsive glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}% ${mousePosition.y}%, ${activeColor.replace(')', ' / 0.06)')}, transparent 50%)`,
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
            <span className="text-accent font-mono text-sm">02</span>
            <h2 className="text-3xl md:text-4xl font-bold gradient-text">Tech Stack</h2>
          </div>
          <p className="text-muted-foreground mb-12 max-w-xl">
            Technologies and tools I work with on a daily basis.
          </p>

          {/* Category tabs with animated indicator */}
          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all overflow-hidden ${
                  activeCategory === category.id
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Active background with glow */}
                {activeCategory === category.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: `linear-gradient(135deg, ${category.color.replace(')', ' / 0.2)')}, ${category.color.replace(')', ' / 0.1)')})`,
                      border: `1px solid ${category.color.replace(')', ' / 0.3)')}`,
                      boxShadow: `0 0 25px ${category.color.replace(')', ' / 0.25)')}`,
                    }}
                    transition={{ type: "spring", duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{category.label}</span>
              </motion.button>
            ))}
          </div>

          {/* Skills grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              {skills[activeCategory as keyof typeof skills].map((skill, index) => (
                <SkillCard
                  key={skill.name}
                  skill={skill}
                  index={index}
                  activeColor={activeColor}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
