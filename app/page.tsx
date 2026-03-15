'use client'
import Navbar from '@/components/Navbar'
import HeroSection from '@/components/sections/HeroSection'
import StatsSection from '@/components/sections/StatsSection'
import AboutSection from '@/components/sections/AboutSection'
import SkillsSection from '@/components/sections/SkillsSection'
import ExperienceSection from '@/components/sections/ExperienceSection'
import ProcessSection from '@/components/sections/ProcessSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import ContactSection from '@/components/sections/ContactSection'
import Footer from '@/components/Footer'
import CalendlyModal from '@/components/ui/CalendlyModal'
import CustomCursor from '@/components/ui/CustomCursor'
import { useState } from 'react'

export default function Home() {
  const [calendlyOpen, setCalendlyOpen] = useState(false)

  return (
    <>
      <CustomCursor />
      <Navbar onBookCall={() => setCalendlyOpen(true)} />
      <main>
        <HeroSection onBookCall={() => setCalendlyOpen(true)} />
        <StatsSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProcessSection />
        <ProjectsSection />
        <TestimonialsSection />
        <ContactSection onBookCall={() => setCalendlyOpen(true)} />
      </main>
      <Footer />
      <CalendlyModal isOpen={calendlyOpen} onClose={() => setCalendlyOpen(false)} />
    </>
  )
}
