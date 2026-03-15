'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const PHASES = [
  {
    id: 'plan',
    label: '📋 Planning',
    color: '#FF6B35',
    bg: 'rgba(255,107,53,0.12)',
    border: 'rgba(255,107,53,0.4)',
    content: (
      <div className="p-4 h-full flex flex-col gap-2">
        <div className="text-[10px] font-mono text-[#FF6B35] mb-2 font-bold tracking-wider">● PHASE 1 — DISCOVERY</div>
        {[
          { label: 'Requirements Analysis', done: true },
          { label: 'Architecture Design', done: true },
          { label: 'Tech Stack Selection', done: true },
          { label: 'Timeline & Milestones', done: false },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-2 text-[9px]">
            <div className={`w-3.5 h-3.5 rounded-sm flex items-center justify-center flex-shrink-0 ${item.done ? 'bg-[#FF6B35]' : 'border border-[rgba(255,107,53,0.4)]'}`}>
              {item.done && <span className="text-white text-[7px]">✓</span>}
            </div>
            <span className={item.done ? 'text-white/80' : 'text-white/30'}>{item.label}</span>
          </div>
        ))}
        <div className="mt-auto pt-2 border-t border-[rgba(255,255,255,0.06)]">
          <div className="text-[8px] text-[#9CA3AF] mb-1">Progress</div>
          <div className="h-1.5 bg-[rgba(255,255,255,0.06)] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }} animate={{ width: '75%' }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              className="h-full rounded-full" style={{ background: '#FF6B35' }}
            />
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'design',
    label: '🎨 Design',
    color: '#8B5CF6',
    bg: 'rgba(139,92,246,0.12)',
    border: 'rgba(139,92,246,0.4)',
    content: (
      <div className="p-4 h-full flex flex-col gap-2">
        <div className="text-[10px] font-mono text-[#8B5CF6] mb-1 font-bold tracking-wider">● PHASE 2 — DESIGN</div>
        <div className="grid grid-cols-2 gap-2 flex-1">
          {[
            { label: 'UI Mockups', icon: '🖼️', status: 'done' },
            { label: 'DB Schema', icon: '🗄️', status: 'done' },
            { label: 'API Contract', icon: '📡', status: 'active' },
            { label: 'Infra Diagram', icon: '☁️', status: 'pending' },
          ].map((item, i) => (
            <div key={i}
              className="rounded-lg p-2 flex flex-col gap-1"
              style={{ background: item.status === 'done' ? 'rgba(139,92,246,0.2)' : item.status === 'active' ? 'rgba(139,92,246,0.1)' : 'rgba(255,255,255,0.03)', border: '1px solid', borderColor: item.status === 'done' ? 'rgba(139,92,246,0.5)' : 'rgba(255,255,255,0.06)' }}>
              <span className="text-base">{item.icon}</span>
              <span className="text-[8px] text-white/60">{item.label}</span>
              <span className="text-[7px] font-semibold" style={{ color: item.status === 'done' ? '#8B5CF6' : item.status === 'active' ? '#f59e0b' : '#6B7280' }}>
                {item.status === 'done' ? '● Complete' : item.status === 'active' ? '◑ In Progress' : '○ Pending'}
              </span>
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    id: 'build',
    label: '⚡ Building',
    color: '#2F6BFF',
    bg: 'rgba(47,107,255,0.12)',
    border: 'rgba(47,107,255,0.4)',
    content: (
      <div className="p-3 h-full flex flex-col gap-1.5 font-mono">
        <div className="text-[10px] text-[#2F6BFF] font-bold tracking-wider mb-1">● PHASE 3 — BUILD</div>
        {[
          { line: '$ git checkout -b feature/auth', color: '#A9D6FF' },
          { line: '→ Installing dependencies...', color: '#9CA3AF' },
          { line: '→ Building Docker image...', color: '#9CA3AF' },
          { line: '✓ Image built: app:v1.2.0', color: '#22c55e' },
          { line: '$ kubectl apply -f deploy/', color: '#A9D6FF' },
          { line: '→ Deploying to EKS cluster...', color: '#9CA3AF' },
          { line: '✓ 3/3 pods running (100%)', color: '#22c55e' },
          { line: '▋', color: '#2F6BFF' },
        ].map((item, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.2 }}
            className="text-[8.5px] leading-relaxed" style={{ color: item.color }}>
            {item.line}
          </motion.div>
        ))}
      </div>
    )
  },
  {
    id: 'test',
    label: '🧪 Testing',
    color: '#22c55e',
    bg: 'rgba(34,197,94,0.12)',
    border: 'rgba(34,197,94,0.4)',
    content: (
      <div className="p-3 h-full flex flex-col gap-2">
        <div className="text-[10px] font-mono text-[#22c55e] font-bold tracking-wider mb-1">● PHASE 4 — QA & TESTING</div>
        {[
          { name: 'Unit Tests', passed: 142, total: 142, pct: 100 },
          { name: 'Integration', passed: 38, total: 40, pct: 95 },
          { name: 'E2E Tests', passed: 24, total: 25, pct: 96 },
          { name: 'Load Test', passed: 1, total: 1, pct: 100, label: '10k RPM ✓' },
        ].map((test, i) => (
          <div key={i} className="flex flex-col gap-1">
            <div className="flex justify-between text-[8px]">
              <span className="text-white/70">{test.name}</span>
              <span style={{ color: test.pct === 100 ? '#22c55e' : '#f59e0b' }}>
                {test.label || `${test.passed}/${test.total}`}
              </span>
            </div>
            <div className="h-1 bg-[rgba(255,255,255,0.06)] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${test.pct}%` }}
                transition={{ duration: 1, delay: i * 0.2 }}
                className="h-full rounded-full"
                style={{ background: test.pct === 100 ? '#22c55e' : '#f59e0b' }}
              />
            </div>
          </div>
        ))}
      </div>
    )
  },
  {
    id: 'deploy',
    label: '🚀 Launch',
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.12)',
    border: 'rgba(245,158,11,0.4)',
    content: (
      <div className="p-3 h-full flex flex-col gap-2">
        <div className="text-[10px] font-mono text-[#f59e0b] font-bold tracking-wider mb-1">● PHASE 5 — PRODUCTION</div>
        <div className="grid grid-cols-2 gap-2">
          {[
            { metric: '99.9%', label: 'Uptime SLA', icon: '⬆️', color: '#22c55e' },
            { metric: '<50ms', label: 'API Latency', icon: '⚡', color: '#2F6BFF' },
            { metric: '10k', label: 'Req/min', icon: '📈', color: '#f59e0b' },
            { metric: '0', label: 'Critical Bugs', icon: '🛡️', color: '#8B5CF6' },
          ].map((m, i) => (
            <div key={i} className="rounded-lg p-2 text-center"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div className="text-base mb-0.5">{m.icon}</div>
              <div className="text-sm font-bold" style={{ color: m.color, fontFamily: 'Syne,sans-serif' }}>{m.metric}</div>
              <div className="text-[7px] text-[#9CA3AF]">{m.label}</div>
            </div>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-2 p-2 rounded-lg"
          style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)' }}>
          <span className="text-xs">🎉</span>
          <span className="text-[9px] text-[#22c55e] font-bold">LIVE IN PRODUCTION</span>
        </div>
      </div>
    )
  },
]

export default function LaptopMockup() {
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setPhase(p => (p + 1) % PHASES.length), 3000)
    return () => clearInterval(t)
  }, [])

  const current = PHASES[phase]

  return (
    <div className="relative w-full max-w-lg">
      {/* Ambient glow behind laptop */}
      <div className="absolute inset-0 blur-3xl opacity-30 pointer-events-none rounded-full"
        style={{ background: `radial-gradient(ellipse, ${current.color} 0%, transparent 70%)`,
          transition: 'background 0.8s ease' }} />

      {/* Laptop body */}
      <div className="relative laptop-body" style={{ paddingBottom: '2px' }}>
        {/* Screen bezel */}
        <div className="rounded-t-2xl overflow-hidden"
          style={{
            background: 'linear-gradient(160deg, #2a2a3a 0%, #1a1a2e 100%)',
            padding: '12px 12px 0',
            border: '2px solid rgba(255,255,255,0.08)',
            borderBottom: 'none',
          }}>
          {/* Camera dot */}
          <div className="flex justify-center mb-2">
            <div className="w-2 h-2 rounded-full bg-[rgba(255,255,255,0.15)]" />
          </div>

          {/* Screen */}
          <div
            className="laptop-screen relative"
            style={{
              height: 260,
              background: '#060d1a',
              border: '1px solid rgba(47,107,255,0.2)',
              borderBottom: 'none',
              borderRadius: '8px 8px 0 0',
            }}
          >
            {/* Top bar */}
            <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[rgba(255,255,255,0.06)]">
              <div className="w-2 h-2 rounded-full bg-[#FF5F56]" />
              <div className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
              <div className="w-2 h-2 rounded-full bg-[#27C93F]" />
              <div className="flex-1 mx-3 h-4 rounded bg-[rgba(255,255,255,0.05)] flex items-center px-2">
                <span className="text-[7px] text-[#6B7280] font-mono">shubham-project-builder v2.0</span>
              </div>
            </div>

            {/* Phase tabs */}
            <div className="flex border-b border-[rgba(255,255,255,0.05)] overflow-x-auto">
              {PHASES.map((p, i) => (
                <button key={p.id} onClick={() => setPhase(i)}
                  className="px-2 py-1.5 text-[7px] font-bold whitespace-nowrap transition-all flex-shrink-0"
                  style={{
                    color: i === phase ? p.color : '#6B7280',
                    borderBottom: i === phase ? `1.5px solid ${p.color}` : '1.5px solid transparent',
                    background: i === phase ? `${p.color}10` : 'transparent',
                  }}>
                  {p.label}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="relative" style={{ height: 'calc(100% - 68px)' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={phase}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 overflow-hidden"
                  style={{ borderRadius: '0 0 8px 8px', background: current.bg }}
                >
                  {current.content}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Laptop base */}
        <div className="laptop-base" style={{ height: 20, borderTop: 'none' }}>
          <div className="mx-auto w-1/3 h-1 rounded-b-sm bg-[rgba(255,255,255,0.06)] mt-2" />
        </div>
      </div>

      {/* Phase indicator dots */}
      <div className="flex justify-center gap-1.5 mt-4">
        {PHASES.map((p, i) => (
          <button key={p.id} onClick={() => setPhase(i)}
            className="h-1 rounded-full transition-all duration-300"
            style={{
              width: i === phase ? 20 : 6,
              background: i === phase ? p.color : 'rgba(255,255,255,0.15)',
            }} />
        ))}
      </div>
    </div>
  )
}
