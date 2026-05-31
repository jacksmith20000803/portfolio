"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, Github, Linkedin, Twitter, Send, CheckCircle, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const socialLinks = [
  { icon: Github, label: "GitHub", href: "https://github.com", username: "@jacksmith20000803", gradient: "from-gray-500/20 to-gray-600/20" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com", username: "jacksmith", gradient: "from-blue-500/20 to-blue-600/20" },
  { icon: Twitter, label: "Twitter/X", href: "https://twitter.com", username: "@jacksmith20000803", gradient: "from-sky-500/20 to-sky-600/20" },
  { icon: Mail, label: "Email", href: "mailto:cartoonverseytvid@gmail.com", username: "cartoonverseytvid@gmail.com", gradient: "from-emerald-500/20 to-emerald-600/20" },
]

export function ContactSection() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormState({ name: "", email: "", message: "" })
    
    // Reset success state after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 section-veil-accent" />
      <div className="absolute inset-0 dot-pattern opacity-20" />
      
      <div className="relative container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          {/* Section header */}
          <div className="flex items-center gap-4 mb-4">
            <span className="text-accent font-mono text-sm">08</span>
            <h2 className="text-3xl md:text-4xl font-bold">Get In Touch</h2>
          </div>
          <p className="text-muted-foreground mb-16 max-w-xl">
            Have a project in mind or just want to chat? Feel free to reach out.
          </p>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left column - Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-2xl md:text-3xl font-light text-foreground mb-6">
                <span className="gradient-text-vibrant font-medium">Let&apos;s build</span> something amazing together.
              </h3>
              
              <p className="text-muted-foreground leading-relaxed mb-8">
                I&apos;m always interested in hearing about new projects, opportunities, 
                or just connecting with fellow developers. Whether you have a question 
                or just want to say hi, I&apos;ll do my best to get back to you!
              </p>

              {/* Social links */}
              <div className="space-y-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    className="group flex items-center gap-4 p-4 rounded-xl relative overflow-hidden hover-card"
                  >
                    {/* Border */}
                    <div className="absolute inset-0 rounded-xl p-px bg-gradient-to-br from-border/50 via-transparent to-border/50 group-hover:from-accent/40 group-hover:to-chart-2/40 transition-all duration-500" />
                    
                    {/* Background */}
                    <div className="absolute inset-0 bg-card rounded-xl" />
                    <div className={`absolute inset-0 bg-gradient-to-br ${social.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl`} />
                    
                    <div className="relative z-10 flex items-center gap-4 w-full">
                      <div className="w-10 h-10 rounded-lg bg-secondary/70 border border-border/50 flex items-center justify-center group-hover:bg-accent/20 group-hover:border-accent/30 transition-all">
                        <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{social.label}</p>
                        <p className="text-sm text-muted-foreground">{social.username}</p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Right column - Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="relative overflow-hidden rounded-2xl">
                {/* Border gradient */}
                <div className="absolute inset-0 rounded-2xl p-px bg-gradient-to-br from-accent/30 via-border/50 to-chart-2/30" />
                
                <div className="relative bg-card rounded-2xl p-8">
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4 glow-accent">
                        <CheckCircle className="w-8 h-8 text-accent" />
                      </div>
                      <h4 className="text-xl font-semibold text-foreground mb-2">Message Sent!</h4>
                      <p className="text-muted-foreground">Thanks for reaching out. I&apos;ll get back to you soon.</p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                          Name
                        </label>
                        <Input
                          id="name"
                          type="text"
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          required
                          className="bg-secondary/30 border-border/50 focus:border-accent focus:ring-accent/20"
                          placeholder="Jack Smith"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                          Email
                        </label>
                        <Input
                          id="email"
                          type="email"
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          required
                          className="bg-secondary/30 border-border/50 focus:border-accent focus:ring-accent/20"
                          placeholder="jack@example.com"
                        />
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                          Message
                        </label>
                        <textarea
                          id="message"
                          value={formState.message}
                          onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                          required
                          rows={5}
                          className="w-full px-4 py-3 rounded-lg bg-secondary/30 border border-border/50 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 resize-none text-foreground placeholder:text-muted-foreground transition-all"
                          placeholder="Your message..."
                        />
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        disabled={isSubmitting}
                        className="w-full bg-foreground text-background hover:bg-foreground/90 btn-glow"
                      >
                        {isSubmitting ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-5 h-5 border-2 border-background/30 border-t-background rounded-full"
                          />
                        ) : (
                          <>
                            <Send className="w-4 h-4 mr-2" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
