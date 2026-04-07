const items = [
  { bold: '+2.000', text: 'Leilões analisados por mês' },
  { bold: '20', text: 'Especialistas dedicados' },
  { bold: '100%', text: 'Segurança jurídica' },
  { bold: '51%', text: 'Economia média para clientes' },
  { bold: '+34.485', text: 'Leilões por mês no BuscaAii' },
  { bold: '1 ano', text: 'de suporte estratégico' },
]

export default function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {[...items, ...items].map((item, i) => (
          <div className="ticker-item" key={i}>
            <strong>{item.bold}</strong> {item.text}
            <span className="ticker-sep" />
          </div>
        ))}
      </div>
    </div>
  )
}
