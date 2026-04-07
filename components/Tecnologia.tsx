'use client'

import { useState } from 'react'
import Image from 'next/image'

const VIDEO_ID = 'hlgWtILTxB0'

export default function Tecnologia() {
  const [playing, setPlaying] = useState(false)

  return (
    <section className="tecnologia section">
      <div className="container">
        <div className="tec-inner">
          <div className="tec-text reveal">
            <p className="label">Inovação</p>
            <h2 className="section-title">
              O Encontro da Tecnologia com&nbsp;a&nbsp;Experiência
            </h2>
            <p className="section-body">
              Assim como grandes parcerias revolucionam mercados, a Mundo Leilão une análise de dados avançada com a experiência prática de quem está no chão da praça todos os dias.
            </p>
            <p className="section-body">
              Agora, essa união vai além. Com o <strong>BUSCAAII</strong>, o único software do Brasil que concentra todos os leilões em um só lugar, você deixa de depender de múltiplas fontes e passa a ter uma visão completa do mercado na palma da sua mão, com agilidade, clareza e precisão.
            </p>
            <p className="section-body">
              Não é apenas tecnologia. É tecnologia guiada por quem vive o leilão na prática. Nossa missão é simples: eliminar a complexidade e entregar apenas o que importa, as melhores oportunidades, com inteligência e previsibilidade.
            </p>
          </div>
          <div className="tec-img-wrap reveal d2">
            <div className="tec-glow" />
            {playing ? (
              <iframe
                src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
                className="vid-iframe"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title="Tecnologia BuscaAii — Mundo Leilão"
              />
            ) : (
              <div
                className="vid-thumb"
                onClick={() => setPlaying(true)}
                role="button"
                aria-label="Reproduzir vídeo"
              >
                <Image
                  src={`https://img.youtube.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
                  alt="Tecnologia BuscaAii — assista ao vídeo"
                  fill
                  style={{ objectFit: 'cover', filter: 'brightness(0.85)' }}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="vid-play" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
