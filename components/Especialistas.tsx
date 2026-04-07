import Image from 'next/image'

const tags = [
  'Leilões Judiciais',
  'Leilões Extrajudiciais',
  'Análise de Editais',
  'Segurança Jurídica',
  null,
  'Desocupação Ágil',
  'Análise de Viabilidade',
  'Arrematação Estratégica',
  'Curadoria de Ativos',
]

const metrics = [
  { num: '20', label: 'Especialistas ativos' },
  { num: '+5 anos', label: 'Experiência média do time' },
  { num: '100%', label: 'Foco em segurança jurídica' },
]

export default function Especialistas() {
  return (
    <section className="especialistas section">
      <div className="container">
        <div className="esp-inner reveal">
          <div className="esp-img-wrap">
            <Image
              src="/bgs/ESPECIALISTAS OTM.png"
              alt="Time de Especialistas Mundo Leilão"
              width={920}
              height={460}
              style={{ width: '70%', height: 'auto', margin: '0 auto', display: 'block' }}
              loading="lazy"
            />
          </div>
          <p className="label center">Time de Elite</p>
          <h2 className="section-title">
            20 especialistas dedicados ao seu&nbsp;investimento
          </h2>
          <p className="section-body" style={{ maxWidth: '600px', margin: '0 auto' }}>
            Cada especialista passou por um rigoroso processo de seleção. São profissionais com anos de experiência em leilões judiciais, extrajudiciais, análise de editais e processos de desocupação.
          </p>
          <div className="esp-tags">
            {tags.map((tag, i) =>
              tag === null ? (
                <span key={i} className="esp-tag-break" />
              ) : (
                <span key={i} className="esp-tag">{tag}</span>
              )
            )}
          </div>
          <div className="esp-metrics">
            {metrics.map((m, i) => (
              <div className="esp-metric" key={i}>
                <div className="esp-metric-num">{m.num}</div>
                <div className="esp-metric-label">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
