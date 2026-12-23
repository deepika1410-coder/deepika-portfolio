import { AnimatePresence, MotionConfig, motion, useMotionValue, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { useEffect, useState, type ReactNode } from 'react'
import { Download, ExternalLink, Github, Linkedin, Mail } from './icons'
import ProfileCard from './ProfileCard'
import { about, certificates, experience, profile, projects, skills } from './data'

const resume = `${import.meta.env.BASE_URL}Deepika_E_Resume.pdf`

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6, ease: 'easeOut' }}>
      {children}
    </motion.div>
  )
}

function TiltCard({ children }: { children: ReactNode }) {
  const still = useReducedMotion()
  const x = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 })
  const y = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 })
  return (
    <motion.article className="card project" style={{ rotateX: x, rotateY: y, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (still || e.pointerType !== 'mouse') return
        const box = e.currentTarget.getBoundingClientRect()
        y.set(((e.clientX - box.left) / box.width - 0.5) * 9)
        x.set(-((e.clientY - box.top) / box.height - 0.5) * 9)
      }}
      onPointerLeave={() => { x.set(0); y.set(0) }}>
      {children}
    </motion.article>
  )
}

function RoleText() {
  const [i, setI] = useState(0)
  const still = useReducedMotion()
  useEffect(() => {
    if (still) return
    const id = setInterval(() => setI((n) => (n + 1) % profile.roles.length), 2600)
    return () => clearInterval(id)
  }, [still])
  return (
    <p className="role">
      <AnimatePresence mode="wait">
        <motion.span key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }}>
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </p>
  )
}

export default function App() {
  const still = !!useReducedMotion()
  const { scrollYProgress } = useScroll()
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' })
  const nav = (id: string, label: string) => (
    <a href={`#${id}`} onClick={(e) => { e.preventDefault(); go(id) }}>{label}</a>
  )

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      <header>
        <a href="#home" className="brand" onClick={(e) => { e.preventDefault(); go('home') }}>Deepika</a>
        <nav>{nav('about', 'About')}{nav('skills', 'Skills')}{nav('projects', 'Projects')}{nav('contact', 'Contact')}</nav>
      </header>

      <main>
        <section id="home" className="hero">
          <div>
            <h1 aria-label={`Hi, I'm ${profile.firstName}`}>
              <span aria-hidden="true" className="hello">Hi, I'm</span>
              <span aria-hidden="true" className="name">
                {[...profile.firstName].map((letter, i) => (
                  <motion.span key={i} initial={{ opacity: 0, y: 40, rotateX: -80 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: 0.2 + i * 0.08, duration: 0.6 }}>
                    {letter}
                  </motion.span>
                ))}
              </span>
            </h1>
            <RoleText />
            <p className="intro">{profile.intro}</p>
            <div className="actions">
              <button className="btn solid" onClick={() => go('projects')}>See my work</button>
              <a className="btn" href={resume} download="Deepika_E_Resume.pdf"><Download size={18} /> Download resume</a>
            </div>
          </div>
          <ProfileCard />
        </section>

        <section id="about">
          <h2>About me</h2>
          <Reveal className="about">
            <div>{about.map((text) => <p key={text}>{text}</p>)}</div>
          </Reveal>
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <div className="grid two">
            {skills.map((s) => (
              <Reveal key={s.group} className="card">
                <h3>{s.group}</h3>
                <ul className="chips">{s.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="grid three">
            {projects.map((p) => (
              <Reveal key={p.title} className="cell">
                <TiltCard>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <ul className="chips">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  {p.link && <a className="more" href={p.link} target="_blank" rel="noreferrer">View code <ExternalLink size={15} /></a>}
                </TiltCard>
              </Reveal>
            ))}
          </div>
          <a className="more" href={profile.github} target="_blank" rel="noreferrer">More on my GitHub <ExternalLink size={15} /></a>
        </section>

        <section id="experience">
          <h2>Training and certificates</h2>
          <Reveal className="timeline">
            <div>
              <h3>{experience.title}</h3>
              <p>{experience.place}</p>
              <p className="date">{experience.dates}</p>
            </div>
            {certificates.map((c) => (
              <div key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.issuer}</p>
                <p className="date">{c.date}</p>
                <a className="more" href={c.link} target="_blank" rel="noreferrer">Verify certificate <ExternalLink size={15} /></a>
              </div>
            ))}
          </Reveal>
          <p className="note">I also take part in datathons and hackathons.</p>
        </section>

        <section id="contact" className="contact">
          <Reveal>
            <h2>Let's connect</h2>
            <p>Have an opportunity, a hackathon team or a project idea? Write to me.</p>
            <div className="actions">
              <a className="btn solid" href={`mailto:${profile.email}`}><Mail size={18} /> Email me</a>
              <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
              <a className="btn" href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
            </div>
            <p className="note">{profile.email}</p>
          </Reveal>
        </section>
      </main>
      <footer>© 2026 {profile.name}</footer>
    </MotionConfig>
  )
}
