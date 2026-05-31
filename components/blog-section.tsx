"use client"

import { motion } from "framer-motion"
import { Calendar, Clock, ArrowUpRight } from "lucide-react"

const posts = [
  {
    id: 1,
    title: "Building Scalable RAG Systems with Vector Databases",
    excerpt: "A deep dive into architecting production-ready Retrieval-Augmented Generation systems that handle millions of documents efficiently.",
    date: "Mar 15, 2024",
    readTime: "12 min read",
    tags: ["AI Engineering", "Vector DB", "Architecture"],
    featured: true,
    gradient: "from-cyan-500/20 via-blue-500/20 to-indigo-500/20",
  },
  {
    id: 2,
    title: "Advanced TypeScript Patterns for Large Codebases",
    excerpt: "Type-level programming techniques, branded types, and architectural patterns that scale with your team.",
    date: "Feb 28, 2024",
    readTime: "8 min read",
    tags: ["TypeScript", "Architecture", "Best Practices"],
    featured: false,
    gradient: "from-violet-500/20 to-purple-500/20",
  },
  {
    id: 3,
    title: "Kubernetes Cost Optimization: Real-World Strategies",
    excerpt: "Practical techniques that helped us reduce our cloud spend by 40% without sacrificing performance or reliability.",
    date: "Feb 10, 2024",
    readTime: "10 min read",
    tags: ["DevOps", "Kubernetes", "Cloud"],
    featured: false,
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
  {
    id: 4,
    title: "The Modern Full-Stack: 2024 Technology Decisions",
    excerpt: "An opinionated guide to choosing the right tools for your next project based on real production experience.",
    date: "Jan 25, 2024",
    readTime: "15 min read",
    tags: ["Full Stack", "Architecture", "Next.js"],
    featured: false,
    gradient: "from-amber-500/20 to-orange-500/20",
  },
]

export function BlogSection() {
  return (
    <section id="blog" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 section-veil" />
      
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
            <span className="text-accent font-mono text-sm">07</span>
            <h2 className="text-3xl md:text-4xl font-bold">Latest Writing</h2>
          </div>
          <p className="text-muted-foreground mb-12 max-w-xl">
            Thoughts on engineering, architecture, and building great products.
          </p>

          {/* Blog grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {posts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group cursor-pointer ${post.featured ? "md:col-span-2" : ""}`}
              >
                <a href="#" className="block h-full">
                  <div className="relative h-full overflow-hidden rounded-2xl hover-card">
                    {/* Border gradient */}
                    <div className="absolute inset-0 rounded-2xl p-px bg-gradient-to-br from-border/50 via-transparent to-border/50 group-hover:from-accent/40 group-hover:to-chart-2/40 transition-all duration-500" />
                    
                    <div className={`relative h-full bg-card rounded-2xl p-6 overflow-hidden ${post.featured ? "md:p-8" : ""}`}>
                      {/* Hover gradient */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${post.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                      
                      <div className="relative z-10">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1.5">
                              <Calendar className="w-4 h-4" />
                              {post.date}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Clock className="w-4 h-4" />
                              {post.readTime}
                            </span>
                          </div>
                          <div className="p-2 rounded-lg bg-secondary/50 opacity-0 group-hover:opacity-100 transition-opacity">
                            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </div>
                        </div>

                        <h3 className={`font-bold text-foreground mb-3 group-hover:text-accent transition-colors ${
                          post.featured ? "text-2xl md:text-3xl" : "text-xl"
                        }`}>
                          {post.title}
                        </h3>

                        <p className={`text-muted-foreground mb-4 leading-relaxed ${
                          post.featured ? "text-lg" : ""
                        }`}>
                          {post.excerpt}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2">
                          {post.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 text-xs font-mono bg-secondary/70 border border-border/50 text-muted-foreground rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              </motion.article>
            ))}
          </div>

          {/* View all link */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-center mt-12"
          >
            <a
              href="#"
              className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors font-medium group"
            >
              View all articles
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
