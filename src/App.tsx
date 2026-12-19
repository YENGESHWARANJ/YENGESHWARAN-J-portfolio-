import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { ArrowDown, ArrowUpRight, Download, Mail, MapPin, Menu, Moon, Phone, Sun, X, ExternalLink, CheckCircle2 } from 'lucide-react'
import { profile } from './data/profile'
import { projects } from './data/projects'
import { experience, education } from './data/experience'
import { skillCategories } from './data/skills'
import './App.css'
import './premium.css'
import galleryPhotography from './assets/gallery-photography.svg'
import galleryVideography from './assets/gallery-videography.svg'
import galleryEditing from './assets/gallery-editing.svg'
import galleryStory from './assets/gallery-story.svg'
import profilePhoto from './assets/WhatsApp Image 2026-12-19 at 10.30.40 AM.jpeg'

const navItems = ['Home','About','Skills','Projects','Experience','Creative Studio','Education','Contact']
const idFor = (label: string) => { const value = label.toLowerCase(); if (value === 'creative studio') return 'creative'; if (value === 'experience') return 'experience'; return value }
const roles = ['FULL-STACK DEVELOPER','AI & DATA SCIENCE','CREATIVE CONTENT CREATOR','PHOTOGRAPHER & VIDEOGRAPHER']

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [light, setLight] = useState(false)
  const [skillFilter, setSkillFilter] = useState('All')
  const [galleryFilter, setGalleryFilter] = useState('All')
  const [submitted, setSubmitted] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)
  const [cursor, setCursor] = useState({ x: 0, y: 0 })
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
    const moveCursor = (event: MouseEvent) => setCursor({ x: event.clientX, y: event.clientY })
    window.addEventListener('mousemove', moveCursor)
    return () => {
      window.clearInterval(roleTimer)
      window.removeEventListener('mousemove', moveCursor)
    }
  }, [])

  const scrollTo = (label: string) => {
    document.getElementById(idFor(label))?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const submitForm = () => { setSubmitted(true); reset() }
  const gallery = [
    { title: 'Photography', category: 'Photography', type: 'photo', tall: true, image: galleryPhotography },
    { title: 'Videography', category: 'Videography', type: 'video', image: galleryVideography },
    { title: 'Visual Storytelling', category: 'Visual Storytelling', type: 'photo', wide: true, image: galleryStory },
    { title: 'Video Editing', category: 'Video Editing', type: 'video', tall: true, image: galleryEditing },
    { title: 'Digital Content', category: 'Digital Content Creation', type: 'photo', image: galleryStory },
  ]

  return <div className={light ? 'site light' : 'site'}>
    <motion.div className="cursor-dot" animate={{ x: cursor.x - 5, y: cursor.y - 5 }} transition={{ type:'tween', duration:.08 }} />
    <div className="grain"/><div className="orb orb-one"/><div className="orb orb-two"/>
    <nav className="navbar">
      <button className="brand" onClick={() => scrollTo('Home')} aria-label="Go to home"><span>YJ</span><b>YENGESH</b></button>
      <div className="nav-links">
        {navItems.map(item => <button key={item} onClick={() => scrollTo(item)} className={active === idFor(item) ? 'active' : ''}>{item}</button>)}
      </div>
      <div className="nav-actions">
        <button className="icon-btn" onClick={() => setLight(!light)} aria-label="Toggle theme">{light ? <Moon size={18}/> : <Sun size={18}/>}</button>
        <button className="resume-shortcut" onClick={() => scrollTo('Contact')}><Download size={15}/> Résumé</button>
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      </div>
      <AnimatePresence>{menuOpen && <motion.div className="mobile-menu" initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}>{navItems.map(item => <button key={item} onClick={() => scrollTo(item)}>{item}</button>)}</motion.div>}</AnimatePresence>
    </nav>

    <main>
      <section id="home" className="hero-section">
        <motion.div className="hero-copy" initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{duration:.8}}>
          <p className="eyebrow"><span/> HELLO, I'M</p>
          <h1>YENGESH<br/><em>WARAN J</em></h1>
          <div className="role-line">
            <span>SOFTWARE ENGINEER</span>
            <i>/</i>
            <AnimatePresence mode="wait">
              <motion.span key={roles[roleIndex]} initial={{opacity:0,y:8,filter:'blur(4px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} exit={{opacity:0,y:-8,filter:'blur(4px)'}} transition={{duration:.38}}>
                {roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>
          <p className="hero-description">{profile.intro}</p>
          <div className="hero-actions">
            <button className="btn primary" onClick={() => scrollTo('Projects')}>EXPLORE MY WORK <ArrowDown size={17}/></button>
            <button className="btn ghost" onClick={() => scrollTo('Contact')}><Download size={17}/> DOWNLOAD RESUME</button>
          </div>
          <button className="connect-link" onClick={() => scrollTo('Contact')}>LET'S CONNECT <ArrowUpRight size={16}/></button>
        </motion.div>
        <motion.div className="hero-visual" initial={{opacity:0,x:35}} animate={{opacity:1,x:0}} transition={{duration:.9,delay:.15}}>
          <div className="portrait-frame">
            <div className="portrait-placeholder"><img src={profilePhoto} alt="Yengeshwaran J professional portrait"/><span>YENGESHWARAN J</span><small>FULL-STACK DEVELOPER</small></div>
            <div className="portrait-index">01 / PROFILE</div>
          </div>
          <div className="availability"><span/><b>AVAILABLE FOR OPPORTUNITIES</b></div>
          <div className="social-rail"><a href={profile.linkedin} target="_blank" aria-label="LinkedIn"><ExternalLink/></a><a href={profile.github} target="_blank" aria-label="GitHub"><ExternalLink/></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail/></a></div>
        </motion.div>
        <button className="scroll-indicator" onClick={() => scrollTo('About')}><span>SCROLL</span><ArrowDown size={16}/></button>
      </section>

      <section id="about" className="section about-section">
        <div className="section-heading"><p>01 / INTRODUCTION</p><h2>THE PERSON<br/><em>BEHIND THE WORK</em></h2></div>
        <motion.div className="about-grid" initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}}>
          <p className="about-lead">{profile.about}</p>
          <div className="interest-panel"><p>INTERESTS</p><div><span>Full-stack development</span><span>Artificial Intelligence</span><span>IoT</span><span>Photography</span><span>Visual storytelling</span></div></div>
          <div className="goal-panel"><p>PROFESSIONAL DIRECTION</p><h3>Building useful technology where engineering meets creativity.</h3></div>
        </motion.div>
      </section>

      <section id="skills" className="section">
        <div className="section-heading"><p>02 / CAPABILITIES</p><h2>SKILLS &<br/><em>TOOLKIT</em></h2></div>
        <div className="filter-row">{['All',...Object.keys(skillCategories)].map(filter => <button key={filter} className={skillFilter===filter?'active':''} onClick={() => setSkillFilter(filter)}>{filter}</button>)}</div>
        <motion.div layout className="skills-grid">
          {Object.entries(skillCategories).filter(([category]) => skillFilter==='All'||skillFilter===category).map(([category,items]) => <motion.article layout key={category} className="skill-card"><div className="card-no">{String(Object.keys(skillCategories).indexOf(category)+1).padStart(2,'0')}</div><h3>{category}</h3><div>{items.map(item => <span key={item}>{item}</span>)}</div></motion.article>)}
        </motion.div>
      </section>

      <section id="projects" className="section">
        <div className="section-heading"><p>03 / SELECTED WORK</p><h2>PROJECTS WITH<br/><em>PURPOSE</em></h2></div>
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
        <div className="section-heading"><p>04 / JOURNEY</p><h2>PROFESSIONAL<br/><em>EXPERIENCE</em></h2></div>
        <div className="timeline">{experience.map((item,index)=> <motion.article key={item.company} initial={{opacity:0,x:-25}} whileInView={{opacity:1,x:0}} viewport={{once:true}} className="timeline-item"><div className="timeline-marker"><span>{String(index+1).padStart(2,'0')}</span></div><div className="timeline-card"><div className="timeline-card-top"><p>{item.start} — {item.end}</p><span className="completed-badge">✓ {item.status}</span></div><h3>{item.position}</h3><h4>{item.company}</h4>{item.location && <p className="company-location"><MapPin size={13}/>{item.location}</p>}<p className="company-description">{item.description}</p><div className="timeline-details"><div className="duration">{item.duration}</div>{item.website && <a className="company-link" href={item.website} target="_blank" rel="noreferrer">VISIT COMPANY <ExternalLink size={14}/></a>}</div><p className="responsibilities"><b>Responsibilities:</b> {item.responsibilities}</p></div></motion.article>)}</div>
      </section>

      <section id="creative" className="section creative-section">
        <div className="section-heading"><p>05 / CREATIVE STUDIO</p><h2>BEHIND<br/><em>THE LENS</em></h2></div>
        <p className="studio-subtitle">“Capturing moments. Creating stories. Building visual experiences.”</p>
        <div className="filter-row">{['All','Photography','Videography','Video Editing','Visual Storytelling','Digital Content Creation'].map(filter => <button key={filter} className={galleryFilter===filter?'active':''} onClick={() => setGalleryFilter(filter)}>{filter}</button>)}</div>
        <div className="gallery-grid">{gallery.filter(item=>galleryFilter==='All'||item.category===galleryFilter).map((item,index)=> <motion.article layout key={item.title} className={`gallery-item ${item.tall?'tall':''} ${item.wide?'wide':''}`}><div className="placeholder-art"><img src={item.image} alt={`${item.title} portfolio placeholder`}/><span className="gallery-index">0{index+1}</span><div className="gallery-caption"><b>{item.title}</b><small>Portfolio placeholder</small></div></div><div className="gallery-meta"><span>{item.category}</span><ArrowUpRight size={18}/></div></motion.article>)}</div>
        <div className="editing-tools"><p>EDITING TOOLKIT</p>{['CapCut','Adobe Premiere Pro','Adobe Photoshop','Canva'].map(tool=><span key={tool}>{tool}</span>)}</div>
      </section>

      <section id="education" className="section">
        <div className="section-heading"><p>06 / EDUCATION</p><h2>ACADEMIC<br/><em>FOUNDATION</em></h2></div>
        <div className="education-grid">{education.map((item,index)=><motion.article key={item.level} className="education-card" initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><div className="education-index">0{index+1}</div><p>{item.level}</p><h3>{item.course}</h3><h4>{item.institution}</h4><div className="education-meta"><span>{item.date}</span><b>{item.result}</b></div></motion.article>)}</div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="section-heading"><p>07 / START A CONVERSATION</p><h2>LET'S BUILD<br/><em>SOMETHING GREAT.</em></h2></div>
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
  </div>
}
export default App
