'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Calendar } from 'lucide-react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ onBookCall }: { onBookCall: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.23, 0.86, 0.39, 0.96] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-[#0a0f1e]/90 backdrop-blur-xl border-b border-[rgba(47,107,255,0.12)]'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            className="flex items-center gap-2 group"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2F6BFF] to-[#A9D6FF] flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-blue-500/30">
              SH
            </div>
            <span style={{ fontFamily: 'Syne, sans-serif' }} className="font-bold text-lg text-white">
              Shubham<span className="text-[#2F6BFF]">.</span>
            </span>
          </motion.a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActive(link.href)}
                className={`text-sm font-medium transition-all duration-200 hover:text-[#A9D6FF] relative group ${
                  active === link.href ? 'text-[#A9D6FF]' : 'text-[#9CA3AF]'
                }`}
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#2F6BFF] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <motion.button
              onClick={onBookCall}
              whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(47,107,255,0.5)' }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2F6BFF] to-[#2456D3] text-white text-sm font-semibold transition-all"
            >
              <Calendar size={15} />
              Book Free Call
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-16 left-4 right-4 z-40 glass rounded-2xl p-6 lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-[#9CA3AF] hover:text-white text-sm font-medium py-2 border-b border-[rgba(47,107,255,0.1)] last:border-0 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => { onBookCall(); setMobileOpen(false) }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-[#2F6BFF] to-[#2456D3] text-white text-sm font-semibold mt-2"
              >
                Book Free Call
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
