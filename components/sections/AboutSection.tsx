'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const CERTS = [
  { name: 'AWS SAA', sub: 'Solutions Architect', icon: '☁️', color: '#FF9900' },
  { name: 'Oracle DevOps', sub: 'OCI Certified', icon: '🔷', color: '#F80000' },
  { name: 'OCI Cloud', sub: 'Infra Certified', icon: '🏗️', color: '#0066CC' },
  { name: 'Oracle Gen AI', sub: 'AI Professional', icon: '🤖', color: '#8B5CF6' },
]

const FOCUS = [
  { icon: '☁️', text: 'Cloud Architecture & Infrastructure Automation', color: '#2F6BFF' },
  { icon: '⚙️', text: 'DevOps & CI/CD Pipeline Engineering', color: '#22c55e' },
  { icon: '🤖', text: 'AI / GenAI Deployment & MLOps', color: '#8B5CF6' },
  { icon: '⚡', text: 'Scalable Full-Stack Application Development', color: '#f59e0b' },
  { icon: '⎈', text: 'Kubernetes-based Production Systems', color: '#326CE5' },
]

export default function AboutSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="about" ref={ref}
      className="relative py-28 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #0d1526 0%, #080d1a 100%)' }}>
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#2F6BFF40] to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="text-xs font-bold tracking-widest uppercase text-[#2F6BFF] mb-4">About Me</div>
            <h2
              style={{ fontFamily: 'Syne, sans-serif', letterSpacing: '-2px' }}
              className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight"
            >
              Engineering where Cloud,<br />
              <span style={{
                background: 'linear-gradient(135deg, #2F6BFF, #A9D6FF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Code &amp; AI intersect
              </span>
            </h2>

            <div className="space-y-4 text-[#9CA3AF] text-base leading-relaxed mb-8">
              <p>
                I&apos;m a <span className="text-[#A9D6FF] font-medium">Full-Stack, DevOps & MLOps Engineer</span> focused on building
                production-ready cloud and AI systems. I specialize in designing scalable architectures,
                automating infrastructure, and delivering high-performance applications from prototype to production.
              </p>
              <p>
                Certified in <span className="text-[#FF9900] font-medium">Amazon Web Services SAA</span> and{' '}
                <span className="text-red-400 font-medium">Oracle OCI DevOps</span>, I work across cloud infrastructure,
                CI/CD pipelines, container orchestration, and AI deployment workflows.
              </p>
              <p>
                I&apos;ve delivered multiple projects for <span className="text-white font-medium">startups and global clients</span>,
                focusing on reliability, scalability, and efficient cloud operations.
              </p>
            </div>

            {/* Core Focus */}
            <div className="space-y-3">
              {FOCUS.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                  className="flex items-center gap-3 text-sm text-[#9CA3AF]"
                >
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-sm"
                    style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}
                  >
                    {item.icon}
                  </div>
                  <span>{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Photo Card */}
            <div className="relative mb-8 group">
              {/* Glow behind */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-[#2F6BFF] to-[#A9D6FF] opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-500" />

              <div
                className="relative rounded-3xl overflow-hidden"
                style={{ border: '1px solid rgba(47,107,255,0.25)' }}
              >
                {/* Real Photo */}
                <div className="relative w-full" style={{ aspectRatio: '4/3' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/photo.jpg"
                    alt="Shubham Haranale"
                    className="w-full h-full object-cover object-top"
                    style={{ display: 'block' }}
                  />

                  {/* Overlay gradient at bottom */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-32"
                    style={{ background: 'linear-gradient(to top, #0d1526 0%, transparent 100%)' }}
                  />

                  {/* Name overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <p
                      style={{ fontFamily: 'Syne, sans-serif' }}
                      className="text-xl font-bold text-white"
                    >
                      Shubham Haranale
                    </p>
                    <p className="text-[#A9D6FF] text-sm mt-0.5">DevOps · Cloud · MLOps · Full-Stack</p>
                    <p className="text-[#6B7280] text-xs mt-0.5">📍 Pimpri, Maharashtra, India</p>
                  </div>

                  {/* Top right badge */}
                  <div
                    className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
                    style={{ background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)', color: '#22c55e' }}
                  >
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                    </span>
                    Available
                  </div>
                </div>

                {/* Tags row */}
                <div
                  className="flex gap-2 flex-wrap justify-center px-6 py-4"
                  style={{ background: 'rgba(15,30,58,0.9)' }}
                >
                  {['Remote Ready', 'Open to Work', 'Worldwide'].map(tag => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{ background: 'rgba(47,107,255,0.15)', color: '#A9D6FF', border: '1px solid rgba(47,107,255,0.25)' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Certs */}
            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-[#6B7280] mb-4">Cloud Certifications</p>
              <div className="grid grid-cols-2 gap-3">
                {CERTS.map((cert, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    whileHover={{ scale: 1.03, y: -2 }}
                    className="flex items-center gap-3 p-4 rounded-2xl cursor-default"
                    style={{ background: `${cert.color}10`, border: `1px solid ${cert.color}25` }}
                  >
                    <span className="text-2xl">{cert.icon}</span>
                    <div>
                      <div className="text-sm font-bold" style={{ color: cert.color }}>{cert.name}</div>
                      <div className="text-xs text-[#6B7280]">{cert.sub}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Quick contact */}
              <div
                className="mt-6 p-5 rounded-2xl"
                style={{ background: 'rgba(47,107,255,0.06)', border: '1px solid rgba(47,107,255,0.15)' }}
              >
                <div className="grid grid-cols-1 gap-2">
                  {[
                    { icon: '📧', val: 'shubhaminfosoft7@gmail.com' },
                    { icon: '📱', val: '+91 70383 62217' },
                    { icon: '🌐', val: 'Available for Remote Worldwide' },
                  ].map(item => (
                    <div key={item.val} className="flex items-center gap-2 text-[#9CA3AF]">
                      <span>{item.icon}</span>
                      <span className="text-xs">{item.val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
