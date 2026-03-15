'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const STEPS = [
  {
    num: '01',
    icon: '💡',
    title: 'Discovery',
    sub: 'Understand & Plan',
    desc: 'Deep dive into your requirements, business goals, and technical constraints. Define architecture patterns and technology stack.',
    bullets: ['Requirements gathering', 'Architecture design', 'Tech stack selection', 'Timeline & scope'],
    color: '#FF6B35',
    lightColor: '#FF6B3530',
  },
  {
    num: '02',
    icon: '🎨',
    title: 'Design',
    sub: 'Blueprint & Schema',
    desc: 'System design, database schemas, API contracts, and infrastructure diagrams. Full blueprint before a single line of code.',
    bullets: ['UI/UX mockups', 'DB schema design', 'API contract spec', 'Infra diagrams'],
    color: '#8B5CF6',
    lightColor: '#8B5CF630',
  },
  {
    num: '03',
    icon: '⚡',
    title: 'Build',
    sub: 'Code & Containerize',
    desc: 'Full-stack development with clean code, containerized microservices, and rigorous code reviews at every PR.',
    bullets: ['Feature development', 'Docker containers', 'API integration', 'Code reviews'],
    color: '#2F6BFF',
    lightColor: '#2F6BFF30',
  },
  {
    num: '04',
    icon: '🧪',
    title: 'Test',
    sub: 'QA & Load Testing',
    desc: 'Comprehensive testing: unit, integration, E2E, and load testing to ensure production-readiness before deployment.',
    bullets: ['Unit & integration', 'E2E automation', 'Load testing (k6)', 'Security scanning'],
    color: '#22c55e',
    lightColor: '#22c55e30',
  },
  {
    num: '05',
    icon: '🚀',
    title: 'Deploy',
    sub: 'CI/CD & Kubernetes',
    desc: 'Automated CI/CD pipelines with GitOps, deploying to EKS/GKE with zero-downtime rolling updates.',
    bullets: ['GitHub Actions CI/CD', 'K8s deployment', 'ArgoCD GitOps', 'Zero-downtime rollout'],
    color: '#EC4899',
    lightColor: '#EC489930',
  },
  {
    num: '06',
    icon: '📊',
    title: 'Monitor',
    sub: 'Observe & Scale',
    desc: 'Prometheus + Grafana observability stack, alerting, auto-scaling, and continuous optimization post-launch.',
    bullets: ['Prometheus metrics', 'Grafana dashboards', 'Alert routing', 'Auto-scaling'],
    color: '#F59E0B',
    lightColor: '#F59E0B30',
  },
]

export default function ProcessSection() {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.2 })

  useEffect(() => {
    if (!auto) return
    const t = setInterval(() => setActive(a => (a + 1) % STEPS.length), 2800)
    return () => clearInterval(t)
  }, [auto])

  const step = STEPS[active]

  return (
    <section ref={ref}
      className="relative py-28 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #060c18 0%, #0a0f1e 100%)' }}
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#2F6BFF40] to-transparent" />

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ background: `radial-gradient(ellipse 600px 400px at 60% 50%, ${step.color}08 0%, transparent 70%)` }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="text-xs font-bold tracking-widest uppercase text-[#2F6BFF] mb-4">How I Work</div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', letterSpacing: '-2px' }}
            className="text-4xl md:text-5xl xl:text-6xl font-black text-white mb-4">
            From Idea to Live Product
          </h2>
          <p className="text-[#9CA3AF] text-base max-w-xl mx-auto">
            A battle-tested engineering process that turns your vision into production-ready reality.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Step cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {STEPS.map((s, i) => (
              <motion.button
                key={i}
                onClick={() => { setActive(i); setAuto(false) }}
                whileHover={{ scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.97 }}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.07, duration: 0.5 }}
                className={`relative p-4 rounded-2xl text-left transition-all duration-300 ${`process-${i + 1}`}`}
                style={{
                  background: i === active ? s.lightColor : 'rgba(27,47,82,0.25)',
                  border: `1px solid ${i === active ? s.color : 'rgba(255,255,255,0.06)'}`,
                  boxShadow: i === active ? `0 0 30px ${s.color}25, 0 8px 20px rgba(0,0,0,0.3)` : 'none',
                }}
              >
                {i === active && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl"
                    style={{ background: `radial-gradient(circle at top left, ${s.color}15, transparent 70%)` }}
                    layoutId="activeGlow"
                  />
                )}
                <div className="relative">
                  <div className="text-2xl mb-2">{s.icon}</div>
                  <div className="font-mono text-[10px] mb-1"
                    style={{ color: i === active ? s.color : '#6B7280' }}>{s.num}</div>
                  <div style={{ fontFamily: 'Syne, sans-serif', color: i === active ? '#fff' : '#9CA3AF' }}
                    className="text-sm font-bold">{s.title}</div>
                  <div className="text-[10px] mt-0.5"
                    style={{ color: i === active ? s.color : '#6B7280' }}>{s.sub}</div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Detail panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4, ease: [0.23, 0.86, 0.39, 0.96] }}
              className="p-8 rounded-3xl"
              style={{
                background: 'rgba(15,30,58,0.7)',
                border: `1px solid ${step.color}25`,
                backdropFilter: 'blur(20px)',
                boxShadow: `0 20px 60px rgba(0,0,0,0.4), 0 0 40px ${step.color}10`,
              }}
            >
              {/* Top accent */}
              <div className="h-1 rounded-full mb-6"
                style={{ background: `linear-gradient(to right, ${step.color}, transparent)` }} />

              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                  style={{ background: step.lightColor, border: `1px solid ${step.color}40` }}>
                  {step.icon}
                </div>
                <div>
                  <div className="font-mono text-xs mb-1" style={{ color: step.color }}>PHASE {step.num}</div>
                  <h3 style={{ fontFamily: 'Syne, sans-serif' }} className="text-2xl font-black text-white">{step.title}</h3>
                  <div className="text-sm" style={{ color: step.color }}>{step.sub}</div>
                </div>
              </div>

              <p className="text-[#9CA3AF] text-sm leading-relaxed mb-6">{step.desc}</p>

              <div className="grid grid-cols-2 gap-3">
                {step.bullets.map((b, i) => (
                  <motion.div
                    key={b}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="flex items-center gap-2 text-sm"
                  >
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: step.color }} />
                    <span className="text-[#9CA3AF] text-xs">{b}</span>
                  </motion.div>
                ))}
              </div>

              {/* Progress bar */}
              <div className="mt-6 pt-6 border-t border-[rgba(255,255,255,0.06)]">
                <div className="flex justify-between text-xs text-[#6B7280] mb-2">
                  <span>Progress</span>
                  <span style={{ color: step.color }}>{Math.round(((active + 1) / STEPS.length) * 100)}%</span>
                </div>
                <div className="h-1.5 bg-[rgba(255,255,255,0.06)] rounded-full overflow-hidden">
                  <motion.div
                    animate={{ width: `${((active + 1) / STEPS.length) * 100}%` }}
                    transition={{ duration: 0.6 }}
                    className="h-full rounded-full"
                    style={{ background: step.color }}
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
