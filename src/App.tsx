import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, MotionConfig, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Download, Film, Mail, MapPin, Menu, Moon, Phone, Play, Sparkles, Sun, X, ExternalLink, CheckCircle2 } from 'lucide-react'
import { profile } from './data/profile'
import { projects } from './data/projects'
import { experience, education } from './data/experience'
import { skillCategories } from './data/skills'
import { creativeCategories, creativeWorks } from './data/creative'
import type { CreativeCategory } from './data/creative'
import './premium.css'
import profilePhoto from './assets/WhatsApp Image 2026-12-19 at 10.30.40 AM.jpeg'

const navItems = ['Home','About','Skills','Projects','Experience','Creative Studio','Education','Contact']
const idFor = (label: string) => { const value = label.toLowerCase(); if (value === 'creative studio') return 'creative'; if (value === 'experience') return 'experience'; return value }
const roles = ['FULL-STACK DEVELOPER','AI & DATA SCIENCE','CREATIVE CONTENT CREATOR','PHOTOGRAPHER & VIDEOGRAPHER']

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [light, setLight] = useState(false)
  const [skillFilter, setSkillFilter] = useState('All')
  const [galleryFilter, setGalleryFilter] = useState<'All' | CreativeCategory>('All')
  const [selectedWorkIndex, setSelectedWorkIndex] = useState<number | null>(null)
  const [slideDir, setSlideDir] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll()
  const progressScaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const portraitParallaxY = useTransform(heroScroll, [0, 1], [0, 64])
  const auraParallaxY = useTransform(heroScroll, [0, 1], [0, -32])
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const ringX = useSpring(cursorX, { stiffness: 260, damping: 26, mass: 0.5 })
  const ringY = useSpring(cursorY, { stiffness: 260, damping: 26, mass: 0.5 })
  const { register, handleSubmit, reset, formState: { errors } } = useForm<{name:string,email:string,subject:string,message:string}>()

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => entry.isIntersecting && setActive(entry.target.id))
    }, { rootMargin: '-35% 0px -55%' })
    document.querySelectorAll('section[id]').forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const roleTimer = window.setInterval(() => setRoleIndex(index => (index + 1) % 4), 2600)
    const moveCursor = (event: MouseEvent) => {
      cursorX.set(event.clientX)
      cursorY.set(event.clientY)
    }
    window.addEventListener('mousemove', moveCursor, { passive: true })
    return () => {
      window.clearInterval(roleTimer)
      window.removeEventListener('mousemove', moveCursor)
    }
  }, [cursorX, cursorY])

  const scrollTo = (label: string) => {
    document.getElementById(idFor(label))?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const submitForm = () => { setSubmitted(true); reset() }
  const filteredWorks = creativeWorks.filter(item => galleryFilter === 'All' || item.category === galleryFilter)
  const selectedWork = selectedWorkIndex !== null ? filteredWorks[selectedWorkIndex] ?? null : null

  const openLightbox = (index: number) => {
    setSlideDir(1)
    setSelectedWorkIndex(index)
  }
  const closeLightbox = () => setSelectedWorkIndex(null)
  const stepLightbox = (delta: number) => {
    setSlideDir(delta >= 0 ? 1 : -1)
    setSelectedWorkIndex(prev => {
      if (prev === null || filteredWorks.length === 0) return prev
      return (prev + delta + filteredWorks.length) % filteredWorks.length
    })
  }

  useEffect(() => {
    if (selectedWorkIndex === null) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const total = filteredWorks.length
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedWorkIndex(null)
      if (total === 0) return
      if (event.key === 'ArrowRight') {
        setSlideDir(1)
        setSelectedWorkIndex(prev => (prev === null ? prev : (prev + 1) % total))
      }
      if (event.key === 'ArrowLeft') {
        setSlideDir(-1)
        setSelectedWorkIndex(prev => (prev === null ? prev : (prev - 1 + total) % total))
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedWorkIndex, filteredWorks.length])

  return <MotionConfig reducedMotion="user"><div className={light ? 'site light' : 'site'}>
    <motion.div className="scroll-progress" style={{ scaleX: progressScaleX }} />
    <motion.div className="cursor-dot" style={{ x: cursorX, y: cursorY, translateX: '-50%', translateY: '-50%' }} />
    <motion.div className="cursor-ring" style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }} />
    <div className="grain"/><div className="orb orb-one"/><div className="orb orb-two"/>
    <nav className="navbar">
      <button className="brand" onClick={() => scrollTo('Home')} aria-label="Go to home"><span>YJ</span><b>YENGESH</b></button>
      <div className="nav-links">
        {navItems.map(item => {
          const isCurrent = active === idFor(item)
          return (
            <button key={item} onClick={() => scrollTo(item)} className={isCurrent ? 'active' : ''}>
              {item}
              {isCurrent && (
                <motion.span
                  layoutId="nav-active-line"
                  className="nav-active-line"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
            </button>
          )
        })}
      </div>
      <div className="nav-actions">
        <button className="icon-btn" onClick={() => setLight(!light)} aria-label="Toggle theme">{light ? <Moon size={18}/> : <Sun size={18}/>}</button>
        <button className="resume-shortcut" onClick={() => scrollTo('Contact')}><Download size={15}/> Résumé</button>
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      </div>
      <AnimatePresence>{menuOpen && <motion.div className="mobile-menu" initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}>{navItems.map(item => <button key={item} onClick={() => scrollTo(item)}>{item}</button>)}</motion.div>}</AnimatePresence>
    </nav>

    <main>
      <section ref={heroRef} id="home" className="hero-section">
        <div className="hero-copy">
          <motion.p className="eyebrow" initial={{opacity:0,x:-18}} animate={{opacity:1,x:0}} transition={{duration:.65,ease:[0.22,1,0.36,1]}}><span/> HELLO, I'M</motion.p>
          <h1>
            <span className="line-clip">
              <motion.span style={{display:'inline-block'}} initial={{y:'108%'}} animate={{y:'0%'}} transition={{duration:.78,delay:.08,ease:[0.22,1,0.36,1]}}>YENGESH</motion.span>
            </span>
            <span className="line-clip">
              <motion.em initial={{y:'108%'}} animate={{y:'0%'}} transition={{duration:.82,delay:.18,ease:[0.22,1,0.36,1]}}>WARAN J</motion.em>
            </span>
          </h1>
          <motion.div className="role-line" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.6,delay:.32,ease:[0.22,1,0.36,1]}}>
            <span>SOFTWARE ENGINEER</span>
            <i>/</i>
            <AnimatePresence mode="wait">
              <motion.span key={roles[roleIndex]} initial={{opacity:0,y:8,filter:'blur(4px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} exit={{opacity:0,y:-8,filter:'blur(4px)'}} transition={{duration:.36,ease:[0.22,1,0.36,1]}}>
                {roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>
          <motion.p className="hero-description" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.4,ease:[0.22,1,0.36,1]}}>{profile.intro}</motion.p>
          <motion.div className="hero-actions" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.65,delay:.5,ease:[0.22,1,0.36,1]}}>
            <button className="btn primary" onClick={() => scrollTo('Projects')}>EXPLORE MY WORK <ArrowDown size={17}/></button>
            <button className="btn ghost" onClick={() => scrollTo('Contact')}><Download size={17}/> DOWNLOAD RESUME</button>
          </motion.div>
          <motion.button className="connect-link" onClick={() => scrollTo('Contact')} initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.6,delay:.62}}>LET'S CONNECT <ArrowUpRight size={16}/></motion.button>
        </div>
        <motion.div className="hero-visual" initial={{opacity:0,scale:0.95,y:24}} animate={{opacity:1,scale:1,y:0}} transition={{duration:.9,delay:.2,ease:[0.22,1,0.36,1]}}>
          <motion.div className="portrait-aura" style={{ y: auraParallaxY }} aria-hidden="true"/>
          <motion.div className="portrait-frame" style={{ y: portraitParallaxY }}>
            <div className="portrait-placeholder"><img src={profilePhoto} alt="Yengeshwaran J professional portrait"/><span>YENGESHWARAN J</span><small>FULL-STACK DEVELOPER</small></div>
            <div className="portrait-index">01 / PROFILE</div>
          </motion.div>
          <motion.div className="availability" initial={{opacity:0,x:-16}} animate={{opacity:1,x:0}} transition={{duration:.6,delay:.68,ease:[0.22,1,0.36,1]}}><span/><b>AVAILABLE FOR OPPORTUNITIES</b></motion.div>
          <motion.div className="social-rail" initial={{opacity:0,x:16}} animate={{opacity:1,x:0}} transition={{duration:.6,delay:.74,ease:[0.22,1,0.36,1]}}><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><ExternalLink/></a><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><ExternalLink/></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail/></a></motion.div>
        </motion.div>
        <button className="scroll-indicator" onClick={() => scrollTo('About')}><span>SCROLL</span><ArrowDown size={16}/></button>
      </section>

      <section id="about" className="section about-section">
        <motion.div className="section-heading" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}} transition={{duration:.6,ease:[0.22,1,0.36,1]}}><p>01 / INTRODUCTION</p><h2>THE PERSON<br/><em>BEHIND THE WORK</em></h2></motion.div>
        <motion.div className="about-grid" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.65,ease:[0.22,1,0.36,1]}}>
          <p className="about-lead">{profile.about}</p>
          <div className="interest-panel"><p>INTERESTS</p><div><span>Full-stack development</span><span>Artificial Intelligence</span><span>IoT</span><span>Photography</span><span>Visual storytelling</span></div></div>
          <div className="goal-panel"><p>PROFESSIONAL DIRECTION</p><h3>Building useful technology where engineering meets creativity.</h3></div>
        </motion.div>
      </section>

      <section id="skills" className="section">
        <motion.div className="section-heading" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}} transition={{duration:.6,ease:[0.22,1,0.36,1]}}><p>02 / CAPABILITIES</p><h2>SKILLS &amp;<br/><em>TOOLKIT</em></h2></motion.div>
        <div className="filter-row">
          {['All',...Object.keys(skillCategories)].map(filter => {
            const isActive = skillFilter === filter
            return (
              <button key={filter} className={isActive ? 'active' : ''} onClick={() => setSkillFilter(filter)}>
                {isActive && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    className="filter-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="filter-label">{filter}</span>
              </button>
            )
          })}
        </div>
        <motion.div layout className="skills-grid">
          <AnimatePresence mode="popLayout">
            {Object.entries(skillCategories).filter(([category]) => skillFilter==='All'||skillFilter===category).map(([category,items]) => (
              <motion.article
                layout
                key={category}
                initial={{opacity:0,y:18,scale:0.97}}
                animate={{opacity:1,y:0,scale:1}}
                exit={{opacity:0,scale:0.95}}
                transition={{type:'spring',stiffness:320,damping:26}}
                className="skill-card"
              >
                <div className="card-no">{String(Object.keys(skillCategories).indexOf(category)+1).padStart(2,'0')}</div>
                <h3>{category}</h3>
                <div>{items.map(item => <span key={item}>{item}</span>)}</div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      <section id="projects" className="section">
        <motion.div className="section-heading" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}} transition={{duration:.6,ease:[0.22,1,0.36,1]}}><p>03 / SELECTED WORK</p><h2>PROJECTS WITH<br/><em>PURPOSE</em></h2></motion.div>
        <div className="project-list">{projects.map(project => <motion.article className="project-card" key={project.name} initial={{opacity:0,y:35}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}}>
          <div className={`project-cover ${project.accent}`}>
            <div className="cover-grid"/><span>{project.kind}</span><strong>{project.number}</strong>
            <div className="dashboard-preview">
              <>
                <div className="dash-top"><b>{project.number === '01' ? 'AURA / OS' : project.number === '02' ? 'PLACEMENT / OS' : 'PROJECT / UI'}</b><i/><i/><i/></div>
                <div className="dash-body">
                  <aside><span/><span/><span/><span/></aside>
                  <main>
                    <div className="dash-heading"><b>{project.number === '01' ? 'Academic overview' : project.number === '02' ? 'Recruitment overview' : 'Project overview'}</b><small>PROJECT</small></div>
                    <div className="dash-metrics"><div><span>{project.number === '01' ? 'Performance' : 'Candidates'}</span><b>{project.number === '01' ? '87%' : '840'}</b></div><div><span>{project.number === '01' ? 'Students' : 'Applications'}</span><b>{project.number === '01' ? '1.2K' : '1.4K'}</b></div><div><span>{project.number === '01' ? 'Risk level' : 'Drives'}</span><b>{project.number === '01' ? 'LOW' : '18'}</b></div></div>
                    <div className="dash-chart"><div className="chart-grid"/><span className="chart-a"/><span className="chart-b"/><span className="chart-c"/></div>
                  </main>
                </div>
              </>
            </div>
          </div>
          <div className="project-info"><p className="project-number">PROJECT / {project.number}</p><h3>{project.name}</h3><p className="project-desc">{project.description}</p><div className="tech-row">{project.technologies.map(t=> <span key={t}>{t}</span>)}</div><div className="feature-list">{project.features.map(f=> <span key={f}><CheckCircle2 size={13}/>{f}</span>)}</div><p className="project-status"><b>STATUS:</b> {project.status}</p><div className="project-actions">{project.github && <a className="btn small primary" href={project.github} target="_blank"><ExternalLink size={16}/> GITHUB</a>} {project.demo && <a className="btn small ghost" href={project.demo} target="_blank"><ExternalLink size={16}/> LIVE DEMO</a>}</div></div>
        </motion.article>)}</div>
      </section>

      <section id="experience" className="section">
        <motion.div className="section-heading" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}} transition={{duration:.6,ease:[0.22,1,0.36,1]}}><p>04 / JOURNEY</p><h2>PROFESSIONAL<br/><em>EXPERIENCE</em></h2></motion.div>
        <div className="timeline">{experience.map((item,index)=> <motion.article key={item.company} initial={{opacity:0,x:-25}} whileInView={{opacity:1,x:0}} viewport={{once:true}} className="timeline-item"><div className="timeline-marker"><span>{String(index+1).padStart(2,'0')}</span></div><div className="timeline-card"><div className="timeline-card-top"><p>{item.start} — {item.end}</p><span className="completed-badge">✓ {item.status}</span></div><h3>{item.position}</h3><h4>{item.company}</h4>{item.location && <p className="company-location"><MapPin size={13}/>{item.location}</p>}<p className="company-description">{item.description}</p><div className="timeline-details"><div className="duration">{item.duration}</div>{item.website && <a className="company-link" href={item.website} target="_blank" rel="noreferrer">VISIT COMPANY <ExternalLink size={14}/></a>}</div><p className="responsibilities"><b>Responsibilities:</b> {item.responsibilities}</p></div></motion.article>)}</div>
      </section>

      <section id="creative" className="section creative-section creative-showcase-section">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p>05 / CREATIVE STUDIO</p>
          <h2>BEHIND<br/><em>THE LENS</em></h2>
        </motion.div>
        <div className="creative-intro-row">
          <p className="studio-subtitle">“Capturing moments. Creating stories. Building visual experiences.”</p>
          <div className="creative-stats" aria-label="Portfolio summary">
            <span><b>{creativeWorks.length}</b> Works</span>
            <span><b>{creativeWorks.filter(item => item.badge === 'Client Work').length}</b> Client Works</span>
            <span><b>BIT · PPG · TervPro · BVLS</b> Clients</span>
          </div>
        </div>
        <div className="filter-row creative-filter-row">
          {creativeCategories.map(filter => {
            const count = filter === 'All'
              ? creativeWorks.length
              : creativeWorks.filter(item => item.category === filter).length
            const isActive = galleryFilter === filter
            return (
              <button
                key={filter}
                className={isActive ? 'active' : ''}
                onClick={() => { setGalleryFilter(filter); setSelectedWorkIndex(null) }}
              >
                {isActive && (
                  <motion.span
                    layoutId="creative-filter-pill"
                    className="filter-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="filter-label">{filter}</span>
                <span className="filter-count">{count}</span>
              </button>
            )
          })}
        </div>
        {filteredWorks.length > 0 ? (
          <motion.div layout className="creative-grid">
            <AnimatePresence mode="popLayout">
              {filteredWorks.map((item, index) => (
                <motion.article
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  viewport={{ once: true, amount: 0.1 }}
                  whileHover={{ y: -6 }}
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 26,
                    delay: Math.min(index * 0.035, 0.28),
                  }}
                  className={`creative-card ${item.featured ? 'is-featured' : ''}`}
                >
                  <button
                    type="button"
                    className="creative-card-trigger"
                    onClick={() => openLightbox(index)}
                    aria-label={`Preview ${item.title}`}
                  >
                    <div className={`creative-media ${item.surface === 'light' ? 'is-light' : 'is-dark'}`}>
                      {item.mediaType === 'video' ? (
                        <>
                          <video
                            src={item.src}
                            poster={item.poster}
                            muted
                            playsInline
                            preload="metadata"
                          />
                          <span className="creative-play-badge"><Play size={16} fill="currentColor"/></span>
                        </>
                      ) : (
                        <img src={item.src} alt={`${item.title} — ${item.subtitle}`} loading="lazy"/>
                      )}
                      <span className="creative-sheen" aria-hidden="true"/>
                      <span className="creative-index">{String(index + 1).padStart(2, '0')}</span>
                      {item.badge && (
                        <span className="creative-badge">
                          {item.featured && <Sparkles size={10}/>}
                          {item.badge}
                        </span>
                      )}
                      <span className="creative-expand" aria-hidden="true"><ArrowUpRight size={16}/></span>
                    </div>
                    <div className="creative-card-body">
                      <span className="creative-tag">{item.category}</span>
                      <h3>{item.title}</h3>
                      <p>{item.client}</p>
                    </div>
                  </button>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="creative-empty-state"
          >
            <div className="creative-empty-icon"><Film size={24}/></div>
            <h3>Videos Coming Next</h3>
            <p>This slot is ready for upcoming video edits, reels, and videography showcases.</p>
          </motion.div>
        )}
        <div className="editing-tools"><p>EDITING TOOLKIT</p>{['CapCut','Adobe Premiere Pro','Adobe Photoshop','Canva'].map(tool=><span key={tool}>{tool}</span>)}</div>
      </section>

      <section id="education" className="section">
        <motion.div className="section-heading" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}} transition={{duration:.6,ease:[0.22,1,0.36,1]}}><p>06 / EDUCATION</p><h2>ACADEMIC<br/><em>FOUNDATION</em></h2></motion.div>
        <div className="education-grid">{education.map((item,index)=><motion.article key={item.level} className="education-card" initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{duration:.55,delay:index*0.08,ease:[0.22,1,0.36,1]}}><div className="education-index">0{index+1}</div><p>{item.level}</p><h3>{item.course}</h3><h4>{item.institution}</h4><div className="education-meta"><span>{item.date}</span><b>{item.result}</b></div></motion.article>)}</div>
      </section>

      <section id="contact" className="section contact-section">
        <motion.div className="section-heading" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.3}} transition={{duration:.6,ease:[0.22,1,0.36,1]}}><p>07 / START A CONVERSATION</p><h2>LET'S BUILD<br/><em>SOMETHING GREAT.</em></h2></motion.div>
        <div className="contact-grid">
          <div className="contact-details">
            <p>I'M OPEN TO INTERNSHIPS, COLLABORATIONS AND CREATIVE OPPORTUNITIES.</p>
            <div className="contact-info-grid">
              <a className="contact-item" href={`mailto:${profile.email}`}><Mail/><span><small>EMAIL</small><b>{profile.email}</b></span></a>
              <a className="contact-item" href={`tel:${profile.phone.replace(/[^+0-9]/g,'')}`}><Phone/><span><small>PHONE</small><b>{profile.phone}</b></span></a>
              <div className="contact-item contact-location"><MapPin/><span><small>LOCATION</small><b>{profile.location}</b></span></div>
            </div>
            <div className="contact-social"><a href={profile.linkedin} target="_blank" rel="noreferrer"><ExternalLink/> LinkedIn</a><a href={profile.github} target="_blank" rel="noreferrer"><ExternalLink/> GitHub</a></div>
            <div className="resume-options"><p>RESUME DOWNLOADS</p><button disabled><Download/> IT Résumé <small>PDF not supplied</small></button><button disabled><Download/> Creative Résumé <small>PDF not supplied</small></button></div>
          </div>
          <form onSubmit={handleSubmit(submitForm)} noValidate>
            <div className="form-row">
              <label><span>NAME</span><input {...register('name',{required:'Please enter your name'})} placeholder="Your name"/></label>
              <label><span>EMAIL</span><input {...register('email',{required:'Please enter a email',pattern:{value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,message:'Enter a valid email'}})} placeholder="you@email.com"/></label>
            </div>
            <label><span>SUBJECT</span><input {...register('subject',{required:'Please enter a subject'})} placeholder="What would you like to discuss?"/></label>
            <label><span>MESSAGE</span><textarea {...register('message',{required:'Please enter a message',minLength:{value:10,message:'Message must be at least 10 characters'}})} placeholder="Tell me about your project..."/></label>
            {(errors.name||errors.email||errors.subject||errors.message)&&<p className="form-error">{errors.name?.message||errors.email?.message||errors.subject?.message||errors.message?.message}</p>}
            <button className="btn primary" type="submit">PREPARE MESSAGE <ArrowUpRight size={17}/></button>
            {submitted&&<p className="form-success">Your details were validated. No message was sent because no email service is connected.</p>}
          </form>
        </div>
      </section>
    </main>
    <footer><button onClick={()=>scrollTo('Home')}><b>YENGESH<br/>WARAN J</b></button><p>I BUILD TECHNOLOGY.<br/>I CREATE EXPERIENCES.<br/><em>I TELL STORIES THROUGH VISUALS.</em></p><p>© 2026 Yengeshwaran J</p></footer>

    <AnimatePresence>
      {selectedWork && selectedWorkIndex !== null && (
        <motion.div
          className="lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={selectedWork.title}
        >
          <motion.div
            className="lightbox-dialog"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.26, ease: [0.2, 0.8, 0.2, 1] }}
            onClick={event => event.stopPropagation()}
          >
            <button type="button" className="lightbox-close" onClick={closeLightbox} aria-label="Close preview">
              <X size={18}/>
            </button>

            <div className={`lightbox-media ${selectedWork.surface === 'light' ? 'is-light' : 'is-dark'}`}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedWork.id}
                  className="lightbox-media-inner"
                  initial={{ opacity: 0, x: slideDir * 28, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: slideDir * -28, scale: 0.98 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  {selectedWork.mediaType === 'video' ? (
                    <video src={selectedWork.src} poster={selectedWork.poster} controls autoPlay playsInline />
                  ) : (
                    <img src={selectedWork.src} alt={`${selectedWork.title} — ${selectedWork.subtitle}`}/>
                  )}
                </motion.div>
              </AnimatePresence>
              {filteredWorks.length > 1 && (
                <>
                  <button type="button" className="lightbox-nav prev" onClick={() => stepLightbox(-1)} aria-label="Previous work">
                    <ChevronLeft size={20}/>
                  </button>
                  <button type="button" className="lightbox-nav next" onClick={() => stepLightbox(1)} aria-label="Next work">
                    <ChevronRight size={20}/>
                  </button>
                </>
              )}
            </div>

            <div className="lightbox-info">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedWork.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="lightbox-info-inner"
                >
                  <div className="lightbox-info-top">
                    <span className="creative-tag">{selectedWork.category}</span>
                    <span className="lightbox-counter">
                      {String(selectedWorkIndex + 1).padStart(2, '0')} / {String(filteredWorks.length).padStart(2, '0')}
                    </span>
                  </div>
                  <h3>{selectedWork.title}</h3>
                  <p className="lightbox-subtitle">{selectedWork.subtitle}</p>
                  <p className="lightbox-client"><b>CLIENT / CONTEXT:</b> {selectedWork.client}</p>
                  <p className="lightbox-description">{selectedWork.description}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  </div></MotionConfig>
}
export default App
