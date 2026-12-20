import { useEffect, useState } from 'react'
import { motion, AnimatePresence, MotionConfig, useScroll, useSpring } from 'framer-motion'
import { useForm } from 'react-hook-form'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  Film,
  Image as ImageIcon,
  Mail,
  MapPin,
  Menu,
  Moon,
  Palette,
  Phone,
  Play,
  Share2,
  Sun,
  X,
} from 'lucide-react'
import { profile } from './data/profile'
import { projects } from './data/projects'
import { experience, education } from './data/experience'
import { skillCategories } from './data/skills'
import { creativeCategories, creativeWorks } from './data/creative'
import type { CreativeCategory } from './data/creative'
import './premium.css'
import profilePhoto from './assets/WhatsApp Image 2026-12-19 at 10.30.40 AM.jpeg'

const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'Services', id: 'services' },
  { label: 'Work', id: 'work' },
  { label: 'Projects', id: 'projects' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
]

const rotatingRoles = [
  'Full-Stack Developer',
  'Brand & Logo Designer',
  'Poster & Social Creator',
  'Video Editor & Storyteller',
]

const services = [
  {
    icon: Palette,
    title: 'Logos & Brand Identity',
    desc: 'Custom logos, monograms, and visiting cards built to make colleges, startups, and businesses memorable.',
  },
  {
    icon: ImageIcon,
    title: 'Event & Client Posters',
    desc: 'Clean, eye-catching posters for symposiums, inaugurations, hiring campaigns, festivals, and invitations.',
  },
  {
    icon: Film,
    title: 'Instagram & Video Reels',
    desc: 'Scroll-stopping travel edits, collage posts, lifestyle features, and crisp short-form video reels.',
  },
  {
    icon: Code2,
    title: 'Full-Stack Web Apps',
    desc: 'Responsive React, Node.js, and AI-powered web platforms designed for real users and clean performance.',
  },
]

const easeSmooth = [0.22, 1, 0.36, 1] as const

