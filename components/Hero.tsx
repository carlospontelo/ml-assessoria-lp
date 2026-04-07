'use client'

interface HeroProps {
  onOpenModal: () => void
}

export default function Hero({ onOpenModal }: HeroProps) {
  return (
    <section className="hero">
      <div className="hero-overlay" />
      <div className="container">
        <div className="hero-content">
          <p className="hero-eyebrow">Assessoria Premium</p>
          <h1>
            Tenha os maiores <em>especialistas em&nbsp;leilões</em> ao lado do seu&nbsp;investimento
          </h1>
          <p className="hero-sub">
            Transforme sua busca por patrimônio em um negócio de lucro real e seguro.
          </p>
          <button className="btn-gold" onClick={onOpenModal}>
            Quero mais detalhes da assessoria
            <span className="arrow">→</span>
          </button>
        </div>
      </div>
      <div className="scroll-hint">
        <span className="scroll-hint-text">Conheça</span>
        <div className="scroll-line" />
      </div>
    </section>
  )
}
