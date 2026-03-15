'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, Quote } from 'lucide-react'

const TESTIMONIALS = [
  {
    name: 'Alex M.',
    role: 'CTO, FinTech Startup',
    country: '🇺🇸 USA',
    text: 'Shubham set up our entire AWS infrastructure with EKS, Terraform, and a full CI/CD pipeline. Delivered in 3 weeks, rock-solid and scalable. Exactly what we needed for Series A.',
    rating: 5,
    color: '#2F6BFF',
    results: ['EKS + Terraform', '99.9% uptime', '3-week delivery'],
    avatar: 'AM',
  },
  {
    name: 'Sarah J.',
    role: 'Founder, EdTech SaaS',
    country: '🇬🇧 UK',
    text: 'He built our AI-powered platform from scratch in 3 weeks. Clean code, outstanding communication, delivered on time. The MLOps pipeline he set up has been running flawlessly for 6 months.',
    rating: 5,
    color: '#22c55e',
    results: ['3-week delivery', 'AI integration', 'Scalable backend'],
    avatar: 'SJ',
  },
  {
    name: 'Ravi P.',
    role: 'VP Engineering, Healthtech',
    country: '🇮🇳 India',
    text: 'Exceptional DevOps work. Migrated our legacy monolith to microservices on Kubernetes with zero downtime. Team was blown away by the automation and observability setup.',
    rating: 5,
    color: '#8B5CF6',
    results: ['Zero downtime', 'K8s migration', 'Full automation'],
    avatar: 'RP',
  },
  {
    name: 'Mohammed A.',
    role: 'CEO, E-commerce Startup',
    country: '🇦🇪 UAE',
    text: 'Best engineer I\'ve hired on Fiverr — period. Built a full-stack AI product with stunning UI, solid REST APIs, and deployed it all on AWS. Will hire again for every project.',
    rating: 5,
    color: '#F59E0B',
    results: ['Full-stack build', 'AWS deployment', 'Top-rated work'],
    avatar: 'MA',
  },
  {
    name: 'Lisa K.',
    role: 'Product Manager, AI Startup',
    country: '🇩🇪 Germany',
    text: 'Shubham built and deployed our ML model pipeline in record time. The MLflow integration, Docker packaging, and FastAPI endpoints were all production-ready from day one.',
    rating: 5,
    color: '#EC4899',
    results: ['MLOps pipeline', 'Docker ready', 'API deployed'],
    avatar: 'LK',
  },
  {
    name: 'James T.',
    role: 'CTO, Digital Agency',
    country: '🇺🇸 USA',
    text: 'Delivered a complete MERN stack app with full DevSecOps practices — SAST scanning with Trivy, GitOps with ArgoCD, everything automated. Didn\'t miss a single requirement.',
    rating: 5,
    color: '#06B6D4',
    results: ['DevSecOps', 'ArgoCD GitOps', 'Full automation'],
    avatar: 'JT',
  },
  {
    name: 'Priya N.',
    role: 'Startup Founder',
    country: '🇸🇬 Singapore',
    text: 'Hired Shubham to rescue a failing project. He took over a messy codebase, refactored everything, containerized it, set up proper CI/CD, and shipped in 2 weeks. Incredible.',
    rating: 5,
    color: '#FF6B35',
    results: ['Project rescue', '2-week turnaround', 'CI/CD setup'],
    avatar: 'PN',
  },
  {
    name: 'Carlos M.',
    role: 'Lead Developer, Agency',
    country: '🇪🇸 Spain',
    text: 'Top-tier full-stack + DevOps skills. Shubham built a Node.js microservices backend, containerized everything with Docker Compose, and set up monitoring with Prometheus + Grafana.',
    rating: 5,
    color: '#A9D6FF',
    results: ['Microservices', 'Full observability', 'Clean code'],
    avatar: 'CM',
  },
]

function TestimonialCard({ t }: { t: typeof TESTIMONIALS[0] }) {
  return (
    <div
      className="flex-shrink-0 w-[340px] p-6 rounded-2xl group hover:-translate-y-1 transition-all duration-300"
      style={{
        background: 'rgba(15,30,58,0.8)',
        border: `1px solid ${t.color}15`,
        backdropFilter: 'blur(20px)',
      }}
    >
      <div className="flex items-center gap-1 mb-3">
        {[...Array(t.rating)].map((_, i) => (
          <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />
        ))}
        <span className="ml-1 text-[10px] text-[#6B7280] font-mono">{t.country}</span>
      </div>

      <Quote size={16} style={{ color: t.color }} className="mb-3 opacity-60" />

      <p className="text-[#CBD5E1] text-sm leading-relaxed mb-5">
        &ldquo;{t.text}&rdquo;
      </p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {t.results.map(r => (
          <span key={r}
            className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
            style={{ background: `${t.color}15`, color: t.color, border: `1px solid ${t.color}25` }}>
            {r}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-3 pt-4 border-t border-[rgba(255,255,255,0.06)]">
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold"
          style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}80)`, color: '#fff' }}>
          {t.avatar}
        </div>
        <div>
          <div className="text-sm font-bold text-white">{t.name}</div>
          <div className="text-xs text-[#6B7280]">{t.role}</div>
        </div>
      </div>
    </div>
  )
}

export default function TestimonialsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const doubled = [...TESTIMONIALS, ...TESTIMONIALS]

  return (
    <section id="testimonials" ref={ref}
      className="relative py-28 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #0d1526 0%, #0a0f1e 100%)' }}>
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#2F6BFF40] to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#2F6BFF40] to-transparent" />

      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 mb-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <div className="text-xs font-bold tracking-widest uppercase text-[#2F6BFF] mb-4">Client Reviews</div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', letterSpacing: '-2px' }}
              className="text-4xl md:text-5xl xl:text-6xl font-black text-white">
              What Clients Say
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              {TESTIMONIALS.slice(0, 5).map((t, i) => (
                <div key={i}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold border-2 border-[#0a0f1e]"
                  style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}80)`, color: '#fff' }}>
                  {t.avatar}
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />)}
                <span className="text-white font-bold text-sm ml-1">5.0</span>
              </div>
              <p className="text-xs text-[#6B7280]">from 15+ verified clients</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Row 1 — normal direction */}
      <div className="relative overflow-hidden mb-4">
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #0a0f1e, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #0a0f1e, transparent)' }} />
        <div className="flex gap-4 w-max"
          style={{ animation: 'marquee 45s linear infinite' }}>
          {doubled.map((t, i) => <TestimonialCard key={i} t={t} />)}
        </div>
      </div>

      {/* Row 2 — reverse */}
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #0a0f1e, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #0a0f1e, transparent)' }} />
        <div className="flex gap-4 w-max"
          style={{ animation: 'marquee 45s linear infinite reverse' }}>
          {[...doubled].reverse().map((t, i) => <TestimonialCard key={i} t={t} />)}
        </div>
      </div>
    </section>
  )
}
