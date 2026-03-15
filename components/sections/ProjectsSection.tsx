'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'

const PROJECTS = [
  {
    title: 'ProjectFlow',
    desc: 'End-to-end project management SaaS with AI task suggestions, smart timelines, and team collaboration features.',
    type: 'ai',
    typeLabel: 'AI + Full-Stack',
    color: '#8B5CF6',
    tags: ['Next.js', 'AI', 'PostgreSQL', 'Prisma'],
    link: 'https://projectflow-eosin.vercel.app/',
    github: null,
    featured: true,
    emoji: '🗂️',
  },
  {
    title: 'Templatz',
    desc: 'AI-powered professional letter and document generator with 50+ templates, real-time editing, and PDF export.',
    type: 'ai',
    typeLabel: 'AI + Full-Stack',
    color: '#EC4899',
    tags: ['React', 'GPT-4', 'Node.js', 'PDF'],
    link: 'https://templatz.vercel.app/',
    github: null,
    featured: true,
    emoji: '📄',
  },
  {
    title: 'Tiffinz',
    desc: 'AI-powered tiffin service management platform with route optimization, menu planning, and customer portal.',
    type: 'ai',
    typeLabel: 'AI + Full-Stack',
    color: '#22c55e',
    tags: ['Next.js', 'AI', 'MongoDB', 'Maps API'],
    link: 'https://tiffinz-dev.vercel.app/',
    github: null,
    featured: false,
    emoji: '🍱',
  },
  {
    title: 'DoclessAI',
    desc: 'Intelligent document processing and conversational Q&A platform powered by advanced LLMs and vector search.',
    type: 'ai',
    typeLabel: 'AI + LLM',
    color: '#2F6BFF',
    tags: ['Python', 'LangChain', 'FastAPI', 'Pinecone'],
    link: 'https://doclessai.vercel.app/',
    github: null,
    featured: true,
    emoji: '🤖',
  },
  {
    title: 'QuerySphere',
    desc: 'Natural language to SQL interface — ask questions in plain English and get instant database query results.',
    type: 'ai',
    typeLabel: 'AI + Database',
    color: '#F59E0B',
    tags: ['React', 'OpenAI', 'PostgreSQL', 'Node.js'],
    link: 'https://query-sphere.onrender.com/',
    github: null,
    featured: false,
    emoji: '🔍',
  },
  {
    title: 'Patient Dashboard',
    desc: 'HIPAA-compliant healthcare management portal with real-time patient monitoring, appointments, and analytics.',
    type: 'fullstack',
    typeLabel: 'Full-Stack',
    color: '#06B6D4',
    tags: ['React', 'Node.js', 'AWS', 'MongoDB'],
    link: 'https://patient-dashboard-smoky.vercel.app/login',
    github: null,
    featured: false,
    emoji: '🏥',
  },
  {
    title: 'HiReady',
    desc: 'AI-powered interview preparation platform with mock interviews, scoring, real-time feedback and improvement tips.',
    type: 'ai',
    typeLabel: 'AI + Full-Stack',
    color: '#FF6B35',
    tags: ['Next.js', 'AI', 'Redis', 'Stripe'],
    link: 'https://hiready-liard.vercel.app/',
    github: null,
    featured: false,
    emoji: '🎯',
  },
  {
    title: 'Portfolio Agency',
    desc: 'High-performance creative agency portfolio with scroll-driven animations, CMS integration, and 100 Lighthouse score.',
    type: 'fullstack',
    typeLabel: 'Full-Stack',
    color: '#A9D6FF',
    tags: ['Next.js', 'Framer Motion', 'Vercel', 'GSAP'],
    link: 'https://portfolio-agency-eight.vercel.app/',
    github: null,
    featured: false,
    emoji: '✨',
  },
  {
    title: 'MERN DevSecOps EKS',
    desc: 'Full MERN stack on AWS EKS with GitOps, ArgoCD, Trivy security scanning, and automated blue-green deployments.',
    type: 'devops',
    typeLabel: 'DevOps · Cloud',
    color: '#326CE5',
    tags: ['EKS', 'ArgoCD', 'GitOps', 'Trivy', 'Terraform'],
    link: null,
    github: 'https://github.com/Shubhamharanale7/MERN-DevSecOps-GitOps-EKS',
    featured: true,
    emoji: '⎈',
  },
  {
    title: 'MLOps Pipeline',
    desc: 'End-to-end production MLOps pipeline with automated training, model versioning, A/B testing, and deployment.',
    type: 'devops',
    typeLabel: 'MLOps · DevOps',
    color: '#8B5CF6',
    tags: ['MLflow', 'Docker', 'AWS', 'DVC', 'FastAPI'],
    link: null,
    github: 'https://github.com/Shubhamharanale7/End---to-End-Mlops-Pipeline-Production',
    featured: true,
    emoji: '🧠',
  },
  {
    title: 'Django SaaS DevOps',
    desc: 'Scalable Django e-commerce SaaS with full DevOps deployment: Docker, Nginx reverse proxy, AWS EC2, CI/CD.',
    type: 'devops',
    typeLabel: 'DevOps · Cloud',
    color: '#22c55e',
    tags: ['Django', 'Docker', 'Nginx', 'AWS', 'PostgreSQL'],
    link: null,
    github: 'https://github.com/Shubhamharanale7/Django-Saas-E-Commerce-Devops-Deployment',
    featured: false,
    emoji: '🛒',
  },
  {
    title: 'Multi-Agent Financial Analyst',
    desc: 'Multi-agent AI system for personal finance analysis using LLM orchestration, tool use, and automated reporting.',
    type: 'ai',
    typeLabel: 'AI · Multi-Agent',
    color: '#F59E0B',
    tags: ['Python', 'LangGraph', 'OpenAI', 'FastAPI'],
    link: '#',
    github: null,
    featured: false,
    emoji: '💰',
  },
]

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai', label: 'AI + Full-Stack' },
  { id: 'devops', label: 'DevOps · Cloud' },
  { id: 'fullstack', label: 'Full-Stack' },
]

