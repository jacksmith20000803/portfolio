"use client"

import { useState, useRef, useCallback } from "react"
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion"
import { ExternalLink, Github, X, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const projects = [
  {
    id: 1,
    title: "CloudSync Pro",
    subtitle: "Enterprise SaaS Platform",
    description: "A comprehensive cloud management platform enabling enterprises to orchestrate their multi-cloud infrastructure with real-time monitoring, cost optimization, and automated scaling.",
    longDescription: "Built to handle the complexity of modern cloud infrastructure, CloudSync Pro provides a unified dashboard for managing AWS, GCP, and Azure resources. The platform features intelligent cost prediction algorithms, automated compliance checking, and a powerful API for custom integrations.",
    tags: ["Next.js", "TypeScript", "AWS", "Kubernetes", "PostgreSQL"],
    gradient: "from-violet-500/30 via-purple-500/20 to-fuchsia-500/30",
    accentColor: "oklch(0.72 0.22 310)",
    borderGradient: "from-violet-500 via-purple-500 to-fuchsia-500",
    image: "/projects/cloudsync-pro.webp",
    github: "https://github.com",
    demo: "https://demo.com",
    stats: {
      users: "50K+",
      uptime: "99.99%",
      requests: "10M/day",
    },
  },
  {
    id: 2,
    title: "NeuralChat AI",
    subtitle: "AI-Powered Assistant",
    description: "An intelligent conversational AI platform leveraging GPT-4 and custom fine-tuned models for enterprise customer support automation with context-aware responses.",
    longDescription: "NeuralChat AI represents the next generation of customer support. Using advanced RAG (Retrieval-Augmented Generation) techniques, it provides accurate, contextual responses while maintaining conversation history and learning from interactions.",
    tags: ["React", "Python", "OpenAI", "LangChain", "Vector DB"],
    gradient: "from-cyan-500/30 via-blue-500/20 to-indigo-500/30",
    accentColor: "oklch(0.70 0.2 200)",
    borderGradient: "from-cyan-500 via-blue-500 to-indigo-500",
    image: "/projects/neuralchat-ai.webp",
    github: "https://github.com",
    demo: "https://demo.com",
    stats: {
      conversations: "1M+",
      accuracy: "95%",
      languages: "40+",
    },
  },
  {
    id: 3,
    title: "MetricsDash",
    subtitle: "Enterprise Analytics Dashboard",
    description: "Real-time analytics dashboard for tracking business KPIs with customizable widgets, automated reporting, and predictive insights powered by machine learning.",
    longDescription: "MetricsDash transforms raw data into actionable insights. With support for 100+ data sources, real-time streaming, and AI-powered anomaly detection, it helps businesses make data-driven decisions faster than ever.",
    tags: ["Next.js", "D3.js", "GraphQL", "TimescaleDB", "Redis"],
    gradient: "from-emerald-500/30 via-green-500/20 to-teal-500/30",
    accentColor: "oklch(0.75 0.18 145)",
    borderGradient: "from-emerald-500 via-green-500 to-teal-500",
    image: "/projects/metricsdash.webp",
    github: "https://github.com",
    demo: "https://demo.com",
    stats: {
      dataPoints: "1B+",
      dashboards: "5K+",
      integrations: "100+",
    },
  },
  {
    id: 4,
    title: "Microservices Hub",
    subtitle: "Cloud-Native Architecture",
    description: "A reference implementation for building scalable microservices with service mesh, distributed tracing, and automated deployment pipelines.",
    longDescription: "This open-source project provides battle-tested patterns for microservices architecture. It includes templates for service discovery, load balancing, circuit breakers, and comprehensive observability tooling.",
    tags: ["Go", "gRPC", "Kubernetes", "Istio", "Prometheus"],
    gradient: "from-orange-500/30 via-amber-500/20 to-yellow-500/30",
    accentColor: "oklch(0.7 0.18 60)",
    borderGradient: "from-orange-500 via-amber-500 to-yellow-500",
    image: "/projects/microservices-hub.webp",
    github: "https://github.com",
    demo: "https://demo.com",
    stats: {
      stars: "12K+",
      forks: "2K+",
      contributors: "150+",
    },
  },
  {
    id: 5,
    title: "DevOps Command Center",
    subtitle: "Infrastructure Management Platform",
    description: "A centralized platform for monitoring cloud infrastructure, managing deployments, and automating operational workflows across multi-cloud environments.",
    longDescription: "DevOps Command Center provides complete visibility into infrastructure health, deployment pipelines, and operational metrics. Built for modern engineering teams, it simplifies cloud operations with intelligent automation and predictive monitoring.",
    tags: ["React", "Terraform", "AWS", "Docker", "Grafana"],
    gradient: "from-violet-500/30 via-purple-500/20 to-fuchsia-500/30",
    accentColor: "oklch(0.72 0.21 300)",
    borderGradient: "from-violet-500 via-purple-500 to-fuchsia-500",
    image: "/projects/devops-command-center.webp",
    github: "https://github.com",
    demo: "https://demo.com",
    stats: {
      servers: "10K+",
      deployments: "500K+",
      uptime: "99.99%",
    },
  },
  {
    id: 6,
    title: "FinTrack Pro",
    subtitle: "Personal Finance Intelligence",
    description: "An AI-powered finance management application that analyzes spending patterns, predicts expenses, and helps users achieve financial goals.",
    longDescription: "FinTrack Pro transforms personal finance management with machine learning-driven insights, smart budgeting tools, and real-time transaction categorization across multiple banking providers.",
    tags: ["Next.js", "TypeScript", "Plaid", "PostgreSQL", "OpenAI"],
    gradient: "from-green-500/30 via-emerald-500/20 to-lime-500/30",
    accentColor: "oklch(0.76 0.18 150)",
    borderGradient: "from-green-500 via-emerald-500 to-lime-500",
    image: "/projects/fintrack-pro.webp",
    github: "https://github.com",
    demo: "https://demo.com",
    stats: {
      transactions: "50M+",
      users: "100K+",
      savings: "$25M+",
    },
  },
  {
    id: 7,
    title: "HealthSync",
    subtitle: "Digital Healthcare Platform",
    description: "A secure telemedicine ecosystem connecting patients, doctors, and healthcare providers through virtual consultations and AI-assisted diagnostics.",
    longDescription: "HealthSync streamlines healthcare delivery with integrated appointment scheduling, medical records management, video consultations, and intelligent patient monitoring systems.",
    tags: ["React", "Node.js", "WebRTC", "MongoDB", "TensorFlow"],
    gradient: "from-red-500/30 via-rose-500/20 to-pink-500/30",
    accentColor: "oklch(0.74 0.2 20)",
    borderGradient: "from-red-500 via-rose-500 to-pink-500",
    image: "/projects/healthsync.webp",
    github: "https://github.com",
    demo: "https://demo.com",
    stats: {
      patients: "500K+",
      consultations: "2M+",
      providers: "5K+",
    },
  },
  {
    id: 8,
    title: "EduSphere",
    subtitle: "Interactive Learning Platform",
    description: "A next-generation e-learning platform featuring adaptive learning paths, AI tutors, and immersive virtual classrooms.",
    longDescription: "EduSphere personalizes education through machine learning algorithms that adapt content delivery to individual learning styles while providing educators with advanced analytics.",
    tags: ["Vue.js", "NestJS", "WebSockets", "PostgreSQL", "OpenAI"],
    gradient: "from-sky-500/30 via-cyan-500/20 to-blue-500/30",
    accentColor: "oklch(0.75 0.2 230)",
    borderGradient: "from-sky-500 via-cyan-500 to-blue-500",
    image: "/projects/edusphere.webp",
    github: "https://github.com",
    demo: "https://demo.com",
    stats: {
      students: "1M+",
      courses: "20K+",
      completionRate: "92%",
    },
  },
  {
    id: 9,
    title: "CommerceFlow",
    subtitle: "Headless E-Commerce Suite",
    description: "A scalable commerce platform with omnichannel inventory management, AI recommendations, and advanced order fulfillment automation.",
    longDescription: "CommerceFlow empowers brands with a flexible headless architecture, enabling seamless shopping experiences across web, mobile, and in-store channels.",
    tags: ["Next.js", "GraphQL", "Stripe", "Redis", "Elasticsearch"],
    gradient: "from-orange-500/30 via-amber-500/20 to-yellow-500/30",
    accentColor: "oklch(0.78 0.19 75)",
    borderGradient: "from-orange-500 via-amber-500 to-yellow-500",
    image: "/projects/commerceflow.webp",
    github: "https://github.com",
    demo: "https://demo.com",
    stats: {
      orders: "100M+",
      merchants: "8K+",
      revenue: "$2B+",
    },
  },
  {
    id: 10,
    title: "CyberGuard X",
    subtitle: "Security Operations Platform",
    description: "An enterprise cybersecurity platform providing threat detection, incident response automation, and real-time security analytics.",
    longDescription: "CyberGuard X leverages AI-driven threat intelligence and behavioral analytics to identify, prioritize, and mitigate security risks before they impact operations.",
    tags: ["Go", "Kafka", "Elastic Stack", "Kubernetes", "Rust"],
    gradient: "from-slate-500/30 via-gray-500/20 to-zinc-500/30",
    accentColor: "oklch(0.68 0.05 260)",
    borderGradient: "from-slate-500 via-gray-500 to-zinc-500",
    image: "/projects/cyberguard-x.webp",
    github: "https://github.com",
    demo: "https://demo.com",
    stats: {
      threatsBlocked: "50M+",
      clients: "2K+",
      responseTime: "<1s",
    },
  },
  {
    id: 11,
    title: "StreamForge",
    subtitle: "Video Streaming Infrastructure",
    description: "A cloud-native streaming platform supporting live broadcasts, adaptive bitrate delivery, and real-time audience analytics.",
    longDescription: "StreamForge enables organizations to deliver high-quality live and on-demand video experiences globally with ultra-low latency and scalable architecture.",
    tags: ["Next.js", "FFmpeg", "WebRTC", "AWS", "Redis"],
    gradient: "from-pink-500/30 via-purple-500/20 to-indigo-500/30",
    accentColor: "oklch(0.73 0.22 320)",
    borderGradient: "from-pink-500 via-purple-500 to-indigo-500",
    image: "/projects/streamforge.webp",
    github: "https://github.com",
    demo: "https://demo.com",
    stats: {
      viewers: "10M+",
      streams: "500K+",
      countries: "120+",
    },
  },
  {
    id: 12,
    title: "SmartLogix",
    subtitle: "Supply Chain Intelligence",
    description: "A logistics optimization platform using AI and real-time tracking to improve delivery efficiency and inventory forecasting.",
    longDescription: "SmartLogix combines IoT tracking, predictive analytics, and route optimization to help enterprises reduce costs and improve supply chain performance.",
    tags: ["React", "Python", "FastAPI", "PostGIS", "Apache Kafka"],
    gradient: "from-teal-500/30 via-emerald-500/20 to-cyan-500/30",
    accentColor: "oklch(0.74 0.17 180)",
    borderGradient: "from-teal-500 via-emerald-500 to-cyan-500",
    image: "/projects/smartlogix.webp",
    github: "https://github.com",
    demo: "https://demo.com",
    stats: {
      shipments: "200M+",
      warehouses: "500+",
      efficiencyGain: "35%",
    },
  }
]

function ProjectCard({ project, index, onClick }: { project: typeof projects[0], index: number, onClick: () => void }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { stiffness: 150, damping: 20 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springConfig)

  // Spotlight position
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
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        transformPerspective: 1000,
      }}
      className={`group cursor-pointer relative ${index === 0 ? "md:col-span-2" : ""}`}
    >
      {/* Animated gradient border */}
      <motion.div
        className={`absolute -inset-[1px] rounded-2xl bg-gradient-to-r ${project.borderGradient} opacity-0 blur-sm transition-opacity duration-500`}
        animate={{ opacity: isHovered ? 0.6 : 0 }}
      />

      {/* Rotating border effect on hover */}
      <motion.div
        className="absolute -inset-[1px] rounded-2xl overflow-hidden"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          className={`absolute inset-0 bg-gradient-conic ${project.borderGradient}`}
          animate={{ rotate: isHovered ? 360 : 0 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          style={{
            background: `conic-gradient(from 0deg, ${project.accentColor}, oklch(0.70 0.2 270), ${project.accentColor})`,
          }}
        />
      </motion.div>

      {/* Card content */}
      <div className="relative h-full bg-card rounded-2xl p-6 md:p-8 overflow-hidden border border-border/50">
        {/* Spotlight effect */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(500px circle at ${spotlightX.get()}% ${spotlightY.get()}%, ${project.accentColor.replace(')', ' / 0.15)')}, transparent 50%)`,
          }}
        />

        {/* Gradient background on hover */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${project.gradient} transition-opacity duration-500`}
          animate={{ opacity: isHovered ? 1 : 0 }}
        />

        <div className="relative z-10" style={{ transform: "translateZ(40px)" }}>
          <div className="mb-5 overflow-hidden rounded-xl border border-border/50">
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              width={1200}
              height={700}
              className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex items-start justify-between mb-4">
            <div>
              <motion.p
                className="text-sm font-mono mb-1"
                style={{ color: project.accentColor }}
              >
                {project.subtitle}
              </motion.p>
              <h3 className="text-xl md:text-2xl font-bold text-foreground">
                {project.title}
              </h3>
            </div>
            <motion.div
              className="p-2.5 rounded-xl bg-secondary/50 opacity-0 group-hover:opacity-100 transition-all"
              whileHover={{ scale: 1.1, rotate: 45 }}
              style={{
                boxShadow: isHovered ? `0 0 20px ${project.accentColor.replace(')', ' / 0.3)')}` : 'none'
              }}
            >
              <ArrowUpRight className="w-4 h-4" />
            </motion.div>
          </div>

          <p className="text-muted-foreground mb-6 line-clamp-2 leading-relaxed">
            {project.description}
          </p>

          {/* Tags with hover effect */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag, tagIndex) => (
              <motion.span
                key={tag}
                className="px-3 py-1.5 text-xs font-mono bg-secondary/70 text-muted-foreground rounded-lg border border-border/50"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 + tagIndex * 0.05 }}
                whileHover={{
                  scale: 1.05,
                  backgroundColor: project.accentColor.replace(')', ' / 0.2)'),
                  color: project.accentColor,
                }}
              >
                {tag}
              </motion.span>
            ))}
          </div>

          {/* Stats with animated counter effect */}
          <div className="flex gap-6">
            {Object.entries(project.stats).map(([key, value], statIndex) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + statIndex * 0.1 }}
              >
                <p className="text-lg font-bold text-foreground">{value}</p>
                <p className="text-xs text-muted-foreground capitalize">{key}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Beam effect on hover */}
        <motion.div
          className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl"
          animate={{ opacity: isHovered ? 1 : 0 }}
        >
          <motion.div
            className="absolute top-0 left-0 w-full h-full"
            style={{
              background: `linear-gradient(90deg, transparent, ${project.accentColor.replace(')', ' / 0.1)')}, transparent)`,
              transform: 'translateX(-100%) skewX(-15deg)',
            }}
            animate={isHovered ? { transform: ['translateX(-100%) skewX(-15deg)', 'translateX(200%) skewX(-15deg)'] } : {}}
            transition={{ duration: 1, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </motion.div>
  )
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)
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
    <section
      id="projects"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative py-32 overflow-hidden"
    >
      {/* Dynamic background */}
      <div className="absolute inset-0 section-veil-accent" />
      <div className="absolute inset-0 dot-pattern opacity-40" />
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(1000px circle at ${mousePosition.x}% ${mousePosition.y}%, oklch(0.72 0.22 310 / 0.05), transparent 50%)`,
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
            <span className="text-accent font-mono text-sm">03</span>
            <h2 className="text-3xl md:text-4xl font-bold gradient-text">Featured Projects</h2>
          </div>
          <p className="text-muted-foreground mb-12 max-w-xl">
            A selection of projects I&apos;ve built, from enterprise SaaS platforms to open-source tools.
          </p>

          {/* Projects grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[oklch(0.14_0.08_285/0.75)] backdrop-blur-xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl max-h-[90vh] overflow-y-auto"
            >
              {/* Animated border */}
              <motion.div
                className={`absolute -inset-[1px] rounded-2xl bg-gradient-to-r ${selectedProject.borderGradient} opacity-60`}
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              />

              <div className="relative bg-card rounded-2xl p-8 border border-border/50">
                {/* Close button */}
                <motion.button
                  onClick={() => { setSelectedProject(null), console.log("clicked") }}
                  className="absolute top-4 z-999 right-4 p-2.5 rounded-full hover:bg-secondary/50 transition-colors"
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X className="w-5 h-5" />
                </motion.button>

                <div className={`absolute inset-0 bg-gradient-to-br ${selectedProject.gradient} opacity-40 rounded-2xl`} />

                <div className="relative z-10">
                  <p className="text-sm font-mono mb-2" style={{ color: selectedProject.accentColor, maxWidth: "50%" }}>
                    {selectedProject.subtitle}
                  </p>
                  <h3 className="text-3xl font-bold text-foreground mb-4">{selectedProject.title}</h3>

                  <div className="mb-6 overflow-hidden rounded-xl border border-border/50">
                    <Image
                      src={selectedProject.image}
                      alt={`${selectedProject.title} full preview`}
                      width={1200}
                      height={700}
                      className="h-56 w-full object-cover md:h-64"
                    />
                  </div>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {selectedProject.longDescription}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 text-sm font-mono bg-secondary/70 text-foreground rounded-lg border border-border/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 mb-8 p-5 bg-secondary/30 rounded-xl border border-border/50">
                    {Object.entries(selectedProject.stats).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <p className="text-2xl font-bold text-foreground">{value}</p>
                        <p className="text-sm text-muted-foreground capitalize">{key}</p>
                      </div>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-4">
                    <Button
                      size="lg"
                      className="flex-1 bg-foreground text-background hover:bg-foreground/90 btn-glow"
                      onClick={() => window.open(selectedProject.demo, "_blank")}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="flex-1 hover-card border-border/50"
                      onClick={() => window.open(selectedProject.github, "_blank")}
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Source Code
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
