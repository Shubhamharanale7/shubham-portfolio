'use client'
import { motion } from 'framer-motion'

const TECH_LOGOS = [
  { name: 'AWS', color: '#FF9900', bg: '#FF990015', symbol: '☁️', x: -180, y: -80, delay: 0, size: 52 },
  { name: 'K8s', color: '#326CE5', bg: '#326CE515', symbol: '⎈', x: 200, y: -100, delay: 0.5, size: 48 },
  { name: 'Docker', color: '#0DB7ED', bg: '#0DB7ED15', symbol: '🐳', x: -200, y: 60, delay: 1, size: 50 },
  { name: 'React', color: '#61DAFB', bg: '#61DAFB15', symbol: '⚛', x: 210, y: 80, delay: 1.5, size: 46 },
  { name: 'Python', color: '#3776AB', bg: '#3776AB15', symbol: '🐍', x: -90, y: -160, delay: 0.8, size: 44 },
  { name: 'Next.js', color: '#ffffff', bg: '#ffffff10', symbol: 'N', x: 120, y: -170, delay: 0.3, size: 44 },
  { name: 'Terraform', color: '#7B42BC', bg: '#7B42BC15', symbol: '⬡', x: -220, y: -20, delay: 2, size: 42 },
  { name: 'Node.js', color: '#339933', bg: '#33993315', symbol: '⬡', x: 230, y: -10, delay: 1.2, size: 44 },
  { name: 'Redis', color: '#DC382D', bg: '#DC382D15', symbol: '⊗', x: 60, y: 180, delay: 0.7, size: 40 },
  { name: 'Grafana', color: '#F46800', bg: '#F4680015', symbol: '◎', x: -50, y: 190, delay: 1.8, size: 40 },
  { name: 'TypeScript', color: '#3178C6', bg: '#3178C615', symbol: 'TS', x: 170, y: 180, delay: 2.2, size: 42 },
  { name: 'Git', color: '#F05032', bg: '#F0503215', symbol: '⌥', x: -160, y: 160, delay: 1.6, size: 38 },
]

export default function FloatingTechLogos() {
  return (
    <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
      {TECH_LOGOS.map((tech, i) => (
        <motion.div
          key={tech.name}
          initial={{ opacity: 0, scale: 0, x: tech.x, y: tech.y }}
          animate={{
            opacity: 1,
            scale: 1,
            x: [tech.x - 5, tech.x + 5, tech.x - 3, tech.x + 3, tech.x - 5],
            y: [tech.y - 8, tech.y + 8, tech.y - 5, tech.y + 5, tech.y - 8],
          }}
          transition={{
            opacity: { duration: 0.5, delay: tech.delay },
            scale: { duration: 0.5, delay: tech.delay },
            x: { duration: 6 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: tech.delay },
            y: { duration: 5 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: tech.delay + 0.3 },
          }}
          className="absolute"
          style={{ width: tech.size, height: tech.size }}
        >
          <div
            className="w-full h-full rounded-2xl flex flex-col items-center justify-center gap-0.5 cursor-default tech-float"
            style={{
              background: tech.bg,
              border: `1px solid ${tech.color}30`,
              backdropFilter: 'blur(8px)',
              boxShadow: `0 0 20px ${tech.color}20, 0 4px 12px rgba(0,0,0,0.3)`,
            }}
            title={tech.name}
          >
            <span style={{ fontSize: tech.size > 45 ? 18 : 15, color: tech.color, lineHeight: 1 }}>
              {tech.symbol}
            </span>
            <span style={{ fontSize: 7, color: tech.color, fontFamily: 'JetBrains Mono', fontWeight: 600, opacity: 0.8 }}>
              {tech.name}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
