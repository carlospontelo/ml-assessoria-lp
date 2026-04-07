'use client'

interface CTAProps {
  onOpenModal: () => void
}

export default function CTA({ onOpenModal }: CTAProps) {
  return (
    <section className="cta-section section">
      <div className="container">
        <div className="cta-inner reveal">
          <p className="label center">Próximo Passo</p>
          <div className="gold-divider" />
          <h2 className="section-title">
            Ficou interessado em elevar o nível dos seus&nbsp;investimentos?
          </h2>
          <p className="section-body">
            Faça parte do grupo VIP e tenha os maiores especialistas em leilões do Brasil ao seu lado.
          </p>
          <button className="btn-gold btn-gold-lg" onClick={onOpenModal}>
            QUERO MAIS DETALHES DA ASSESSORIA
            <span className="arrow">→</span>
          </button>
        </div>
      </div>
    </section>
  )
}
