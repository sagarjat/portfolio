import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowUp, ArrowUpRight, Check, Copy, Mail, Menu, Plus, X } from 'lucide-react'
import { FaAws } from 'react-icons/fa'
import { SiDocker, SiGooglecloud, SiKubernetes, SiTerraform } from 'react-icons/si'
import { VscAzure } from 'react-icons/vsc'
import { credentials, projects, services } from './content'
import '@fontsource-variable/inter/index.css'
import './style.css'

const navigation = ['Home', 'Services', 'Work', 'About']

function Brand() {
  return <a className="brand" href="#home">
    <img alt="" src="./mark.svg" width="36" height="40" /> Sagar Choudhary
  </a>
}

function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const toggle = useRef(null)
  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section')]
    function update() {
      const current = sections.filter(s => s.getBoundingClientRect().top <= 155).pop()
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setActive(atEnd ? 'contact' : current?.id ?? 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  useEffect(() => {
    if (!open) return
    const close = event => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current.focus()
      } else if (!event.target.closest('header')) setOpen(false)
    }
    document.addEventListener('keydown', close)
    document.addEventListener('pointerdown', close)
    document.addEventListener('focusin', close)
    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('focusin', close)
    }
  }, [open])
  return <header onClick={event => { if (event.target.closest('a')) setOpen(false) }}>
    <div className="wrap topbar">
      <Brand />
      <nav id="navigation" aria-label="Main" className={open ? 'open' : ''}>
        {navigation.map(item => <a key={item} href={'#' + item.toLowerCase()}
          aria-current={active === item.toLowerCase() ? 'location' : undefined}>{item}</a>)}
      </nav>
      <a className="button talk" href="#contact">Let’s talk <ArrowUpRight /></a>
      <button ref={toggle} className="mobile" onClick={() => setOpen(!open)}
        aria-expanded={open} aria-controls="navigation" aria-label={open ? 'Close menu' : 'Open menu'}>
        {open ? <X /> : <Menu />}
      </button>
    </div>
  </header>
}

function Hero({ start }) {
  return <>
    <section id="home" aria-labelledby="hero-title">
      <div className="wrap hero">
        <img className="art" alt="" fetchPriority="high" src="./cloud-stack.webp" width="1536" height="1024" />
        <div className="intro">
          <div className="status"><span />Available for freelance work</div>
          <h1 id="hero-title">DevOps &amp; Cloud<br /><span>Architect.</span></h1>
          <p>I’m <strong>Sagar Choudhary</strong>, a DevOps architect with <strong>8+ years</strong> of experience helping teams ship faster, cut cloud costs, and keep production running.</p>
          <div className="actions">
            <button className="button primary" onClick={start}>Start a project <ArrowUpRight /></button>
            <a href="#work" className="button">View my work <ArrowDown /></a>
          </div>
        </div>
      </div>
    </section>
    <div className="stack">
      <ul className="wrap technologies" aria-label="Core technologies">
        <li className="aws"><FaAws aria-label="AWS" role="img" /></li>
        <li><VscAzure /><span>Azure</span></li>
        <li className="google"><SiGooglecloud /><span>Google Cloud</span></li>
        <li className="kube"><SiKubernetes /><span>Kubernetes</span></li>
        <li className="terra"><SiTerraform /><span>Terraform</span></li>
        <li className="docker"><SiDocker /><span>docker</span></li>
      </ul>
    </div>
  </>
}

function Tags({ items }) {
  return <ul className="tags">{items.map(tool => <li key={tool}>{tool}</li>)}</ul>
}

function Services({ start }) {
  return <section id="services" className="wrap block">
    <p className="eyebrow">Services</p>
    <h2>How I can help</h2>
    <div className="services">
      {services.map(({ title, icon: Icon, description, tools }) => <article key={title}>
        <Icon className="service-icon" strokeWidth={1.65} size={34} />
        <h3>{title}</h3>
        <p>{description}</p>
        <Tags items={tools} />
        <button className="link" onClick={() => start(title)} aria-label={'Discuss ' + title}>Discuss a project <ArrowUpRight /></button>
      </article>)}
    </div>
  </section>
}

function Work() {
  return <section id="work" className="wrap block">
    <p className="eyebrow">Selected work</p>
    <h2>Projects in production</h2>
    <p className="context">A selection of projects I’ve delivered as Technical Architect at In Time Tec.</p>
    {projects.map(({ client, title, category, icon: Icon, problem, work, outcome, tools }) =>
      <details key={client}>
        <summary>
          <span className="project-icon"><Icon strokeWidth={1.65} /></span>
          <span className="project-title"><small>{client}</small>{title}</span>
          <span className="category">{category}</span>
          <Plus className="plus" />
        </summary>
        <div className="story">
          <div><h3>Challenge</h3><p>{problem}</p></div>
          <div><h3>My approach</h3><p>{work}</p></div>
          <div><h3>Result</h3><p>{outcome}</p></div>
          <Tags items={tools} />
        </div>
      </details>)}
  </section>
}

