'use client'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import { motion } from 'framer-motion'

const STATS = [
  { value: 2.5, suffix: '+', label: 'Years Freelancing', icon: '⚡', color: '#2F6BFF', desc: 'Upwork & Fiverr' },
  { value: 25, suffix: '+', label: 'Projects Delivered', icon: '🚀', color: '#22c55e', desc: 'Production shipped' },
  { value: 4, suffix: '', label: 'Cloud Certifications', icon: '🏆', color: '#f59e0b', desc: 'AWS & Oracle OCI' },
  { value: 15, suffix: '+', label: 'Global Clients', icon: '🌍', color: '#8B5CF6', desc: 'USA, UK, UAE, EU' },
  { value: 99.9, suffix: '%', label: 'Uptime SLA', icon: '📈', color: '#EC4899', desc: 'Production systems' },
  { value: 50, suffix: 'ms', label: 'Avg API Latency', icon: '⚡', color: '#A9D6FF', desc: 'P95 response time' },
]

export default function StatsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  return (
    <section ref={ref}
      className="relative py-20 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #0d1526 0%, #0a0f1e 100%)' }}>
      {/* Divider glow */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#2F6BFF] to-transparent opacity-30" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#2F6BFF] to-transparent opacity-30" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ scale: 1.04, y: -4 }}
              className="relative rounded-2xl p-5 text-center group cursor-default"
              style={{
                background: 'rgba(27,47,82,0.3)',
                border: `1px solid rgba(${stat.color.includes('#') ? stat.color : stat.color}, 0.1)`,
                borderColor: `${stat.color}15`,
              }}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `radial-gradient(circle at center, ${stat.color}08, transparent 70%)` }} />

              <div className="text-2xl mb-2">{stat.icon}</div>
              <div
                style={{
                  fontFamily: 'Syne, sans-serif',
                  fontSize: 28,
                  fontWeight: 800,
                  color: stat.color,
                  lineHeight: 1,
                  letterSpacing: '-1px',
                  textShadow: `0 0 20px ${stat.color}40`,
                }}
                className="mb-1"
              >
                {inView && (
                  <CountUp
                    start={0}
                    end={stat.value}
                    duration={2}
                    delay={i * 0.1}
                    decimals={stat.value % 1 !== 0 ? 1 : 0}
                    suffix={stat.suffix}
                  />
                )}
              </div>
              <div className="text-[11px] font-semibold text-white/80 mb-1">{stat.label}</div>
              <div className="text-[10px] text-[#6B7280]">{stat.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
