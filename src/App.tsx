import { useMemo, useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Award, BriefcaseBusiness, CheckCircle2,
  ChevronDown, Cloud, Code2, Cpu, ExternalLink, Github, Globe2, GraduationCap,
  Linkedin, LockKeyhole, Mail, Menu, Network, Phone, ShieldCheck, Sparkles,
  Workflow, X, Zap
} from 'lucide-react'
import { projects, services, expertise, career, socialLinks } from './data'
import { submitEnquiry } from './lib/enquiry'

const fade = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }

function SectionHeading({ eyebrow, title, subtitle, light = false }: { eyebrow: string; title: string; subtitle?: string; light?: boolean }) {
  return <motion.div variants={fade} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .25 }} transition={{ duration: .55 }} className="section-heading">
    <span className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{eyebrow}</span>
    <h2>{title}</h2>
    {subtitle && <p>{subtitle}</p>}
  </motion.div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeProject, setActiveProject] = useState<string | null>(null)
  const [formState, setFormState] = useState<'idle'|'loading'|'success'|'error'>('idle')
  const [formMessage, setFormMessage] = useState('')
  const selectedProject = useMemo(() => projects.find(p => p.id === activeProject), [activeProject])

  const closeMenu = () => setMenuOpen(false)
  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const payload = {
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      phone: String(data.get('phone') || '').trim(),
      type: String(data.get('type') || ''),
      message: String(data.get('message') || '').trim(),
    }
    if (payload.name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) || payload.message.length < 10) {
      setFormState('error'); setFormMessage('Please enter a valid name, email address and message (at least 10 characters).'); return
    }
    setFormState('loading')
    try {
      const result = await submitEnquiry(payload)
      setFormState('success'); setFormMessage(result); form.reset()
    } catch {
      setFormState('error'); setFormMessage('We could not submit your enquiry. Please try again or use the email link below.')
    }
  }

  const navItems = ['Home','About Me','Career','Expertise','Projects','Digital Solutions','Contact']
  return <div className="site-shell">
    <header className="site-header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">SG<span>.</span></span><span className="brand-copy">SUBHADIP GHOSH<small>TECHNOLOGY & DIGITAL SOLUTIONS</small></span></a>
      <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>
        {navItems.map((item,i)=><a key={item} href={['#home','#about','#career','#expertise','#projects','#solutions','#contact'][i]} onClick={closeMenu}>{item}</a>)}
      </nav>
      <a className="header-cta" href="#contact">Let's Talk <ArrowUpRight size={15}/></a>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-grid"></div><div className="hero-orbit orbit-one"></div><div className="hero-orbit orbit-two"></div>
        <div className="hero-content">
          <motion.div initial="hidden" animate="visible" variants={fade} transition={{duration:.6}} className="hero-copy">
            <div className="availability"><span></span> TECHNOLOGY LEADERSHIP · CYBERSECURITY · AI</div>
            <p className="hero-kicker">EXECUTIVE PORTFOLIO / 2026</p>
            <h1>Technology<br/><em>Leadership.</em><br/>Digital Innovation.</h1>
            <p className="hero-subtitle">Building Secure Technology Ecosystems and Intelligent Digital Experiences.</p>
            <p className="hero-description">With 19+ years of IT experience, I bring together technology leadership, infrastructure management, cybersecurity and AI-powered digital innovation to create meaningful business outcomes.</p>
            <div className="hero-actions"><a className="button button-primary" href="#career">Explore My Professional Journey <ArrowRight size={17}/></a><a className="button button-ghost" href="#solutions">Explore My Digital Solutions <ArrowUpRight size={17}/></a></div>
            <div className="hero-meta"><span><ShieldCheck size={16}/> Security-minded leadership</span><span><Sparkles size={16}/> Practical AI innovation</span></div>
          </motion.div>
          <motion.div className="hero-portrait-wrap" initial={{opacity:0, x:35}} animate={{opacity:1,x:0}} transition={{duration:.8, delay:.15}}>
            <div className="portrait-frame"><img src="/images/subhadip-ghosh.webp" alt="Subhadip Ghosh in a navy blazer and white shirt" fetchPriority="high"/></div>
            <div className="portrait-label"><span className="label-line"></span><div><strong>SUBHADIP GHOSH</strong><small>TECHNOLOGY LEADER & BUILDER</small></div></div>
            <div className="floating-chip chip-top"><LockKeyhole size={15}/> Secure by design</div>
            <div className="floating-chip chip-bottom"><Network size={15}/> Connected thinking</div>
          </motion.div>
        </div>
        <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={16}/></a>
        <div className="hero-index">01 <span>/</span> 08</div>
      </section>

      <section className="intro-strip"><div className="intro-stat"><strong>19+</strong><span>Years in IT</span></div><div className="intro-divider"></div><div className="intro-stat"><strong>04</strong><span>Leadership pillars</span></div><div className="intro-divider"></div><div className="intro-stat"><strong>AI</strong><span>Innovation mindset</span></div><div className="intro-note">Technology that works<br/>for people and business.</div></section>

      <section className="section about-section" id="about"><div className="section-wrap about-layout">
        <div><SectionHeading eyebrow="01 / THE PERSON BEHIND THE TECHNOLOGY" title="Connecting technology, security & business." subtitle="An executive perspective, backed by hands-on delivery."/>
          <p className="body-lead">I am a technology professional focused on building dependable IT environments, strengthening cyber resilience and translating emerging technology into practical business value.</p>
          <p className="body-copy">Across 19+ years in IT, my work has brought together infrastructure leadership, security management, cloud technologies and digital transformation. I value clear governance, resilient operations and solutions that make technology simpler, safer and more useful.</p>
          <p className="body-copy">Alongside my corporate technology journey, I build digital experiences and AI-enabled applications through Subhadip Digital Solutions — helping businesses strengthen their digital presence and streamline the way they work.</p>
          <a className="text-link" href="#career">Explore my journey <ArrowUpRight size={16}/></a>
        </div>
        <div className="about-visual"><div className="about-card-main"><div className="about-icon"><Cpu size={26}/></div><span>MY WORKING PRINCIPLE</span><h3>Technology should create confidence — not complexity.</h3><p>Secure foundations. Thoughtful innovation. Measurable outcomes.</p></div><div className="about-card-small"><span>FOCUS</span><strong>People × Process × Technology</strong><div className="focus-bars"><i/><i/><i/></div></div><div className="about-ring"><div>SG</div></div></div>
      </div></section>

      <section className="career-section" id="career"><div className="section-wrap"><SectionHeading eyebrow="02 / PROFESSIONAL JOURNEY" title="Leadership grounded in execution." subtitle="A career built around reliable operations, secure infrastructure and technology transformation." light/>
        <div className="timeline">
          {career.map((item,i)=><motion.div key={item.role} className="timeline-item" initial={{opacity:0,x:-16}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*.12}}><div className="timeline-marker">{i===0?<BriefcaseBusiness size={17}/>:<ChevronDown size={17}/>}</div><div className="timeline-card"><div className="timeline-date">{item.period}</div><h3>{item.role}</h3><p className="timeline-company">{item.company}</p><p>{item.description}</p>{item.tags && <div className="tag-row">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div>}</div></motion.div>)}
        </div>
        <p className="timeline-note">Earlier career history will be added when verified employment details are available.</p>
      </div></section>

      <section className="section expertise-section" id="expertise"><div className="section-wrap"><SectionHeading eyebrow="03 / CAPABILITY FRAMEWORK" title="Expertise with an enterprise lens." subtitle="A connected view of the disciplines required to run, secure and evolve modern technology environments."/>
        <div className="expertise-grid">{expertise.map((item,i)=><motion.article className="expertise-card" key={item.title} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><div className="expertise-card-top"><span>0{i+1}</span>{item.icon==='leadership'?<BriefcaseBusiness/>:item.icon==='security'?<ShieldCheck/>:item.icon==='cloud'?<Cloud/>:<Workflow/>}</div><h3>{item.title}</h3><p>{item.description}</p><div className="skill-list">{item.skills.map(skill=><span key={skill}>{skill}</span>)}</div></motion.article>)}</div>
      </div></section>

      <section className="credential-band"><div className="section-wrap credential-wrap"><div><span className="eyebrow eyebrow-light">04 / CREDENTIALS</span><h2>Knowledge. Discipline.<br/><em>Continuous growth.</em></h2></div><div className="credential-list"><div><Award/><span><strong>CISM</strong><small>Certified Information Security Manager</small></span></div><div><ShieldCheck/><span><strong>AWS Certified Security – Specialty</strong><small>Certification held · current validity to be verified</small></span></div><div><GraduationCap/><span><strong>Master's Degree</strong><small>Postgraduate education</small></span></div></div></div></section>

      <section className="section projects-section" id="projects"><div className="section-wrap"><SectionHeading eyebrow="05 / SELECTED WORK" title="Ideas turned into working experiences." subtitle="A selection of AI, cybersecurity and digital platforms — from hackathon builds to business prototypes."/>
        <div className="project-grid">{projects.map((project,i)=><motion.article className="project-card" key={project.id} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.07}}><button className="project-visual" onClick={()=>setActiveProject(project.id)} aria-label={`View ${project.title} details`}><div className={`project-art art-${project.art}`}><div className="art-orb"></div><span className="art-number">0{i+1}</span><div className="art-icon">{project.icon==='shield'?<ShieldCheck/>:project.icon==='heart'?<CheckCircle2/>:project.icon==='chart'?<Network/>:project.icon==='book'?<GraduationCap/>:project.icon==='factory'?<Code2/>:<Workflow/>}</div><strong>{project.title}</strong><small>{project.category}</small></div><span className="view-project">VIEW PROJECT <ArrowUpRight size={14}/></span></button><div className="project-info"><div className="project-type">{project.status}</div><h3>{project.title}</h3><p>{project.summary}</p><div className="project-stack">{project.stack.map(t=><span key={t}>{t}</span>)}</div><div className="project-actions"><button onClick={()=>setActiveProject(project.id)}>Project details <ArrowRight size={15}/></button>{project.url && <a href={project.url} target="_blank" rel="noreferrer">Live experience <ExternalLink size={14}/></a>}</div></div></motion.article>)}</div>
      </div></section>

      <section className="solutions-section" id="solutions"><div className="section-wrap"><div className="solutions-top"><div><SectionHeading eyebrow="06 / SUBHADIP DIGITAL SOLUTIONS" title="A stronger digital presence starts with the right partner." subtitle="Design, development and intelligent automation for businesses ready to move forward." light/></div><div className="solutions-brand"><span>SG</span><strong>SUBHADIP<br/>DIGITAL SOLUTIONS</strong></div></div>
        <div className="service-grid">{services.map((service,i)=><motion.article key={service.title} className="service-card" initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.05}}><div className="service-count">0{i+1}</div><div className="service-icon">{service.icon==='globe'?<Globe2/>:service.icon==='code'?<Code2/>:service.icon==='store'?<BriefcaseBusiness/>:service.icon==='cpu'?<Cpu/>:service.icon==='workflow'?<Workflow/>:service.icon==='book'?<GraduationCap/>:<Zap/>}</div><h3>{service.title}</h3><p>{service.description}</p><a href="#contact">Discuss this service <ArrowUpRight size={14}/></a></motion.article>)}</div>
        <div className="industry-row"><span>INDUSTRIES</span>{['Healthcare','Education','Hospitality','Manufacturing','Professional Services'].map(x=><b key={x}>{x}</b>)}</div>
      </div></section>

      <section className="conversion-section"><div className="conversion-grid"></div><div className="section-wrap conversion-content"><span className="eyebrow eyebrow-light">BUILD WHAT'S NEXT</span><h2>Your Business. Your Website.<br/><em>Your Digital Growth.</em></h2><p>Let's create a secure, thoughtful digital experience that moves your business forward.</p><a href="#contact" className="button button-primary">Let's Build Your Digital Presence <ArrowUpRight size={17}/></a></div></section>

      <section className="section contact-section" id="contact"><div className="section-wrap contact-layout"><div className="contact-copy"><SectionHeading eyebrow="07 / START A CONVERSATION" title="Good technology begins with a conversation." subtitle="Choose the path that best describes what you'd like to discuss."/><div className="contact-paths"><a href="#contact-form" onClick={()=>document.querySelector<HTMLSelectElement>('#enquiry-type')?.setAttribute('value','Career enquiry')}><span><BriefcaseBusiness/></span><div><strong>Career enquiries</strong><small>Recruiters, hiring managers and professional opportunities.</small></div><ArrowUpRight/></a><a href="#contact-form" onClick={()=>document.querySelector<HTMLSelectElement>('#enquiry-type')?.setAttribute('value','Business enquiry')}><span><Globe2/></span><div><strong>Business enquiries</strong><small>Websites, AI applications and digital transformation.</small></div><ArrowUpRight/></a></div>
          <div className="contact-social">{socialLinks.map(item=><a key={item.label} href={item.url || '#'} target={item.url ? '_blank' : undefined} rel="noreferrer" aria-label={item.label}>{item.label==='LinkedIn'?<Linkedin/>:item.label==='GitHub'?<Github/>:<Mail/>}<span>{item.label}</span></a>)}</div>
        </div>
        <form id="contact-form" className="contact-form" onSubmit={onSubmit}><div className="form-heading"><span>ENQUIRY FORM</span><small>Fields marked * are required</small></div><div className="form-row"><label>Name *<input name="name" autoComplete="name" required minLength={2} placeholder="Your full name"/></label><label>Email *<input name="email" type="email" autoComplete="email" required placeholder="you@company.com"/></label></div><div className="form-row"><label>Phone<input name="phone" type="tel" autoComplete="tel" placeholder="+91"/></label><label>Enquiry type *<select id="enquiry-type" name="type" required defaultValue=""><option value="" disabled>Select an enquiry</option><option>Career enquiry</option><option>Business enquiry</option><option>Other</option></select></label></div><label>Message *<textarea name="message" required minLength={10} rows={5} placeholder="Tell me a little about what you have in mind..."/></label><button className="button button-dark" disabled={formState==='loading'}>{formState==='loading'?'Sending…':'Send enquiry'} <ArrowUpRight size={16}/></button>{formMessage && <p className={`form-feedback ${formState}`}>{formMessage}</p>}<p className="form-privacy"><LockKeyhole size={13}/> Your details will only be used to respond to this enquiry.</p></form>
      </div></section>
    </main>

    <footer className="site-footer"><div className="section-wrap footer-top"><a className="brand footer-brand" href="#home"><span className="brand-mark">SG<span>.</span></span><span className="brand-copy">SUBHADIP GHOSH<small>TECHNOLOGY & DIGITAL SOLUTIONS</small></span></a><p>Technology Leadership <i>·</i> Cybersecurity <i>·</i> Digital Innovation</p><a href="#home" className="back-top">BACK TO TOP ↑</a></div><div className="section-wrap footer-bottom"><span>© {new Date().getFullYear()} Subhadip Ghosh. All rights reserved.</span><div><a href="/privacy">Privacy</a><a href="mailto:hello@subhadipdigitalsolutions.com">Email</a><a href="https://www.linkedin.com/in/subhadip-ghosh-93676a22/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://github.com/note2subha-ui" target="_blank" rel="noreferrer">GitHub</a></div></div></footer>

    {selectedProject && <div className="modal-backdrop" role="presentation" onClick={()=>setActiveProject(null)}><motion.div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={e=>e.stopPropagation()} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}><button className="modal-close" aria-label="Close project details" onClick={()=>setActiveProject(null)}><X/></button><span className="eyebrow">{selectedProject.status}</span><h2 id="modal-title">{selectedProject.title}</h2><p className="modal-summary">{selectedProject.summary}</p><div className="modal-columns"><div><h4>THE CHALLENGE</h4><p>{selectedProject.problem}</p></div><div><h4>THE SOLUTION</h4><p>{selectedProject.solution}</p></div><div><h4>MY CONTRIBUTION</h4><p>{selectedProject.contribution}</p></div></div><h4>KEY FEATURES</h4><div className="tag-row">{selectedProject.features.map(x=><span key={x}>{x}</span>)}</div><h4>TECHNOLOGY</h4><div className="tag-row">{selectedProject.stack.map(x=><span key={x}>{x}</span>)}</div><div className="modal-actions">{selectedProject.url && <a className="button button-primary" href={selectedProject.url} target="_blank" rel="noreferrer">Open project <ExternalLink size={16}/></a>}{selectedProject.github && <a className="button button-outline" href={selectedProject.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a>}</div></motion.div></div>}
  </div>
}

export default App
