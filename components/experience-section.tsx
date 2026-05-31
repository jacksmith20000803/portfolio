"use client"

import { motion } from "framer-motion"
import { Building2, MapPin, Calendar } from "lucide-react"

const experiences = [
  {
    company: "TechCorp Global",
    role: "Senior Full Stack Engineer",
    period: "2022 — Present",
    location: "San Francisco, CA",
    description: "Leading development of cloud-native applications serving 10M+ users. Architected microservices infrastructure reducing latency by 60%.",
    achievements: [
      "Led migration to Kubernetes, reducing infrastructure costs by 40%",
      "Built real-time analytics pipeline processing 1B+ events daily",
      "Mentored team of 8 engineers, improving team velocity by 35%",
    ],
    tags: ["React", "Node.js", "AWS", "Kubernetes", "PostgreSQL"],
    gradient: "from-cyan-500/20 to-blue-500/20",
  },
  {
    company: "AI Innovations Inc",
    role: "Full Stack Developer",
    period: "2019 — 2022",
    location: "New York, NY",
    description: "Core engineer on AI-powered SaaS products. Developed NLP features and integrated LLM capabilities into production systems.",
    achievements: [
      "Built conversational AI platform handling 100K+ daily conversations",
      "Implemented RAG system improving response accuracy by 45%",
      "Optimized ML inference pipeline, reducing costs by 50%",
    ],
    tags: ["Python", "React", "TensorFlow", "GCP", "Redis"],
    gradient: "from-violet-500/20 to-purple-500/20",
  },
  {
    company: "StartupXYZ",
    role: "Software Engineer",
    period: "2017 — 2019",
    location: "Austin, TX",
    description: "Early engineer at Series A startup. Built core platform features from scratch and helped scale to 500K users.",
    achievements: [
      "Architected event-driven system handling 10K requests/second",
      "Built real-time collaboration features using WebSockets",
      "Implemented CI/CD pipeline reducing deployment time by 80%",
    ],
    tags: ["Vue.js", "Go", "PostgreSQL", "Docker", "AWS"],
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
  {
    company: "Digital Agency Co",
    role: "Junior Developer",
    period: "2016 — 2017",
    location: "Seattle, WA",
    description: "Started career building web applications for diverse clients. Gained experience across multiple tech stacks and industries.",
    achievements: [
      "Delivered 20+ client projects on time and within budget",
      "Developed custom CMS reducing content update time by 70%",
      "Created reusable component library adopted company-wide",
    ],
    tags: ["JavaScript", "PHP", "MySQL", "WordPress", "React"],
    gradient: "from-amber-500/20 to-orange-500/20",
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 section-veil" />
      
      <div className="relative container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Section header */}
          <div className="flex items-center gap-4 mb-4">
            <span className="text-accent font-mono text-sm">04</span>
            <h2 className="text-3xl md:text-4xl font-bold">Experience</h2>
          </div>
          <p className="text-muted-foreground mb-16 max-w-xl">
            My professional journey and the companies I&apos;ve had the pleasure to work with.
          </p>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-border/50 to-transparent transform md:-translate-x-1/2" />

            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline dot with ring */}
                <div className="absolute left-6 md:left-1/2 transform -translate-x-1/2 z-10">
                  <div className="relative">
                    <div className="w-3 h-3 bg-accent rounded-full glow" />
                    <div className="absolute inset-0 w-3 h-3 bg-accent rounded-full pulse-ring" />
                  </div>
                </div>

                {/* Content */}
                <div className={`flex-1 ml-14 md:ml-0 ${index % 2 === 0 ? "md:pr-16" : "md:pl-16"}`}>
                  <div className="group relative overflow-hidden rounded-2xl hover-card">
                    {/* Border gradient */}
                    <div className="absolute inset-0 rounded-2xl p-px bg-gradient-to-br from-border/50 via-transparent to-border/50 group-hover:from-accent/40 group-hover:to-chart-2/40 transition-all duration-500" />
                    
                    <div className="relative bg-card rounded-2xl p-6 overflow-hidden">
                      {/* Hover gradient */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${exp.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                      
                      <div className="relative z-10">
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                          <div className="flex items-center gap-2 text-accent">
                            <Building2 className="w-4 h-4" />
                            <span className="font-semibold">{exp.company}</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground text-sm">
                            <MapPin className="w-3 h-3" />
                            {exp.location}
                          </div>
                        </div>

                        <h3 className="text-xl font-bold text-foreground mb-1">{exp.role}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono mb-4">
                          <Calendar className="w-3 h-3" />
                          {exp.period}
                        </div>
                        
                        <p className="text-muted-foreground mb-4 leading-relaxed">
                          {exp.description}
                        </p>

                        {/* Achievements */}
                        <ul className="space-y-2 mb-4">
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <span className="text-accent mt-0.5">&#8250;</span>
                              {achievement}
                            </li>
                          ))}
                        </ul>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2">
                          {exp.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 text-xs font-mono bg-secondary/70 border border-border/50 text-muted-foreground rounded-md"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block flex-1" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
