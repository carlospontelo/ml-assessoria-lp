'use client'

import { useEffect, useRef, useState } from 'react'

interface FormularioProps {
  isOpen: boolean
  onClose: () => void
}

const TOTAL = 7

type FormData = {
  nome?: string
  email?: string
  tel?: string
  q4?: string
  q5?: string
  q6?: string
  q7?: string
}

function maskPhone(value: string): string {
  let v = value.replace(/\D/g, '').slice(0, 11)
  if (v.length > 6) v = '(' + v.slice(0, 2) + ') ' + v.slice(2, 7) + '-' + v.slice(7)
  else if (v.length > 2) v = '(' + v.slice(0, 2) + ') ' + v.slice(2)
  else if (v.length > 0) v = '(' + v
  return v
}

export default function FormularioStepByStep({ isOpen, onClose }: FormularioProps) {
  const [step, setStep] = useState(1)
  const [done, setDone] = useState(false)
  const [fd, setFd] = useState<FormData>({})
  const [selected, setSelected] = useState<Record<number, string>>({})
  const [errors, setErrors] = useState<Record<string, boolean>>({})
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) {
      setStep(1)
      setDone(false)
      setFd({})
      setSelected({})
      setErrors({})
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 120)
  }, [step, isOpen])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  function shake(field: string) {
    setErrors(prev => ({ ...prev, [field]: true }))
    setTimeout(() => setErrors(prev => ({ ...prev, [field]: false })), 600)
    inputRef.current?.focus()
  }

  function nextStep(from: number) {
    if (from === 1) {
      if (!fd.nome?.trim()) { shake('nome'); return }
    } else if (from === 2) {
      const v = fd.email?.trim() ?? ''
      if (!v || !v.includes('@')) { shake('email'); return }
    } else if (from === 3) {
      const v = fd.tel?.replace(/\D/g, '') ?? ''
      if (v.length < 10) { shake('tel'); return }
    }
    if (from < TOTAL) setStep(from + 1)
  }

  function pickOpt(stepNum: number, value: string) {
    setSelected(prev => ({ ...prev, [stepNum]: value }))
    setFd(prev => ({ ...prev, [`q${stepNum}`]: value }))
    if (stepNum < TOTAL) {
      setTimeout(() => setStep(stepNum + 1), 280)
    }
  }

  function submitForm() {
    console.log('Dados do formulário:', fd)
    setDone(true)
  }

  const progress = done ? 100 : (step / TOTAL) * 100
  const label = done ? 'Concluído!' : `Etapa ${step} de ${TOTAL}`

  const opts4 = [
    'Já acompanho há um bom tempo (há mais de 6 meses)',
    'Comecei acompanhar recentemente (até 6 meses)',
    'Acabei de conhecer',
  ]
  const opts5 = [
    'Sim, já comprei / sou aluno',
    'Nunca comprei, mas já pensei em adquirir',
    'Nunca comprei',
  ]
  const opts6 = ['Sim, utilizo cartão de crédito', 'Não utilizo cartão de crédito']
  const opts7 = ['Até R$ 4.000,00', 'De R$ 4.000,00 a R$ 7.000,00', 'De R$ 7.000,00 a R$ 10.000,00', 'Acima de R$ 10.000,00']

  return (
    <div
      className={`overlay${isOpen ? ' open' : ''}`}
      role="dialog"
      aria-modal="true"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="m-progress">
          <div className="m-bar" style={{ width: `${progress}%` }} />
        </div>

        <div className="m-head">
          <span className="m-step-label">{label}</span>
          <button className="m-close" onClick={onClose} aria-label="Fechar">✕</button>
        </div>

        {!done && (
          <div className="m-body">
            {/* Step 1 — Nome */}
            <div className={`m-step${step === 1 ? ' active' : ''}`}>
              <h3 className="m-question">Como você se chama?</h3>
              <p className="m-hint">Seu primeiro nome é suficiente.</p>
              <div className="form-group">
                <label className="form-label" htmlFor="fNome">Nome</label>
                <input
                  ref={step === 1 ? inputRef : undefined}
                  type="text"
                  className={`form-input${errors.nome ? ' err' : ''}`}
                  id="fNome"
                  placeholder="Digite seu nome"
                  autoComplete="given-name"
                  value={fd.nome ?? ''}
                  onChange={(e) => setFd(prev => ({ ...prev, nome: e.target.value }))}
                  onKeyDown={(e) => { if (e.key === 'Enter') nextStep(1) }}
                />
              </div>
              <div className="m-foot">
                <button className="btn-next" onClick={() => nextStep(1)}>Continuar <span className="arrow">→</span></button>
              </div>
            </div>

            {/* Step 2 — Email */}
            <div className={`m-step${step === 2 ? ' active' : ''}`}>
              <h3 className="m-question">Qual o seu melhor e-mail?</h3>
              <p className="m-hint">Você receberá informações importantes aqui.</p>
              <div className="form-group">
                <label className="form-label" htmlFor="fEmail">E-mail</label>
                <input
                  ref={step === 2 ? inputRef : undefined}
                  type="email"
                  className={`form-input${errors.email ? ' err' : ''}`}
                  id="fEmail"
                  placeholder="seu@email.com"
                  autoComplete="email"
                  value={fd.email ?? ''}
                  onChange={(e) => setFd(prev => ({ ...prev, email: e.target.value }))}
                  onKeyDown={(e) => { if (e.key === 'Enter') nextStep(2) }}
                />
              </div>
              <div className="m-foot">
                <button className="btn-back" onClick={() => setStep(1)}>← Voltar</button>
                <button className="btn-next" onClick={() => nextStep(2)}>Continuar <span className="arrow">→</span></button>
              </div>
            </div>

            {/* Step 3 — Celular */}
            <div className={`m-step${step === 3 ? ' active' : ''}`}>
              <h3 className="m-question">E o seu celular?</h3>
              <p className="m-hint">Somente para contato via WhatsApp.</p>
              <div className="form-group">
                <label className="form-label" htmlFor="fTel">Celular / WhatsApp</label>
                <input
                  ref={step === 3 ? inputRef : undefined}
                  type="tel"
                  className={`form-input${errors.tel ? ' err' : ''}`}
                  id="fTel"
                  placeholder="(00) 00000-0000"
                  autoComplete="tel"
                  inputMode="tel"
                  value={fd.tel ?? ''}
                  onChange={(e) => setFd(prev => ({ ...prev, tel: maskPhone(e.target.value) }))}
                  onKeyDown={(e) => { if (e.key === 'Enter') nextStep(3) }}
                />
              </div>
              <div className="m-foot">
                <button className="btn-back" onClick={() => setStep(2)}>← Voltar</button>
                <button className="btn-next" onClick={() => nextStep(3)}>Continuar <span className="arrow">→</span></button>
              </div>
            </div>

            {/* Step 4 — Tempo acompanhando */}
            <div className={`m-step${step === 4 ? ' active' : ''}`}>
              <h3 className="m-question">Há quanto tempo você nos acompanha nas redes sociais?</h3>
              <p className="m-hint">Toque em uma opção para continuar.</p>
              <div className="options">
                {opts4.map((opt) => (
                  <button
                    key={opt}
                    className={`opt${selected[4] === opt ? ' selected' : ''}`}
                    onClick={() => pickOpt(4, opt)}
                  >
                    <span className="opt-radio" />
                    {opt}
                  </button>
                ))}
              </div>
              <div className="m-foot">
                <button className="btn-back" onClick={() => setStep(3)}>← Voltar</button>
                <button className="btn-next" onClick={() => nextStep(4)} disabled={!selected[4]}>
                  Continuar <span className="arrow">→</span>
                </button>
              </div>
            </div>

            {/* Step 5 — Já cliente? */}
            <div className={`m-step${step === 5 ? ' active' : ''}`}>
              <h3 className="m-question">Você já é cliente ou aluno nosso de algum produto?</h3>
              <p className="m-hint">Toque em uma opção para continuar.</p>
              <div className="options">
                {opts5.map((opt) => (
                  <button
                    key={opt}
                    className={`opt${selected[5] === opt ? ' selected' : ''}`}
                    onClick={() => pickOpt(5, opt)}
                  >
                    <span className="opt-radio" />
                    {opt}
                  </button>
                ))}
              </div>
              <div className="m-foot">
                <button className="btn-back" onClick={() => setStep(4)}>← Voltar</button>
                <button className="btn-next" onClick={() => nextStep(5)} disabled={!selected[5]}>
                  Continuar <span className="arrow">→</span>
                </button>
              </div>
            </div>

            {/* Step 6 — Cartão */}
            <div className={`m-step${step === 6 ? ' active' : ''}`}>
              <h3 className="m-question">Você costuma utilizar cartão de crédito?</h3>
              <p className="m-hint">Toque em uma opção para continuar.</p>
              <div className="options">
                {opts6.map((opt) => (
                  <button
                    key={opt}
                    className={`opt${selected[6] === opt ? ' selected' : ''}`}
                    onClick={() => pickOpt(6, opt)}
                  >
                    <span className="opt-radio" />
                    {opt}
                  </button>
                ))}
              </div>
              <div className="m-foot">
                <button className="btn-back" onClick={() => setStep(5)}>← Voltar</button>
                <button className="btn-next" onClick={() => nextStep(6)} disabled={!selected[6]}>
                  Continuar <span className="arrow">→</span>
                </button>
              </div>
            </div>

            {/* Step 7 — Renda */}
            <div className={`m-step${step === 7 ? ' active' : ''}`}>
              <h3 className="m-question">Qual a sua renda mensal atualmente?</h3>
              <p className="m-hint">Informação sigilosa — nos ajuda a oferecer a melhor solução.</p>
              <div className="options">
                {opts7.map((opt) => (
                  <button
                    key={opt}
                    className={`opt${selected[7] === opt ? ' selected' : ''}`}
                    onClick={() => setSelected(prev => ({ ...prev, 7: opt }))}
                  >
                    <span className="opt-radio" />
                    {opt}
                  </button>
                ))}
              </div>
              <div className="m-foot">
                <button className="btn-back" onClick={() => setStep(6)}>← Voltar</button>
                <button className="btn-next" onClick={submitForm} disabled={!selected[7]}>
                  Enviar ✓
                </button>
              </div>
            </div>
          </div>
        )}

        {done && (
          <div className="m-success active">
            <div className="success-ring">✓</div>
            <h3 className="success-title">Solicitação recebida!</h3>
            <p className="success-sub">
              Em breve nossa equipe entrará em contato com você pelo WhatsApp. Prepare-se para dar o próximo passo nos seus investimentos.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
