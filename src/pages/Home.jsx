import React, { useRef } from 'react'
import HeroSection from '../components/vlane/HeroSection'
import ProjectHighlights from '../components/vlane/ProjectHighlights'
import LeadForm from '../components/vlane/LeadForm'
import Footer from '../components/vlane/Footer'

export default function Home() {
  const formRef = useRef(null)

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--background)' }}>
      <HeroSection onScrollToForm={scrollToForm} />
      <ProjectHighlights />
      <LeadForm formRef={formRef} />
      <Footer />
    </div>
  )
}
