'use client'

import { useEffect, useRef, useState } from 'react'

interface Stat {
  target: number
  prefix?: string
  suffix?: string
  label: string
}

const stats: Stat[] = [
  { target: 2000, prefix: '+', label: 'Leilões analisados criteriosamente por mês' },
  { target: 34485, prefix: '+', label: 'Leilões por mês no BuscaAii' },
  { target: 51, suffix: '%', label: 'De economia média gerada para nossos clientes' },
  { target: 20, label: 'Especialistas prontos para atuar no seu caso' },
  { target: 100, suffix: '%', label: 'De foco em segurança jurídica e desocupação ágil' },
]

function AnimatedNumber({ target, prefix = '', suffix = '' }: Omit<Stat, 'label'>) {
  const [value, setValue] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const animated = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true
          const dur = 1600
          const t0 = performance.now()
          const tick = (now: number) => {
            const p = Math.min((now - t0) / dur, 1)
            const e = 1 - Math.pow(1 - p, 3)
            setValue(Math.floor(e * target))
            if (p < 1) requestAnimationFrame(tick)
          }
          requestAnimationFrame(tick)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  return (
    <div className="stat-num" ref={ref}>
      {prefix}{value.toLocaleString('pt-BR')}{suffix}
    </div>
  )
}

export default function Numeros() {
  return (
    <section className="numeros section-sm">
      <div className="container">
        <div className="num-header reveal">
          <p className="label center">Resultados Reais</p>
          <h2 className="section-title">Números que provam o resultado</h2>
        </div>
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <div className={`stat-item reveal d${i + 1}`} key={i}>
              <AnimatedNumber target={stat.target} prefix={stat.prefix} suffix={stat.suffix} />
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
