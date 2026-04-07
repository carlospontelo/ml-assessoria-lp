'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

interface HeaderProps {
  onOpenModal: () => void
}

export default function Header({ onOpenModal }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`header${scrolled ? ' scrolled' : ''}`}>
      <div className="container">
        <div className="header-inner">
          <Image
            src="/bgs/logo assessoria ml.svg"
            alt="Assessoria Mundo Leilão"
            width={160}
            height={40}
            className="logo"
            priority
          />
          <button className="btn-vip" onClick={onOpenModal}>
            Quero mais detalhes <span className="arrow">→</span>
          </button>
        </div>
      </div>
    </header>
  )
}