export default function ProjectsSection() {
  const [filter, setFilter] = useState('all')
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  const filtered = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.type === filter)

  return (
    <section id="projects" ref={ref}
      className="relative py-28 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #0a0f1e 0%, #080d1a 100%)' }}>
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#2F6BFF40] to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12"
        >
          <div>
            <div className="text-xs font-bold tracking-widest uppercase text-[#2F6BFF] mb-4">Portfolio</div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', letterSpacing: '-2px' }}
              className="text-4xl md:text-5xl xl:text-6xl font-black text-white">
              Featured Projects
            </h2>
          </div>

          {/* Filter */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map(f => (
              <button key={f.id} onClick={() => setFilter(f.id)}
                className="px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200"
                style={{
                  background: filter === f.id ? '#2F6BFF' : 'rgba(255,255,255,0.04)',
                  color: filter === f.id ? '#fff' : '#9CA3AF',
                  border: `1px solid ${filter === f.id ? '#2F6BFF' : 'rgba(255,255,255,0.08)'}`,
                }}>
                {f.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          <AnimatePresence>
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                whileHover={{ y: -6 }}
                className={`group relative rounded-3xl overflow-hidden ${project.featured ? 'ring-1' : ''}`}
                style={{
                  background: 'rgba(15,30,58,0.6)',
                  border: `1px solid ${project.color}15`,
                  ...(project.featured && { ringColor: `${project.color}30` }),
                  backdropFilter: 'blur(20px)',
                }}
              >
                {/* Top gradient bar */}
                <div className="h-1 w-full"
                  style={{ background: `linear-gradient(to right, ${project.color}, transparent)` }} />

                {project.featured && (
                  <div className="absolute top-4 right-4 px-2 py-0.5 rounded-full text-[10px] font-bold"
                    style={{ background: `${project.color}20`, color: project.color, border: `1px solid ${project.color}30` }}>
                    ★ Featured
                  </div>
                )}

                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(ellipse at top, ${project.color}08 0%, transparent 60%)` }} />

                <div className="relative p-6">
                  {/* Icon + Type */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
                      style={{ background: `${project.color}15`, border: `1px solid ${project.color}25` }}>
                      {project.emoji}
                    </div>
                    <span className="text-[10px] font-bold tracking-wide"
                      style={{ color: project.color }}>{project.typeLabel}</span>
                  </div>

                  <h3 style={{ fontFamily: 'Syne, sans-serif' }}
                    className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-[#9CA3AF] text-sm leading-relaxed mb-5 line-clamp-3">{project.desc}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map(tag => (
                      <span key={tag}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-medium"
                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#9CA3AF' }}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-3 pt-4 border-t border-[rgba(255,255,255,0.06)]">
                    {project.link && project.link !== '#' && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm font-semibold transition-colors hover:text-white group/link"
                        style={{ color: project.color }}>
                        <ExternalLink size={14} />
                        Live Demo
                        <ArrowUpRight size={12} className="opacity-0 group-hover/link:opacity-100 transition-opacity" />
                      </a>
                    )}
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm font-semibold text-[#9CA3AF] transition-colors hover:text-white">
                        <Github size={14} />
                        GitHub
                      </a>
                    )}
                    {project.link === '#' && (
                      <span className="text-xs text-[#6B7280]">Coming soon</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
