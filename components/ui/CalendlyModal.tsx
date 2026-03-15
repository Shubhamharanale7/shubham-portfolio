'use client'
import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Calendar, Clock, Video } from 'lucide-react'

interface CalendlyModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function CalendlyModal({ isOpen, onClose }: CalendlyModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="calendly-overlay"
          onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="relative w-full max-w-2xl mx-4 rounded-2xl overflow-hidden"
            style={{
              background: 'linear-gradient(160deg, #0d1526 0%, #0a0f1e 100%)',
              border: '1px solid rgba(47,107,255,0.25)',
              boxShadow: '0 40px 120px rgba(0,0,0,0.8), 0 0 80px rgba(47,107,255,0.15)',
            }}
          >
            {/* Header */}
            <div className="relative p-8 border-b border-[rgba(47,107,255,0.1)]">
              <div className="absolute inset-0 bg-gradient-to-br from-[rgba(47,107,255,0.08)] to-transparent" />
              <button
                onClick={onClose}
                className="absolute top-5 right-5 w-9 h-9 rounded-xl flex items-center justify-center text-[#9CA3AF] hover:text-white hover:bg-[rgba(47,107,255,0.15)] transition-all z-10"
              >
                <X size={18} />
              </button>

              <div className="relative flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2F6BFF] to-[#A9D6FF] flex items-center justify-center shadow-lg shadow-blue-500/30">
                  <Calendar size={24} className="text-white" />
                </div>
                <div>
                  <h2 style={{ fontFamily: 'Syne, sans-serif' }} className="text-2xl font-bold text-white">
                    Book a Free Discovery Call
                  </h2>
                  <p className="text-[#9CA3AF] text-sm mt-1">Let's discuss your project — no strings attached</p>
                </div>
              </div>
            </div>

            {/* Info Pills */}
            <div className="p-6 border-b border-[rgba(47,107,255,0.1)]">
              <div className="flex flex-wrap gap-3">
                {[
                  { icon: Clock, text: '30 Minutes', color: '#2F6BFF' },
                  { icon: Video, text: 'Google Meet / Zoom', color: '#22c55e' },
                  { icon: Calendar, text: 'Free of Cost', color: '#f59e0b' },
                ].map(({ icon: Icon, text, color }) => (
                  <div
                    key={text}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium"
                    style={{
                      background: `${color}15`,
                      border: `1px solid ${color}30`,
                      color,
                    }}
                  >
                    <Icon size={14} />
                    {text}
                  </div>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3">
                {[
                  '📋 Understand your project requirements',
                  '🏗️ Discuss architecture and tech stack',
                  '⏱️ Get a rough timeline and estimate',
                  '🚀 Plan the path to production',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-[#9CA3AF]">
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="p-6 flex flex-col sm:flex-row gap-3">
              <motion.a
                href="https://calendly.com/shubhaminfosoft7/30min"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(47,107,255,0.5)' }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 py-4 rounded-xl bg-gradient-to-r from-[#2F6BFF] to-[#2456D3] text-white font-bold text-center text-sm tracking-wide transition-all"
              >
                Open Calendly → Schedule Now
              </motion.a>
              <motion.a
                href="mailto:shubhaminfosoft7@gmail.com"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 py-4 rounded-xl text-[#A9D6FF] font-semibold text-center text-sm tracking-wide transition-all"
                style={{ background: 'rgba(47,107,255,0.08)', border: '1px solid rgba(47,107,255,0.2)' }}
              >
                Or Email Directly
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