function About() {
  return <section id="about" className="wrap block about">
    <div>
      <p className="eyebrow">About me</p>
      <h2>Hi, I’m Sagar.</h2>
      <p>I started out building software for usability testing and inventory management. After moving a platform from on-premises servers to AWS, I made infrastructure and deployment automation my focus.</p>
      <p>Since 2020, I’ve worked as a Technical Architect at In Time Tec. I bring a developer’s perspective to infrastructure, from how a new engineer sets up a project to how the team handles a failed release.</p>
    </div>
    <div className="credentials">
      <h3>Certifications earned</h3>
      {credentials.map(([issuer, name, year]) =>
        <div key={name}><div><small>{issuer}</small>{name}</div><time>{year}</time></div>)}
    </div>
  </section>
}

// Discourages simple crawlers. A public browser can still recover the address.
// The Gmail tag lets the owner identify inquiries originating from this site.
function portfolioAddress() {
  return atob('c2FnYXJqYXQ0MTIx') + '+portfolio' + atob('QGdtYWlsLmNvbQ==')
}

function Email() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState('')
  useEffect(() => {
    if (!email) return
    const timer = setTimeout(() => { setEmail(''); setState('') }, 60000)
    return () => clearTimeout(timer)
  }, [email])
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setState('Email copied')
    } catch { setState('Select the address to copy it') }
  }
  if (!email) return <button className="show-email" type="button"
    onClick={event => { if (event.nativeEvent.isTrusted) setEmail(portfolioAddress()) }}>
    <Mail /> Show email address
  </button>
  return <div className="email">
    <span className="address">{email}</span>
    <button type="button" aria-label="Copy email address" onClick={copy} title="Copy email">
      {state === 'Email copied' ? <Check /> : <Copy />}
    </button>
    <span role="status">{state}</span>
  </div>
}

function Inquiry({ dialog, service }) {
  const [topic, setTopic] = useState(service.topic)
  const [visible, setVisible] = useState(false)
  const [brief, setBrief] = useState('')
  useEffect(() => setTopic(service.topic), [service])
  function draft(event) {
    if (!event.nativeEvent.isTrusted) return
    const subject = encodeURIComponent('Project inquiry · ' + topic)
    const body = encodeURIComponent('Hi Sagar,\n\n' + brief.trim().toWellFormed() + '\n\nThanks!')
    window.location.href = 'mailto:' + portfolioAddress() + '?subject=' + subject + '&body=' + body
  }
  return <dialog ref={dialog} onClose={() => { setBrief(''); setVisible(false) }} onFocusCapture={() => setVisible(true)} aria-labelledby="form-title"
    onClick={e => { if (e.target === dialog.current) dialog.current.close() }}>
    <div className="inquiry">
      <button className="close" type="button" aria-label="Close" onClick={() => dialog.current.close()}><X /></button>
      <p className="eyebrow">Get in touch</p>
      <h2 id="form-title">Start a project</h2>
      <label htmlFor="topic">What do you need help with?</label>
      <select id="topic" value={topic} onChange={event => setTopic(event.target.value)}>
        {services.map(s => <option key={s.title}>{s.title}</option>)}
        <option>General consultation</option>
      </select>
      <label htmlFor="brief">Project details</label>
      <textarea id="brief" placeholder="Tell me about your current setup, what you want to change, and your timeline." rows="5" maxLength={600}
        value={brief} onChange={event => setBrief(event.target.value)} />
      <button className="button primary" type="button" onClick={draft}>
        Open email draft <Mail />
      </button>
      <p className="hint">Review and send in your email app. Leave out passwords and access keys.</p>
      {visible && <Email />}
    </div>
  </dialog>
}

function App() {
  const dialog = useRef(null)
  const [service, setService] = useState({ topic: 'General consultation' })
  function start(topic = 'General consultation') {
    setService({ topic })
    dialog.current.showModal()
  }
  return <>
    <Header />
    <main>
      <Hero start={() => start()} />
      <Services start={start} />
      <Work />
      <About />
      <section id="contact" className="contact">
        <div className="wrap block">
          <p className="eyebrow">Contact</p>
          <h2>Let’s talk about your project.</h2>
          <div className="actions">
            <button className="button primary" onClick={() => start()}>Start a project <ArrowUpRight /></button>
            <Email />
          </div>
        </div>
      </section>
    </main>
    <footer className="wrap">
      <span>© {new Date().getFullYear()} Sagar Choudhary</span>
      <a href="#home">Back to top <ArrowUp /></a>
    </footer>
    <Inquiry dialog={dialog} service={service} />
  </>
}

createRoot(document.getElementById('root')).render(<App />)
