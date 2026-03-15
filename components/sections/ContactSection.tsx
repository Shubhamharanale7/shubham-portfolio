'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Phone, Linkedin, Twitter, Calendar, MapPin, Send, ArrowRight } from 'lucide-react'

const LINKS = [
  { icon: Mail, label: 'Email', value: 'shubhaminfosoft7@gmail.com', href: 'mailto:shubhaminfosoft7@gmail.com', color: '#2F6BFF' },
  { icon: Phone, label: 'Phone', value: '+91 70383 62217', href: 'tel:+917038362217', color: '#22c55e' },
  { icon: Linkedin, label: 'LinkedIn', value: 'shubham-harnale07', href: 'https://www.linkedin.com/in/shubham-harnale07', color: '#0A66C2' },
  { icon: Twitter, label: 'Twitter / X', value: '@ShubhamHaranal1', href: 'https://x.com/ShubhamHaranal1', color: '#1DA1F2' },
  { icon: Calendar, label: 'Calendly', value: '30-min free call', href: 'https://calendly.com/shubhaminfosoft7/30min', color: '#F59E0B' },
  { icon: MapPin, label: 'Location', value: 'Pimpri, Maharashtra, India', href: '#', color: '#EC4899' },
]

export default function ContactSection({ onBookCall }: { onBookCall: () => void }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const [form, setForm] = useState({ name: '', email: '', project: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    setForm({ name: '', email: '', project: '', message: '' })
  }

  return (
    <section id="contact" ref={ref}
      className="relative py-28 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #060c18 0%, #0a0f1e 100%)' }}>
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#2F6BFF40] to-transparent" />

      {/* Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #2F6BFF, transparent)' }} />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="text-xs font-bold tracking-widest uppercase text-[#2F6BFF] mb-4">Let&apos;s Work Together</div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', letterSpacing: '-2px' }}
            className="text-4xl md:text-5xl xl:text-6xl font-black text-white mb-5">
            Ready to Build<br />
            <span style={{
              background: 'linear-gradient(135deg, #2F6BFF, #A9D6FF)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>Something Great?</span>
          </h2>
          <p className="text-[#9CA3AF] text-lg max-w-2xl mx-auto leading-relaxed">
            Whether you need cloud infrastructure, a full-stack AI product, or a DevOps pipeline —
            I&apos;m available for freelance projects, consulting, and remote roles.
          </p>

          {/* Book call CTA */}
          <motion.button
            onClick={onBookCall}
            whileHover={{ scale: 1.04, boxShadow: '0 0 60px rgba(47,107,255,0.5)' }}
            whileTap={{ scale: 0.97 }}
            className="mt-8 inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-white font-bold text-base"
            style={{ background: 'linear-gradient(135deg, #2F6BFF, #2456D3)' }}
          >
            <Calendar size={18} />
            Book Free 30-min Discovery Call
            <ArrowRight size={18} />
          </motion.button>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact links */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-bold tracking-widest uppercase text-[#6B7280] mb-6">Connect Directly</p>
            <div className="space-y-3">
              {LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  whileHover={{ x: 6 }}
                  className="flex items-center gap-4 p-4 rounded-2xl transition-all group"
                  style={{
                    background: 'rgba(15,30,58,0.6)',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-110"
                    style={{ background: `${link.color}15`, border: `1px solid ${link.color}30` }}>
                    <link.icon size={18} style={{ color: link.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-[#6B7280] mb-0.5">{link.label}</div>
                    <div className="text-sm font-semibold text-[#E2E8F0] truncate">{link.value}</div>
                  </div>
                  <ArrowRight size={14} className="text-[#6B7280] group-hover:text-white transition-colors flex-shrink-0" />
                </motion.a>
              ))}
            </div>

            {/* Availability */}
            <div className="mt-6 p-5 rounded-2xl"
              style={{ background: 'rgba(34,197,94,0.06)', border: '1px solid rgba(34,197,94,0.15)' }}>
              <div className="flex items-center gap-2 mb-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
                </span>
                <span className="text-green-400 text-sm font-bold">Available for New Projects</span>
              </div>
              <p className="text-xs text-[#6B7280] leading-relaxed">
                Currently open to freelance projects, remote full-time roles, and technical consulting.
                Typical response time: <span className="text-[#9CA3AF] font-medium">&lt; 24 hours</span>.
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <form onSubmit={handleSubmit}
              className="p-8 rounded-3xl"
              style={{ background: 'rgba(15,30,58,0.6)', border: '1px solid rgba(47,107,255,0.12)', backdropFilter: 'blur(20px)' }}>
              <p style={{ fontFamily: 'Syne, sans-serif' }} className="text-xl font-bold text-white mb-6">Send a Message</p>

              {[
                { key: 'name', label: 'Your Name', placeholder: 'John Smith', type: 'text' },
                { key: 'email', label: 'Email Address', placeholder: 'john@company.com', type: 'email' },
                { key: 'project', label: 'Project Type', placeholder: 'e.g. DevOps setup, Full-Stack App, AI Platform', type: 'text' },
              ].map(field => (
                <div key={field.key} className="mb-4">
                  <label className="block text-xs font-semibold text-[#9CA3AF] mb-2">{field.label}</label>
                  <input
                    type={field.type}
                    value={form[field.key as keyof typeof form]}
                    onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                    placeholder={field.placeholder}
                    required
                    className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-[#4B5563] outline-none focus:ring-1 transition-all"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      focusRingColor: '#2F6BFF',
                    }}
                    onFocus={e => e.target.style.borderColor = '#2F6BFF'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                  />
                </div>
              ))}

              <div className="mb-6">
                <label className="block text-xs font-semibold text-[#9CA3AF] mb-2">Message</label>
                <textarea
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about your project, timeline, and goals..."
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-[#4B5563] outline-none resize-none transition-all"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                  onFocus={e => e.target.style.borderColor = '#2F6BFF'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(47,107,255,0.4)' }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-xl font-bold text-white text-sm flex items-center justify-center gap-2 transition-all"
                style={{ background: sent ? 'linear-gradient(135deg, #22c55e, #16a34a)' : 'linear-gradient(135deg, #2F6BFF, #2456D3)' }}
              >
                {sent ? (
                  <>✓ Message Sent! I&apos;ll reply within 24h</>
                ) : (
                  <><Send size={16} /> Send Message</>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
