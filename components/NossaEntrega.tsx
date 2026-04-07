import Image from 'next/image'

export default function NossaEntrega() {
  return (
    <section className="entrega section">
      <div className="container">
        <div className="entrega-inner">
          <div className="entrega-img-wrap reveal">
            <Image
              src="/bgs/imagem-dobra-2.jpg"
              alt="Assessoria Premium Mundo Leilão"
              width={600}
              height={480}
              style={{ width: '100%', height: '400px', objectFit: 'cover' }}
              loading="lazy"
            />
            <div className="entrega-badge">
              <span className="badge-pill">✦ Assessoria Premium</span>
            </div>
          </div>
          <div className="reveal d2">
            <p className="label">Nossa Entrega</p>
            <h2 className="section-title">Inteligência, Estratégia e Arrematação</h2>
            <p className="section-body">
              1 ano de oportunidades filtradas e suporte estratégico para o seu capital. Tenha acesso a 12 meses de curadoria exclusiva, análise de viabilidade profunda e acompanhamento jurídico ponta a ponta. Não apenas encontramos o leilão; entregamos a estratégia para vencer.
            </p>
            <div className="entrega-features">
              <div className="feat-item">
                <div className="feat-check">✓</div>
                <div className="feat-text">
                  <strong>12 meses de curadoria exclusiva</strong>
                  Oportunidades filtradas e analisadas para o seu perfil de investimento.
                </div>
              </div>
              <div className="feat-item">
                <div className="feat-check">✓</div>
                <div className="feat-text">
                  <strong>Análise de viabilidade profunda</strong>
                  Cada ativo avaliado com critérios técnicos e de mercado rigorosos.
                </div>
              </div>
              <div className="feat-item">
                <div className="feat-check">✓</div>
                <div className="feat-text">
                  <strong>Acompanhamento jurídico ponta a ponta</strong>
                  Suporte completo desde o edital até a desocupação do imóvel.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