function App() {
  const [dark, setDark] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [roleIndex, setRoleIndex] = useState(0)
  const [galleryFilter, setGalleryFilter] = useState<'All' | CreativeCategory>('All')
  const [selectedWorkIndex, setSelectedWorkIndex] = useState<number | null>(null)
  const [slideDir, setSlideDir] = useState(1)
  const [submitted, setSubmitted] = useState(false)

  const { scrollYProgress } = useScroll()
  const progressScaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<{ name: string; email: string; subject: string; message: string }>()

  const filteredWorks = creativeWorks.filter(
    item => galleryFilter === 'All' || item.category === galleryFilter,
  )
  const selectedWork = selectedWorkIndex !== null ? filteredWorks[selectedWorkIndex] ?? null : null
  const clientWorkCount = creativeWorks.filter(item => item.badge === 'Client Work').length

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-32% 0px -56%' },
    )
    document.querySelectorAll('section[id]').forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex(prev => (prev + 1) % rotatingRoles.length)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (selectedWorkIndex === null) return
    const prevOverflow = document.body.style.overflow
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
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedWorkIndex, filteredWorks.length])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const openLightbox = (index: number) => {
    setSlideDir(1)
    setSelectedWorkIndex(index)
  }

  const stepLightbox = (delta: number) => {
    setSlideDir(delta >= 0 ? 1 : -1)
    setSelectedWorkIndex(prev => {
      if (prev === null || filteredWorks.length === 0) return prev
      return (prev + delta + filteredWorks.length) % filteredWorks.length
    })
  }

  const onSubmit = () => {
    setSubmitted(true)
    reset()
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className={dark ? 'site dark' : 'site'}>
        <motion.div className="scroll-progress" style={{ scaleX: progressScaleX }} />
        <div className="hero-wash" aria-hidden="true" />

        {/* Navigation */}
        <header className="navbar">
          <div className="container nav-inner">
            <button className="brand" onClick={() => scrollTo('home')} aria-label="Go to top">
              <span className="brand-mark">YJ</span>
              <span>Yengeshwaran</span>
            </button>

            <nav className="nav-links" aria-label="Primary navigation">
              {navItems.map(item => {
                const isCurrent = active === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className={isCurrent ? 'active' : ''}
                  >
                    {isCurrent && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="nav-pill-bg"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span>{item.label}</span>
                  </button>
                )
              })}
            </nav>

            <div className="nav-actions">
              <button
                className="icon-btn"
                onClick={() => setDark(!dark)}
                aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button className="nav-cta" onClick={() => scrollTo('contact')}>
                Hire Me <ArrowUpRight size={15} />
              </button>
              <button
                className="menu-btn"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                className="mobile-menu"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                {navItems.map(item => (
                  <button key={item.id} onClick={() => scrollTo(item.id)}>
                    {item.label}
                  </button>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        <main>
          {/* Hero Section */}
          <section id="home" className="hero">
            <div className="container">
              <div className="hero-grid">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: easeSmooth }}
                >
                  <div className="status-pill">
                    <span className="status-dot" />
                    Available for freelance &amp; internships
                  </div>

                  <h1 className="hero-title">
                    Hi, I&apos;m Yengeshwaran.
                    <br />
                    I craft <span className="serif-accent">clear &amp; striking</span> digital work.
                  </h1>

                  <div className="hero-role-row">
                    <span>Currently working as a</span>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={rotatingRoles[roleIndex]}
                        className="hero-role-swap"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28, ease: easeSmooth }}
                      >
                        {rotatingRoles[roleIndex]}
                      </motion.span>
                    </AnimatePresence>
                  </div>

                  <p className="hero-summary">
                    From brand logos, event posters, and Instagram reels to full-stack web apps —
                    I help colleges, startups, and clients look sharp and stand out immediately.
                  </p>

                  <div className="hero-actions">
                    <button className="btn primary" onClick={() => scrollTo('work')}>
                      View Client &amp; Creative Work <ArrowRight size={17} />
                    </button>
                    <button className="btn secondary" onClick={() => scrollTo('contact')}>
                      Let&apos;s Work Together
                    </button>
                  </div>

                  <div className="hero-socials">
                    <a href={profile.linkedin} target="_blank" rel="noreferrer">
                      <ExternalLink size={15} /> LinkedIn
                    </a>
                    <a href={profile.github} target="_blank" rel="noreferrer">
                      <ExternalLink size={15} /> GitHub
                    </a>
                    <a href={`mailto:${profile.email}`}>
                      <Mail size={15} /> {profile.email}
                    </a>
                  </div>
                </motion.div>

                <motion.div
                  className="hero-photo-card"
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.7, delay: 0.1, ease: easeSmooth }}
                >
                  <div className="hero-photo-frame">
                    <img src={profilePhoto} alt="Yengeshwaran J portrait" />
                  </div>
                  <div className="hero-photo-caption">
                    <div>
                      <strong>Yengeshwaran J</strong>
                      <span>Developer &amp; Creative Designer</span>
                    </div>
                    <span className="hero-location-tag">
                      <MapPin size={12} /> Coimbatore
                    </span>
                  </div>
                </motion.div>
              </div>

              {/* Trust / Quick Summary Bar */}
              <motion.div
                className="trust-bar"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25, ease: easeSmooth }}
              >
                <div className="trust-item">
                  <b>{creativeWorks.length}</b>
                  <span>Creative Designs &amp; Reels</span>
                </div>
                <div className="trust-item">
                  <b>{clientWorkCount}</b>
                  <span>Delivered Client Projects</span>
                </div>
                <div className="trust-item">
                  <b>{projects.length}</b>
                  <span>Software &amp; AI Projects</span>
                </div>
                <div className="trust-item">
                  <b>4+</b>
                  <span>Clients · BIT, PPG, TervPro, BVLS</span>
                </div>
              </motion.div>
            </div>
          </section>

          {/* Services Section */}
          <section id="services" className="section section-alt">
            <div className="container">
              <motion.div
                className="section-head"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: easeSmooth }}
              >
                <div>
                  <span className="section-kicker">What I Do</span>
                  <h2>Clear services for brands &amp; teams</h2>
                </div>
                <p className="section-sub">
                  Whether you need a crisp logo, an event poster that converts, engaging reels, or a
                  working web platform — every deliverable is built to be simple and effective.
                </p>
              </motion.div>

              <div className="services-grid">
                {services.map((service, index) => {
                  const Icon = service.icon
                  return (
                    <motion.article
                      key={service.title}
                      className="service-card"
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45, delay: index * 0.06, ease: easeSmooth }}
                    >
                      <div className="service-icon">
                        <Icon size={20} />
                      </div>
                      <h3>{service.title}</h3>
                      <p>{service.desc}</p>
                    </motion.article>
                  )
                })}
              </div>
            </div>
          </section>

          {/* Creative & Client Work Gallery */}
          <section id="work" className="section">
            <div className="container">
              <motion.div
                className="section-head"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: easeSmooth }}
              >
                <div>
                  <span className="section-kicker">Portfolio Showcase</span>
                  <h2>Client work, social edits &amp; video reels</h2>
                </div>
                <p className="section-sub">
                  Filter by category or click any card to preview it full screen. Use arrow keys to
                  browse seamlessly.
                </p>
              </motion.div>

              <div className="filter-bar" role="tablist" aria-label="Filter creative works">
                {creativeCategories.map(category => {
                  const count =
                    category === 'All'
                      ? creativeWorks.length
                      : creativeWorks.filter(item => item.category === category).length
                  const isActive = galleryFilter === category
                  return (
                    <button
                      key={category}
                      role="tab"
                      aria-selected={isActive}
                      className={`filter-btn ${isActive ? 'active' : ''}`}
                      onClick={() => {
                        setGalleryFilter(category)
                        setSelectedWorkIndex(null)
                      }}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="work-filter-pill"
                          className="filter-active-bg"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span>{category}</span>
                      <span className="filter-count">{count}</span>
                    </button>
                  )
                })}
              </div>

              {filteredWorks.length > 0 ? (
                <motion.div
                  layout
                  className={`work-grid ${galleryFilter === 'Videos' ? 'is-video-grid' : ''}`}
                >
                  <AnimatePresence mode="popLayout">
                    {filteredWorks.map((item, index) => (
                      <motion.article
                        layout
                        key={item.id}
                        className="work-card"
                        initial={{ opacity: 0, y: 20, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        whileHover={{ y: -4 }}
                        transition={{
                          type: 'spring',
                          stiffness: 320,
                          damping: 26,
                          delay: Math.min(index * 0.025, 0.2),
                        }}
                      >
                        <button
                          type="button"
                          className="work-trigger"
                          onClick={() => openLightbox(index)}
                          aria-label={`Preview ${item.title}`}
                        >
                          <div
                            className={`work-media ${item.surface === 'dark' ? 'is-dark' : 'is-light'}`}
                          >
                            {item.mediaType === 'video' ? (
                              <>
                                <video
                                  src={item.src}
                                  poster={item.poster}
                                  autoPlay={Boolean(item.loop)}
                                  loop={Boolean(item.loop)}
                                  muted
                                  playsInline
                                  preload={item.loop ? 'auto' : 'metadata'}
                                />
                                {!item.loop && (
                                  <span className="work-play" aria-hidden="true">
                                    <Play size={18} fill="currentColor" />
                                  </span>
                                )}
                              </>
                            ) : (
                              <img
                                src={item.src}
                                alt={`${item.title} — ${item.subtitle}`}
                                loading="lazy"
                              />
                            )}
                            {item.badge && (
                              <span
                                className={`work-badge ${item.badge === 'Client Work' ? 'is-client' : ''}`}
                              >
                                {item.badge}
                              </span>
                            )}
                            <span className="work-zoom" aria-hidden="true">
                              <ArrowUpRight size={15} />
                            </span>
                          </div>

                          <div className="work-body">
                            <span className="work-category">{item.category}</span>
                            <h3>{item.title}</h3>
                            <p>{item.client}</p>
                          </div>
                        </button>
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <div className="video-empty">
                  <div className="video-empty-icon">
                    <Film size={24} />
                  </div>
                  <h3>No items yet</h3>
                  <p>New work will appear here soon.</p>
                </div>
              )}

              <div className="toolkit-row">
                <span>Creative Tools:</span>
                {['Canva', 'Adobe Photoshop', 'Adobe Premiere Pro', 'CapCut'].map(tool => (
                  <span key={tool} className="chip">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Software & AI Projects */}
          <section id="projects" className="section section-alt">
            <div className="container">
              <motion.div
                className="section-head"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: easeSmooth }}
              >
                <div>
                  <span className="section-kicker">Engineering Work</span>
                  <h2>Software &amp; AI projects</h2>
                </div>
                <p className="section-sub">
                  Full-stack platforms and embedded systems built with React, Node.js, MongoDB, and
                  Python.
                </p>
              </motion.div>

              <div className="projects-grid">
                {projects.map((project, index) => (
                  <motion.article
                    key={project.name}
                    className="project-card"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: index * 0.06, ease: easeSmooth }}
                  >
                    <div className="project-top">
                      <span className="project-num">Project {project.number}</span>
                      <span className="project-kind">{project.kind}</span>
                    </div>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <div className="tag-list">
                      {project.technologies.map(tech => (
                        <span key={tech} className="tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="check-list">
                      {project.features.slice(0, 6).map(feat => (
                        <span key={feat}>
                          <CheckCircle2 size={14} /> {feat}
                        </span>
                      ))}
                    </div>
                    <div className="project-foot">
                      <span className="status-note">Status: {project.status}</span>
                      {project.github && (
                        <a
                          className="btn small secondary"
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <ExternalLink size={14} /> GitHub
                        </a>
                      )}
                      {project.demo && (
                        <a
                          className="btn small primary"
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <ExternalLink size={14} /> Live Demo
                        </a>
                      )}
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* About & Skills */}
          <section id="about" className="section">
            <div className="container">
              <motion.div
                className="section-head"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: easeSmooth }}
              >
                <div>
                  <span className="section-kicker">About Me</span>
                  <h2>Engineering meets visual storytelling</h2>
                </div>
              </motion.div>

              <div className="about-bento">
                <div className="bento-card">
                  <h3>Who I am</h3>
                  <p>{profile.about}</p>
                  <div className="toolkit-row">
                    <span>Interests:</span>
                    {['Full-Stack Dev', 'AI & Data Science', 'IoT', 'Photography', 'Branding'].map(
                      interest => (
                        <span key={interest} className="chip">
                          {interest}
                        </span>
                      ),
                    )}
                  </div>
                </div>

                <div className="bento-card">
                  <h3>Technical Skills</h3>
                  <div className="skill-groups">
                    {Object.entries(skillCategories).map(([group, items]) => (
                      <div key={group} className="skill-group">
                        <strong>{group}</strong>
                        <div>
                          {items.map(skill => (
                            <span key={skill} className="tag">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="dual-grid" style={{ marginTop: 40 }}>
                <div>
                  <div className="col-title">Experience</div>
                  <div className="stack">
                    {experience.map(item => (
                      <article key={item.company} className="info-card">
                        <div className="info-card-top">
                          <span className="info-date">
                            {item.start} — {item.end}
                          </span>
                          <span className="done-pill">{item.status}</span>
                        </div>
                        <h3>{item.position}</h3>
                        <h4>{item.company}</h4>
                        <p>{item.description}</p>
                        <div className="info-meta">
                          <span>
                            {item.location} · {item.duration}
                          </span>
                          {item.website && (
                            <a href={item.website} target="_blank" rel="noreferrer">
                              Website <ExternalLink size={13} />
                            </a>
                          )}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="col-title">Education</div>
                  <div className="stack">
                    {education.map(item => (
                      <article key={item.level} className="info-card">
                        <div className="info-card-top">
                          <span className="info-date">{item.level}</span>
                          <span className="done-pill">{item.result}</span>
                        </div>
                        <h3>{item.course}</h3>
                        <h4>{item.institution}</h4>
                        <div className="info-meta">
                          <span>{item.date}</span>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="section section-alt">
            <div className="container">
              <motion.div
                className="contact-box"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: easeSmooth }}
              >
                <div className="contact-copy">
                  <span className="section-kicker">Get In Touch</span>
                  <h2>Have a project in mind? Let&apos;s build it.</h2>
                  <p>
                    Reach out for logos, posters, social media creatives, video edits, freelance
                    websites, or internship opportunities. I respond quickly.
                  </p>

                  <div className="contact-links">
                    <a className="contact-row" href={`mailto:${profile.email}`}>
                      <Mail size={20} />
                      <span>
                        <small>Email</small>
                        <b>{profile.email}</b>
                      </span>
                    </a>
                    <a
                      className="contact-row"
                      href={`tel:${profile.phone.replace(/[^+0-9]/g, '')}`}
                    >
                      <Phone size={20} />
                      <span>
                        <small>Phone / WhatsApp</small>
                        <b>{profile.phone}</b>
                      </span>
                    </a>
                    <div className="contact-row">
                      <MapPin size={20} />
                      <span>
                        <small>Location</small>
                        <b>{profile.location}</b>
                      </span>
                    </div>
                  </div>
                </div>

                <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
                  <div className="form-grid">
                    <label>
                      <span>Your Name</span>
                      <input
                        {...register('name', { required: 'Please enter your name' })}
                        placeholder="e.g., Arjun Kumar"
                      />
                    </label>
                    <label>
                      <span>Email Address</span>
                      <input
                        {...register('email', {
                          required: 'Please enter your email',
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: 'Please enter a valid email',
                          },
                        })}
                        placeholder="you@example.com"
                      />
                    </label>
                  </div>

                  <label>
                    <span>What do you need?</span>
                    <input
                      {...register('subject', { required: 'Please enter a subject' })}
                      placeholder="Logo design, Poster, Video edit, Website..."
                    />
                  </label>

                  <label>
                    <span>Project Details</span>
                    <textarea
                      {...register('message', {
                        required: 'Please enter a message',
                        minLength: { value: 10, message: 'Message must be at least 10 characters' },
                      })}
                      placeholder="Share a quick overview of your timeline and requirements..."
                    />
                  </label>

                  {(errors.name || errors.email || errors.subject || errors.message) && (
                    <p className="form-error">
                      {errors.name?.message ||
                        errors.email?.message ||
                        errors.subject?.message ||
                        errors.message?.message}
                    </p>
                  )}

                  <button type="submit" className="btn primary">
                    Send Message <ArrowRight size={16} />
                  </button>

                  {submitted && (
                    <p className="form-success">
                      Details validated! Please email or WhatsApp me directly since no email server
                      is connected yet.
                    </p>
                  )}
                </form>
              </motion.div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="footer">
          <div className="container footer-inner">
            <p>
              <strong>Yengeshwaran J</strong> · © 2026
            </p>
            <div className="footer-links">
              <button onClick={() => scrollTo('services')}>Services</button>
              <button onClick={() => scrollTo('work')}>Work</button>
              <button onClick={() => scrollTo('projects')}>Projects</button>
              <button onClick={() => scrollTo('contact')}>Contact</button>
            </div>
            <div className="footer-links">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 13.5, fontWeight: 600, color: 'var(--text-secondary)', textDecoration: 'none' }}
              >
                <Share2 size={14} /> LinkedIn
              </a>
            </div>
          </div>
        </footer>

        {/* Lightbox Viewer */}
        <AnimatePresence>
          {selectedWork && selectedWorkIndex !== null && (
            <motion.div
              className="lightbox-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setSelectedWorkIndex(null)}
              role="dialog"
              aria-modal="true"
              aria-label={selectedWork.title}
            >
              <motion.div
                className={`lightbox-dialog ${selectedWork.mediaType === 'video' && !selectedWork.loop ? 'is-video' : ''}`}
                initial={{ opacity: 0, scale: 0.95, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ duration: 0.24, ease: easeSmooth }}
                onClick={event => event.stopPropagation()}
              >
                <button
                  type="button"
                  className="lightbox-close"
                  onClick={() => setSelectedWorkIndex(null)}
                  aria-label="Close preview"
                >
                  <X size={18} />
                </button>

                <div
                  className={`lightbox-media ${selectedWork.surface === 'dark' ? 'is-dark' : 'is-light'}`}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedWork.id}
                      className="lightbox-media-inner"
                      initial={{ opacity: 0, x: slideDir * 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: slideDir * -24 }}
                      transition={{ duration: 0.22, ease: easeSmooth }}
                    >
                      {selectedWork.mediaType === 'video' ? (
                        <video
                          src={selectedWork.src}
                          poster={selectedWork.poster}
                          controls
                          autoPlay
                          loop={Boolean(selectedWork.loop)}
                          muted={Boolean(selectedWork.loop)}
                          playsInline
                        />
                      ) : (
                        <img
                          src={selectedWork.src}
                          alt={`${selectedWork.title} — ${selectedWork.subtitle}`}
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {filteredWorks.length > 1 && (
                    <>
                      <button
                        type="button"
                        className="lightbox-nav prev"
                        onClick={() => stepLightbox(-1)}
                        aria-label="Previous work"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button
                        type="button"
                        className="lightbox-nav next"
                        onClick={() => stepLightbox(1)}
                        aria-label="Next work"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </>
                  )}
                </div>

                <div className="lightbox-info">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedWork.id}
                      className="lightbox-info-inner"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2, ease: easeSmooth }}
                    >
                      <div className="lightbox-top">
                        <span className="project-kind">{selectedWork.category}</span>
                        <span className="lightbox-counter">
                          {selectedWorkIndex + 1} / {filteredWorks.length}
                        </span>
                      </div>
                      <h3>{selectedWork.title}</h3>
                      <p className="lightbox-subtitle">{selectedWork.subtitle}</p>
                      <p className="lightbox-client">
                        <strong>Client / Context:</strong> {selectedWork.client}
                      </p>
                      <p className="lightbox-desc">{selectedWork.description}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}

export default App
