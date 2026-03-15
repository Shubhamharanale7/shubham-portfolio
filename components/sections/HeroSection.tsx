'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'
import { ArrowRight, Download, Star } from 'lucide-react'
import LaptopMockup from '../LaptopMockup'
import FloatingTechLogos from '../FloatingTechLogos'

const ROLES = ['DevOps Engineer', 'Cloud Architect', 'MLOps Engineer', 'Full-Stack Dev', 'K8s Expert', 'SRE Lead']

function SlotMachineText() {
  const [index, setIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true)
      setTimeout(() => {
        setIndex(i => (i + 1) % ROLES.length)
        setIsAnimating(false)
      }, 300)
    }, 2400)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="inline-block" style={{ perspective: '600px', verticalAlign: 'middle' }}>
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ rotateX: -90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={{ rotateX: 90, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.23, 0.86, 0.39, 0.96] }}
          style={{
            display: 'inline-block',
            transformOrigin: '50% 50%',
            fontFamily: 'Syne, sans-serif',
            background: 'linear-gradient(135deg, #2F6BFF 0%, #A9D6FF 50%, #60a5fa 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          {ROLES[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}

export default function HeroSection({ onBookCall }: { onBookCall: () => void }) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const rect = document.documentElement
      mouseX.set((e.clientX / rect.clientWidth - 0.5) * 30)
      mouseY.set((e.clientY / rect.clientHeight - 0.5) * 20)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [mouseX, mouseY])

  const stagger = {
    container: { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } },
    item: {
      hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
      visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.23, 0.86, 0.39, 0.96] } }
    }
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden grid-pattern"
      style={{ background: 'linear-gradient(160deg, #080d1a 0%, #0a0f1e 50%, #060c18 100%)' }}
    >
      {/* Ambient glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #2F6BFF 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #A9D6FF 0%, transparent 70%)' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #7c3aed 0%, transparent 70%)' }} />

      {/* Beam lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[20, 45, 70].map((top, i) => (
          <div key={i} className="beam-container absolute w-full"
            style={{ top: `${top}%` }}>
            <div className="beam-line" style={{ animationDelay: `${i * 1.4}s`, animationDuration: `${4 + i * 0.8}s` }} />
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            variants={stagger.container}
            initial="hidden"
            animate="visible"
            className="relative z-10"
          >
            {/* Badge */}
            <motion.div variants={stagger.item} className="inline-flex items-center gap-2 mb-8">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full"
                style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)' }}>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
                </span>
                <span className="text-green-400 text-xs font-semibold tracking-wider uppercase">Available for Projects</span>
              </div>
            </motion.div>

            {/* Name */}
            <motion.div variants={stagger.item}>
              <h1
                style={{ fontFamily: 'Syne, sans-serif', lineHeight: 1.0, letterSpacing: '-3px' }}
                className="text-6xl md:text-7xl xl:text-8xl font-black text-white mb-3"
              >
                Shubham
              </h1>
              <h1
                style={{ fontFamily: 'Syne, sans-serif', lineHeight: 1.0, letterSpacing: '-3px' }}
                className="text-6xl md:text-7xl xl:text-8xl font-black mb-6"
                aria-label="Haranale"
              >
                <span style={{
                  background: 'linear-gradient(135deg, #2F6BFF 0%, #A9D6FF 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}>
                  Haranale
                </span>
              </h1>
            </motion.div>

            {/* Role */}
            <motion.div variants={stagger.item}
              style={{ fontFamily: 'Syne, sans-serif' }}
              className="text-2xl md:text-3xl font-bold text-white mb-6 flex items-center gap-3 flex-wrap">
              <span>Remote</span>
              <SlotMachineText />
            </motion.div>

            {/* Description */}
            <motion.p variants={stagger.item}
              className="text-base md:text-lg text-[#9CA3AF] leading-relaxed max-w-xl mb-10">
              I architect and ship <span className="text-[#A9D6FF] font-medium">production-grade cloud systems</span>,{' '}
              <span className="text-[#A9D6FF] font-medium">AI-powered platforms</span>, and{' '}
              <span className="text-[#A9D6FF] font-medium">DevOps pipelines</span> that scale.
              AWS Certified · Oracle OCI Expert · 2.5+ years delivering for global clients.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={stagger.item} className="flex flex-wrap gap-4 mb-12">
              <motion.button
                onClick={onBookCall}
                whileHover={{ scale: 1.03, boxShadow: '0 0 50px rgba(47,107,255,0.6), 0 0 100px rgba(47,107,255,0.2)' }}
                whileTap={{ scale: 0.97 }}
                className="group relative flex items-center gap-3 px-8 py-4 rounded-2xl text-white font-bold text-sm tracking-wide overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #2F6BFF 0%, #2456D3 100%)' }}
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <Star size={16} className="text-yellow-300" />
                Book Free Discovery Call
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.a
                href="#projects"
                whileHover={{ scale: 1.02, borderColor: 'rgba(169,214,255,0.5)' }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-3 px-8 py-4 rounded-2xl text-[#A9D6FF] font-semibold text-sm tracking-wide transition-all"
                style={{ background: 'rgba(47,107,255,0.08)', border: '1px solid rgba(47,107,255,0.25)' }}
              >
                View My Work
              </motion.a>

              <motion.a
                href="/resume.pdf"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 px-5 py-4 rounded-2xl text-[#9CA3AF] font-semibold text-sm transition-all hover:text-white"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <Download size={15} />
                Resume
              </motion.a>
            </motion.div>

            {/* Social proof */}
            <motion.div variants={stagger.item} className="flex items-center gap-6 flex-wrap">
              <div className="flex -space-x-2">
                {['🇺🇸', '🇬🇧', '🇦🇪', '🇩🇪'].map((flag, i) => (
                  <div key={i}
                    className="w-8 h-8 rounded-full border-2 border-[#0a0f1e] flex items-center justify-center text-sm"
                    style={{ background: 'rgba(47,107,255,0.15)' }}>
                    {flag}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-xs text-[#6B7280]">15+ global clients · 25+ projects shipped</p>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#9CA3AF]">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg"
                  style={{ background: 'rgba(255,153,0,0.1)', border: '1px solid rgba(255,153,0,0.2)' }}>
                  <span>☁️</span>
                  <span className="text-[#FF9900] font-semibold">AWS SAA</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg"
                  style={{ background: 'rgba(240,0,0,0.08)', border: '1px solid rgba(240,0,0,0.2)' }}>
                  <span>🔷</span>
                  <span className="text-red-400 font-semibold">Oracle OCI</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — Laptop + floating logos */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.23, 0.86, 0.39, 0.96] }}
            style={{ x: springX, y: springY }}
            className="relative flex justify-center items-center"
          >
            <FloatingTechLogos />
            <LaptopMockup />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-px h-12 bg-gradient-to-b from-transparent via-[#2F6BFF] to-transparent" />
        <span className="text-xs text-[#6B7280] font-mono tracking-widest">SCROLL</span>
      </motion.div>
    </section>
  )
}
