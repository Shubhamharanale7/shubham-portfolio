'use client'
import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, Mail, ArrowUp } from 'lucide-react'

const SOCIALS = [
  { icon: Linkedin, href: 'https://www.linkedin.com/in/shubham-harnale07', color: '#0A66C2' },
  { icon: Twitter, href: 'https://x.com/ShubhamHaranal1', color: '#1DA1F2' },
  { icon: Github, href: 'https://github.com/Shubhamharanale7', color: '#ffffff' },
  { icon: Mail, href: 'mailto:shubhaminfosoft7@gmail.com', color: '#2F6BFF' },
]

export default function Footer() {
  return (
    <footer className="relative pt-16 pb-8 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #050a12 0%, #060c18 100%)', borderTop: '1px solid rgba(47,107,255,0.1)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">
          {/* Brand */}
          <div>
            <div style={{ fontFamily: 'Syne, sans-serif' }} className="text-2xl font-black text-white mb-1">
              Shubham<span className="text-[#2F6BFF]">.</span>
            </div>
            <p className="text-xs text-[#6B7280]">DevOps · Cloud · MLOps · Full-Stack</p>
            <p className="text-xs text-[#4B5563] mt-1">📍 Pimpri, Maharashtra, India</p>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap gap-6 text-sm text-[#6B7280]">
            {['About', 'Skills', 'Experience', 'Projects', 'Testimonials', 'Contact'].map(link => (
              <a key={link} href={`#${link.toLowerCase()}`}
                className="hover:text-[#A9D6FF] transition-colors">{link}</a>
            ))}
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {SOCIALS.map(({ icon: Icon, href, color }, i) => (
              <motion.a
                key={i} href={href} target="_blank" rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <Icon size={16} style={{ color }} />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[rgba(47,107,255,0.2)] to-transparent mb-6" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#4B5563]">
            © 2025 Shubham Haranale. Built with Next.js, Framer Motion &amp; ☁️
          </p>
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(47,107,255,0.3)' }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-[#9CA3AF] hover:text-white transition-all"
            style={{ background: 'rgba(47,107,255,0.08)', border: '1px solid rgba(47,107,255,0.2)' }}
          >
            <ArrowUp size={13} />
            Back to top
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
