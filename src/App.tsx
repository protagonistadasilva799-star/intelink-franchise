import { useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

const currentYear = new Date().getFullYear()

const steps = [
  {
    number: '01',
    title: 'Converse com a equipe',
    text: 'Entenda o modelo, a região de atuação e todos os requisitos da operação.',
  },
  {
    number: '02',
    title: 'Valide sua cidade',
    text: 'Nossa equipe avalia o potencial de mercado e a melhor estratégia local.',
  },
  {
    number: '03',
    title: 'Participe da implementação',
    text: 'Receba treinamento, suporte comercial e ferramentas para começar.',
  },
  {
    number: '04',
    title: 'Inaugure sua unidade',
    text: 'Abra com uma operação padronizada e acompanhamento contínuo da central.',
  },
]

const benefits = [
  {
    icon: 'network',
    title: 'Modelo validado',
    text: 'Processos, materiais e orientações criados para simplificar sua operação.',
  },
  {
    icon: 'training',
    title: 'Treinamento completo',
    text: 'Preparação inicial e capacitação contínua para você e sua equipe.',
  },
  {
    icon: 'support',
    title: 'Suporte próximo',
    text: 'Acompanhamento comercial, técnico e operacional no dia a dia.',
  },
]

function Icon({ name }: { name: string }) {
  if (name === 'arrow') {
    return (
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="M4 10h11M11 6l4 4-4 4" />
      </svg>
    )
  }
  if (name === 'network') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="8.5" y="14" width="7" height="7" rx="2" />
        <path d="M6.5 10v2.5h11V10M12 12.5V14" />
      </svg>
    )
  }
  if (name === 'training') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 9.5 12 5l9 4.5-9 4.5-9-4.5Z" />
        <path d="M7 11.5V16c3 2.5 7 2.5 10 0v-4.5M21 10v6" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 13.5A8 8 0 0 1 20 13.5v3a3 3 0 0 1-3 3h-2" />
      <path d="M8 19.5H6a2 2 0 0 1-2-2v-4M4 13.5H3v-2h3v2M20 13.5h1v-2h-3v2M15 19.5h2" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <main>
      <nav className="nav" aria-label="Navegação principal">
        <button className="brand" onClick={() => scrollTo('inicio')} aria-label="Voltar ao início">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
          </span>
          <span>INTELINK</span>
        </button>

        <button
          className={`menu-button ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
        </button>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <button onClick={() => scrollTo('modelo')}>O modelo</button>
          <button onClick={() => scrollTo('como-funciona')}>Como funciona</button>
          <button onClick={() => scrollTo('vantagens')}>Vantagens</button>
          <button className="nav-cta" onClick={() => scrollTo('contato')}>Quero ser franqueado</button>
        </div>
      </nav>

      <section className="hero" id="inicio">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-content">
          <p className="eyebrow"><span /> Nova unidade Intelink</p>
          <h1>Conecte pessoas.<br /><em>Construa seu negócio.</em></h1>
          <p className="hero-lead">
            Uma oportunidade para empreender com uma operação estruturada,
            suporte próximo e uma marca preparada para crescer.
          </p>
          <button className="primary-button" onClick={() => scrollTo('contato')}>
            Quero abrir uma franquia
            <Icon name="arrow" />
          </button>
        </div>

        <div className="hero-panel" aria-label="Indicadores do projeto">
          <div className="panel-top">
            <span>EXPANSÃO</span>
            <span className="live-dot">INICIANDO</span>
          </div>
          <div className="connection-visual" aria-hidden="true">
            <span className="orbit orbit-one" />
            <span className="orbit orbit-two" />
            <span className="node node-one" />
            <span className="node node-two" />
            <span className="node node-three" />
            <span className="core"><i /></span>
          </div>
          <div className="panel-metrics">
            <div><strong>1</strong><span>Marca</span></div>
            <div><strong>4</strong><span>Etapas</span></div>
            <div><strong>∞</strong><span>Conexões</span></div>
          </div>
        </div>
      </section>

      <section className="intro" id="modelo">
        <div className="section-heading">
          <p className="eyebrow dark"><span /> O modelo</p>
          <h2>Negócio local.<br />Estrutura nacional.</h2>
        </div>
        <div className="intro-copy">
          <p>
            A franquia Intelink combina presença regional com processos padronizados,
            oferecendo uma base sólida para o empreendedor desenvolver sua unidade.
          </p>
          <div className="intro-tags">
            <span>Operação</span>
            <span>Marketing</span>
            <span>Suporte</span>
          </div>
        </div>
      </section>

      <section className="steps-section" id="como-funciona">
        <div className="steps-header">
          <p className="eyebrow"><span /> Jornada do franqueado</p>
          <h2>Do primeiro contato<br />à abertura.</h2>
        </div>
        <div className="steps-list">
          {steps.map((step) => (
            <article className="step" key={step.number}>
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="benefits" id="vantagens">
        <div className="section-heading">
          <p className="eyebrow dark"><span /> Por que a Intelink</p>
          <h2>Empreenda com<br />um caminho claro.</h2>
        </div>
        <div className="benefit-grid">
          {benefits.map((benefit) => (
            <article className="benefit-card" key={benefit.title}>
              <div className="benefit-icon"><Icon name={benefit.icon} /></div>
              <h3>{benefit.title}</h3>
              <p>{benefit.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact" id="contato">
        <div className="contact-copy">
          <p className="eyebrow"><span /> Próximo passo</p>
          <h2>Sua unidade começa<br />com uma conversa.</h2>
          <p>Preencha seus dados e nossa equipe entrará em contato para apresentar a oportunidade.</p>
        </div>

        {submitted ? (
          <div className="success" role="status">
            <span className="success-icon">✓</span>
            <h3>Recebemos seu interesse.</h3>
            <p>A equipe Intelink entrará em contato em breve.</p>
            <button onClick={() => setSubmitted(false)}>Enviar outra mensagem</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <label>
              Nome completo
              <input name="name" type="text" placeholder="Seu nome" required />
            </label>
            <label>
              E-mail
              <input name="email" type="email" placeholder="voce@empresa.com" required />
            </label>
            <label>
              WhatsApp
              <input name="phone" type="tel" placeholder="(00) 00000-0000" required />
            </label>
            <label>
              Cidade de interesse
              <input name="city" type="text" placeholder="Sua cidade" required />
            </label>
            <label className="full-field">
              Faixa de investimento
              <select name="investment" defaultValue="" required>
                <option value="" disabled>Selecione uma faixa</option>
                <option>Até R$ 100 mil</option>
                <option>R$ 100 mil a R$ 250 mil</option>
                <option>R$ 250 mil a R$ 500 mil</option>
                <option>Acima de R$ 500 mil</option>
              </select>
            </label>
            <button className="submit-button" type="submit">
              Solicitar contato
              <Icon name="arrow" />
            </button>
          </form>
        )}
      </section>

      <footer>
        <button className="brand footer-brand" onClick={() => scrollTo('inicio')}>
          <span className="brand-mark" aria-hidden="true"><i /><i /></span>
          <span>INTELINK</span>
        </button>
        <p>Nova unidade • {currentYear}</p>
      </footer>
    </main>
  )
}

export default App
