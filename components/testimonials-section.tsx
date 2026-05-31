"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "CTO at TechStart",
    content: "One of the most talented engineers I've had the pleasure of working with. Their ability to architect complex systems while maintaining code quality is exceptional. They delivered our entire cloud infrastructure ahead of schedule.",
    avatar: "SC",
    color: "from-cyan-500 to-blue-500",
  },
  {
    id: 2,
    name: "Michael Roberts",
    role: "VP Engineering at ScaleUp",
    content: "A rare combination of technical expertise and business acumen. They don't just write code—they understand the product vision and translate it into scalable solutions. Our platform performance improved by 300% under their guidance.",
    avatar: "MR",
    color: "from-violet-500 to-purple-500",
  },
  {
    id: 3,
    name: "Emily Watson",
    role: "Product Manager at InnovateCo",
    content: "Working with them transformed our development process. Their proactive communication and ability to break down complex technical concepts made collaboration seamless. They're a true full-stack expert.",
    avatar: "EW",
    color: "from-emerald-500 to-teal-500",
  },
  {
    id: 4,
    name: "David Kim",
    role: "Founder at AIVentures",
    content: "They built our AI integration from the ground up, implementing cutting-edge ML pipelines that exceeded our expectations. Their deep knowledge of both frontend and AI/ML technologies is remarkable.",
    avatar: "DK",
    color: "from-amber-500 to-orange-500",
  },
]

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const next = () => {
    setDirection(1)
    setCurrent((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setDirection(-1)
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  }

  return (
    <section id="testimonials" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 section-veil-accent" />
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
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
            <span className="text-accent font-mono text-sm">06</span>
            <h2 className="text-3xl md:text-4xl font-bold">Testimonials</h2>
          </div>
          <p className="text-muted-foreground mb-16 max-w-xl">
            What colleagues and clients have to say about working with me.
          </p>

          {/* Testimonial carousel */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl">
              {/* Border gradient */}
              <div className="absolute inset-0 rounded-2xl p-px bg-gradient-to-br from-accent/30 via-border/50 to-chart-2/30" />
              
              <div className="relative bg-card rounded-2xl p-8 md:p-12 min-h-[320px] overflow-hidden">
                {/* Quote icon */}
                <Quote className="absolute top-8 left-8 w-12 h-12 text-accent/10" />
                
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={current}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="relative z-10"
                  >
                    <blockquote className="text-xl md:text-2xl text-foreground font-light leading-relaxed mb-8">
                      &ldquo;{testimonials[current].content}&rdquo;
                    </blockquote>
                    
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonials[current].color} flex items-center justify-center text-white font-semibold text-sm`}>
                        {testimonials[current].avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{testimonials[current].name}</p>
                        <p className="text-sm text-muted-foreground">{testimonials[current].role}</p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setDirection(index > current ? 1 : -1)
                      setCurrent(index)
                    }}
                    className={`h-2 rounded-full transition-all ${
                      index === current 
                        ? "bg-accent w-8" 
                        : "bg-border hover:bg-muted-foreground/50 w-2"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
              
              <div className="flex gap-2">
                <motion.button
                  onClick={prev}
                  className="p-3 rounded-xl bg-secondary/50 border border-border/50 hover:bg-secondary hover:border-border transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </motion.button>
                <motion.button
                  onClick={next}
                  className="p-3 rounded-xl bg-secondary/50 border border-border/50 hover:bg-secondary hover:border-border transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
