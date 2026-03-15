'use client'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const SKILLS_ROW1 = [
  { name: 'HTML5', icon: '🟧', color: '#E44D26', colorName: 'skill-html', bg: '#E44D2618' },
  { name: 'CSS3', icon: '🟦', color: '#1572B6', colorName: 'skill-css', bg: '#1572B618' },
  { name: 'JavaScript', icon: '𝗝𝗦', color: '#F7DF1E', colorName: 'skill-js', bg: '#F7DF1E18' },
  { name: 'TypeScript', icon: 'TS', color: '#3178C6', colorName: 'skill-ts', bg: '#3178C618' },
  { name: 'React', icon: '⚛', color: '#61DAFB', colorName: 'skill-react', bg: '#61DAFB18' },
  { name: 'Next.js', icon: 'N', color: '#ffffff', colorName: 'skill-next', bg: '#ffffff10' },
  { name: 'Tailwind', icon: '~', color: '#06B6D4', bg: '#06B6D418' },
  { name: 'Node.js', icon: '⬡', color: '#339933', colorName: 'skill-node', bg: '#33993318' },
  { name: 'Express', icon: 'ex', color: '#aaaaaa', bg: '#aaaaaa15' },
  { name: 'Python', icon: '🐍', color: '#3776AB', bg: '#3776AB18' },
  { name: 'FastAPI', icon: '⚡', color: '#009688', bg: '#00968818' },
  { name: 'Redux', icon: '⊛', color: '#764ABC', bg: '#764ABC18' },
]

const SKILLS_ROW2 = [
  { name: 'Docker', icon: '🐳', color: '#0DB7ED', colorName: 'skill-docker', bg: '#0DB7ED18' },
  { name: 'Kubernetes', icon: '⎈', color: '#326CE5', colorName: 'skill-k8s', bg: '#326CE518' },
  { name: 'AWS', icon: '☁', color: '#FF9900', colorName: 'skill-aws', bg: '#FF990018' },
  { name: 'Oracle OCI', icon: '🔷', color: '#F80000', bg: '#F8000018' },
  { name: 'Terraform', icon: '⬡', color: '#7B42BC', colorName: 'skill-terraform', bg: '#7B42BC18' },
  { name: 'Ansible', icon: '⚙', color: '#EE0000', bg: '#EE000018' },
  { name: 'Jenkins', icon: '🎯', color: '#D24939', bg: '#D2493918' },
  { name: 'GitHub Actions', icon: '●', color: '#2088FF', bg: '#2088FF18' },
  { name: 'ArgoCD', icon: '⊕', color: '#EF7B4D', bg: '#EF7B4D18' },
  { name: 'Helm', icon: '⎈', color: '#0F1689', bg: '#3444c418' },
  { name: 'Prometheus', icon: '◎', color: '#E6522C', bg: '#E6522C18' },
  { name: 'Grafana', icon: '◎', color: '#F46800', bg: '#F4680018' },
]

const SKILLS_ROW3 = [
  { name: 'MongoDB', icon: '🍃', color: '#47A248', bg: '#47A24818' },
  { name: 'PostgreSQL', icon: '🐘', color: '#336791', bg: '#33679118' },
  { name: 'Redis', icon: '⊗', color: '#DC382D', bg: '#DC382D18' },
  { name: 'MLflow', icon: '◈', color: '#0194E2', bg: '#0194E218' },
  { name: 'LangChain', icon: '🔗', color: '#1C8C5C', bg: '#1C8C5C18' },
  { name: 'OpenAI API', icon: '●', color: '#412991', bg: '#41299118' },
  { name: 'EKS', icon: '⎈', color: '#FF9900', bg: '#FF990018' },
  { name: 'Linux', icon: '🐧', color: '#FCC624', bg: '#FCC62418' },
  { name: 'Nginx', icon: '▶', color: '#009639', bg: '#00963918' },
  { name: 'Git', icon: '⌥', color: '#F05032', bg: '#F0503218' },
  { name: 'GitOps', icon: '∞', color: '#2F6BFF', bg: '#2F6BFF18' },
  { name: 'DevSecOps', icon: '🛡', color: '#8B5CF6', bg: '#8B5CF618' },
]

function SkillChip({ skill }: { skill: typeof SKILLS_ROW1[0] }) {
  return (
    <div
      className={`flex-shrink-0 flex items-center gap-2.5 px-4 py-2.5 rounded-xl cursor-default transition-all duration-300 group ${skill.colorName || ''}`}
      style={{
        background: skill.bg,
        border: `1px solid ${skill.color}25`,
      }}
    >
      <span style={{ color: skill.color, fontSize: 16, lineHeight: 1 }}>{skill.icon}</span>
      <span style={{ color: '#E2E8F0', fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', fontFamily: 'DM Sans,sans-serif' }}>
        {skill.name}
      </span>
    </div>
  )
}

function MarqueeRow({ skills, reverse = false }: { skills: typeof SKILLS_ROW1, reverse?: boolean }) {
  const doubled = [...skills, ...skills, ...skills, ...skills]
  return (
    <div className="overflow-hidden relative">
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, #0a0f1e, transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, #0a0f1e, transparent)' }} />
      <div
        className="flex gap-3 w-max"
        style={{
          animation: `marquee ${reverse ? '35s' : '28s'} linear infinite ${reverse ? 'reverse' : ''}`,
        }}
      >
        {doubled.map((skill, i) => (
          <SkillChip key={`${skill.name}-${i}`} skill={skill} />
        ))}
      </div>
    </div>
  )
}

export default function SkillsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="skills" ref={ref}
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #080d1a 0%, #0a0f1e 100%)' }}>

      <div className="max-w-7xl mx-auto px-6 mb-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <div className="text-xs font-bold tracking-widest uppercase text-[#2F6BFF] mb-3">Tech Arsenal</div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', letterSpacing: '-2px' }}
              className="text-4xl md:text-5xl xl:text-6xl font-black text-white">
              Tools &amp; Technologies
            </h2>
          </div>
          <p className="text-[#9CA3AF] text-base max-w-sm leading-relaxed">
            The full-stack, DevOps & AI toolkit I use to build and ship production systems at scale.
          </p>
        </motion.div>
      </div>

      <div className="flex flex-col gap-4">
        <MarqueeRow skills={SKILLS_ROW1} />
        <MarqueeRow skills={SKILLS_ROW2} reverse />
        <MarqueeRow skills={SKILLS_ROW3} />
      </div>
    </section>
  )
}
