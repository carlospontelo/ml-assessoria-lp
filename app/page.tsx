'use client'

import { useEffect, useState } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Ticker from '@/components/Ticker'
import ParaQuemE from '@/components/ParaQuemE'
import NossaEntrega from '@/components/NossaEntrega'
import Numeros from '@/components/Numeros'
import Tecnologia from '@/components/Tecnologia'
import Especialistas from '@/components/Especialistas'
import CTA from '@/components/CTA'
import FormularioStepByStep from '@/components/FormularioStepByStep'
import Footer from '@/components/Footer'

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.12 }
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Header onOpenModal={() => setModalOpen(true)} />
      <main>
        <Hero onOpenModal={() => setModalOpen(true)} />
        <Ticker />
        <ParaQuemE />
        <NossaEntrega />
        <Numeros />
        <Tecnologia />
        <Especialistas />
        <CTA onOpenModal={() => setModalOpen(true)} />
      </main>
      <Footer />
      <FormularioStepByStep isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
