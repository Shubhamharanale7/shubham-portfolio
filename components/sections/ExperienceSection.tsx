'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const EXPERIENCES = [
  {
    role: 'Full-Stack & DevOps Engineer',
    company: 'Upwork · Fiverr · Independent',
    type: 'Freelance',
    period: '2022 — Present',
    duration: '2.5+ Years',
    color: '#2F6BFF',
    icon: '🌍',
    desc: 'Delivered 25+ production-grade projects for global clients across healthcare, fintech, edtech, and SaaS. Built AI-powered platforms, microservices architectures, Kubernetes deployments, and end-to-end MLOps pipelines. Maintained 5-star ratings on both platforms.',
    achievements: [
      '25+ projects shipped to production',
      '100% on-time delivery record',
      '15+ clients across USA, UK, UAE, Germany',
      'Top Rated status on Upwork',
    ],
    tags: ['React', 'Next.js', 'Node.js', 'AWS', 'Docker', 'Kubernetes', 'Python', 'LLM APIs', 'Terraform', 'CI/CD'],
  },
  {
    role: 'Full-Stack & DevOps Engineer',
    company: 'Alaska App Studios',
    type: 'Internship',
    period: '2023',
    duration: '6 Months',
    color: '#22c55e',
    icon: '🏢',
    desc: 'Contributed to production-grade web and mobile applications as a full-stack engineer with a strong DevOps focus. Managed CI/CD pipelines, containerized deployments, and cloud infrastructure on AWS. Collaborated with cross-functional teams on scalable backend architecture and cloud automation.',
    achievements: [
      'Reduced deployment time by 60% via CI/CD',
      'Containerized 3 legacy applications',
      'Mentored junior developers on DevOps',
      'Set up AWS infrastructure from scratch',
    ],
    tags: ['React', 'Express.js', 'AWS EC2', 'Jenkins', 'GitHub Actions', 'PostgreSQL', 'MongoDB', 'Docker'],
  },
]

export default function ExperienceSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="experience" ref={ref}
      className="relative py-28 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #080d1a 0%, #0d1526 100%)' }}>
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#2F6BFF40] to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="text-xs font-bold tracking-widest uppercase text-[#2F6BFF] mb-4">Career</div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', letterSpacing: '-2px' }}
            className="text-4xl md:text-5xl xl:text-6xl font-black text-white">
            Work Experience
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-8 bottom-8 w-px hidden lg:block"
            style={{ background: 'linear-gradient(to bottom, #2F6BFF, rgba(47,107,255,0.1))' }} />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15 }}
                className="relative lg:pl-24"
              >
                {/* Timeline dot */}
                <div className="absolute left-5 top-8 w-6 h-6 rounded-full hidden lg:flex items-center justify-center"
                  style={{ background: exp.color, boxShadow: `0 0 20px ${exp.color}60`, zIndex: 1 }}>
                  <div className="w-2 h-2 rounded-full bg-white" />
                </div>

                <motion.div
                  whileHover={{ y: -4 }}
                  className="rounded-3xl p-8 relative overflow-hidden group"
                  style={{
                    background: 'rgba(15,30,58,0.6)',
                    border: `1px solid ${exp.color}20`,
                    backdropFilter: 'blur(20px)',
                  }}
                >
                  {/* Gradient accent */}
                  <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
                    style={{ background: `linear-gradient(to right, ${exp.color}, transparent)` }} />
                  <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: `radial-gradient(ellipse at top left, ${exp.color}08, transparent 60%)` }} />

                  <div className="relative grid lg:grid-cols-[1fr,auto] gap-6">
                    <div>
                      {/* Header */}
                      <div className="flex flex-wrap items-start gap-3 mb-4">
                        <span className="text-3xl">{exp.icon}</span>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <h3 style={{ fontFamily: 'Syne, sans-serif' }}
                              className="text-xl font-bold text-white">{exp.role}</h3>
                            <span className="px-2 py-0.5 rounded-md text-xs font-bold"
                              style={{ background: `${exp.color}20`, color: exp.color, border: `1px solid ${exp.color}30` }}>
                              {exp.type}
                            </span>
                          </div>
                          <div className="text-base font-semibold" style={{ color: exp.color }}>{exp.company}</div>
                        </div>
                      </div>

                      <p className="text-[#9CA3AF] text-sm leading-relaxed mb-5">{exp.desc}</p>

                      {/* Achievements */}
                      <div className="grid sm:grid-cols-2 gap-2 mb-5">
                        {exp.achievements.map((a, j) => (
                          <div key={j} className="flex items-start gap-2 text-xs text-[#9CA3AF]">
                            <span className="mt-0.5" style={{ color: exp.color }}>▸</span>
                            {a}
                          </div>
                        ))}
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2">
                        {exp.tags.map(tag => (
                          <span key={tag}
                            className="px-3 py-1 rounded-lg text-xs font-medium"
                            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#9CA3AF' }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Period */}
                    <div className="text-right lg:text-right">
                      <div className="font-mono text-xs text-[#6B7280] mb-1">{exp.period}</div>
                      <div className="text-2xl font-black" style={{ fontFamily: 'Syne, sans-serif', color: exp.color }}>
                        {exp.duration}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
