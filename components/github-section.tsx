"use client"

import { motion } from "framer-motion"
import { Star, GitFork, Users, Code2, GitCommit, Calendar } from "lucide-react"

const stats = [
  { icon: Star, value: "2.5K+", label: "GitHub Stars", color: "from-amber-500/20 to-yellow-500/20" },
  { icon: GitFork, value: "450+", label: "Forks", color: "from-cyan-500/20 to-blue-500/20" },
  { icon: Users, value: "180+", label: "Followers", color: "from-violet-500/20 to-purple-500/20" },
  { icon: Code2, value: "85+", label: "Repositories", color: "from-emerald-500/20 to-teal-500/20" },
  { icon: GitCommit, value: "4.2K+", label: "Contributions", color: "from-rose-500/20 to-pink-500/20" },
  { icon: Calendar, value: "8+", label: "Years Active", color: "from-orange-500/20 to-red-500/20" },
]

const contributionData = [
  [0, 1, 2, 3, 2, 1, 0, 1, 3, 4, 3, 2, 1, 2, 3, 4, 3, 2, 1, 0, 1, 2, 3, 2, 1, 0, 1, 2, 3, 4, 3, 2, 1, 0, 1, 2, 3, 2, 1, 0, 1, 2, 3, 4, 3, 2, 1, 0, 1, 2, 3, 2],
  [1, 2, 3, 4, 3, 2, 1, 2, 4, 3, 2, 3, 2, 3, 4, 3, 2, 1, 2, 1, 2, 3, 4, 3, 2, 1, 2, 3, 4, 3, 2, 1, 2, 1, 2, 3, 4, 3, 2, 1, 2, 3, 4, 3, 2, 1, 2, 1, 2, 3, 4, 3],
  [2, 3, 4, 3, 2, 3, 2, 3, 3, 4, 3, 4, 3, 4, 3, 2, 3, 2, 3, 2, 3, 4, 3, 2, 3, 2, 3, 4, 3, 2, 3, 2, 3, 2, 3, 4, 3, 2, 3, 2, 3, 4, 3, 2, 3, 2, 3, 2, 3, 4, 3, 2],
  [1, 2, 3, 2, 1, 2, 3, 4, 2, 3, 4, 3, 4, 3, 2, 1, 4, 3, 2, 3, 4, 3, 2, 1, 2, 3, 4, 3, 2, 1, 2, 3, 4, 3, 4, 3, 2, 1, 2, 3, 4, 3, 2, 1, 4, 3, 4, 3, 4, 3, 2, 1],
  [0, 1, 2, 1, 0, 1, 2, 3, 1, 2, 3, 2, 3, 2, 1, 0, 3, 2, 1, 2, 3, 2, 1, 0, 1, 2, 3, 2, 1, 0, 1, 2, 3, 2, 3, 2, 1, 0, 1, 2, 3, 2, 1, 0, 3, 2, 3, 2, 3, 2, 1, 0],
  [1, 0, 1, 0, 1, 0, 1, 2, 0, 1, 2, 1, 2, 1, 0, 1, 2, 1, 0, 1, 2, 1, 0, 1, 0, 1, 2, 1, 0, 1, 0, 1, 2, 1, 2, 1, 0, 1, 0, 1, 2, 1, 0, 1, 2, 1, 2, 1, 2, 1, 0, 1],
  [0, 1, 0, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
]

const getContributionColor = (level: number) => {
  switch (level) {
    case 0: return "bg-secondary/50"
    case 1: return "bg-accent/25"
    case 2: return "bg-accent/50"
    case 3: return "bg-accent/75"
    case 4: return "bg-accent glow"
    default: return "bg-secondary/50"
  }
}

export function GithubSection() {
  return (
    <section id="github" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 section-veil-accent" />
      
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
            <span className="text-accent font-mono text-sm">05</span>
            <h2 className="text-3xl md:text-4xl font-bold">GitHub Activity</h2>
          </div>
          <p className="text-muted-foreground mb-12 max-w-xl">
            My open source contributions and activity overview.
          </p>

          {/* Stats grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-xl hover-card"
              >
                {/* Border */}
                <div className="absolute inset-0 rounded-xl p-px bg-gradient-to-br from-border/50 via-transparent to-border/50 group-hover:from-accent/40 group-hover:to-chart-2/40 transition-all duration-500" />
                
                <div className="relative bg-card rounded-xl p-4 text-center overflow-hidden">
                  {/* Hover gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  <div className="relative z-10">
                    <div className="w-10 h-10 rounded-lg bg-secondary/70 border border-border/50 flex items-center justify-center mx-auto mb-3 group-hover:bg-accent/20 group-hover:border-accent/30 transition-all">
                      <stat.icon className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
                    </div>
                    <motion.p
                      className="text-2xl font-bold text-foreground"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    >
                      {stat.value}
                    </motion.p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Contribution graph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative overflow-hidden rounded-2xl"
          >
            {/* Border */}
            <div className="absolute inset-0 rounded-2xl p-px bg-gradient-to-br from-accent/20 via-border/50 to-chart-2/20" />
            
            <div className="relative bg-card rounded-2xl p-6 overflow-x-auto">
              <h3 className="text-lg font-semibold text-foreground mb-4">Contribution Graph</h3>
              <div className="flex gap-[3px] min-w-fit">
                {contributionData[0].map((_, weekIndex) => (
                  <div key={weekIndex} className="flex flex-col gap-[3px]">
                    {contributionData.map((row, dayIndex) => (
                      <motion.div
                        key={`${weekIndex}-${dayIndex}`}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.2,
                          delay: (weekIndex * 7 + dayIndex) * 0.002,
                        }}
                        className={`w-3 h-3 rounded-[3px] ${getContributionColor(row[weekIndex])} hover:ring-2 hover:ring-accent/50 transition-all cursor-pointer`}
                        title={`${row[weekIndex]} contributions`}
                      />
                    ))}
                  </div>
                ))}
              </div>
              
              {/* Legend */}
              <div className="flex items-center gap-2 mt-4 text-xs text-muted-foreground">
                <span>Less</span>
                {[0, 1, 2, 3, 4].map((level) => (
                  <div
                    key={level}
                    className={`w-3 h-3 rounded-[3px] ${getContributionColor(level)}`}
                  />
                ))}
                <span>More</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
