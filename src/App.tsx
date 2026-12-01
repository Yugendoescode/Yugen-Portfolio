import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowDownRight, ArrowUp, Check, Copy, ExternalLink, Menu, X } from "lucide-react";
import { anime, games, manhwa, movies, series } from "./data/media";
import { experience } from "./data/experience";
import { SectionHeading } from "./components/SectionHeading";
import { PosterCard } from "./components/PosterCard";
import { PosterGallery } from "./components/PosterGallery";

const navItems = [
  ["home", "Home"], ["about", "About"], ["experience", "Experience"], ["likes", "What I Like"], ["fiction", "Fiction"], ["contact", "Contact"],
];
const profileRows = [["LOCATION", "Uttar Pradesh, India"], ["EDUCATION", "Computer Science & Engineering"], ["UNIVERSITY", "Bennett University"], ["LANGUAGES", "English · Hindi"], ["ONLINE IDENTITY", "Yugen"]];
const skills = ["JavaScript", "TypeScript", "HTML5 · CSS3", "React · Vite", "React Native · Expo", "Node.js · Express", "SQL · Prisma", "MySQL · SQLite", "Supabase"];

export default function App() {
  const reduce = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [copied, setCopied] = useState(false);
  const [activeExperienceIndex, setActiveExperienceIndex] = useState(0);
  const menuRef = useRef<HTMLDivElement>(null);
  const activeExperience = experience[activeExperienceIndex];

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.2, 0.5] });
    navItems.forEach(([id]) => { const section = document.getElementById(id); if (section) observer.observe(section); });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const copyEmail = async () => {
    await navigator.clipboard.writeText("shivamofficial2005@gmail.com");
    setCopied(true); window.setTimeout(() => setCopied(false), 2200);
  };
  const shareEmail = async () => {
    const url = "mailto:shivamofficial2005@gmail.com?subject=Let%E2%80%99s%20build%20something";
    if (navigator.share) {
      try { await navigator.share({ title: "Email Yugen", text: "Let's build something.", url }); } catch (error) { if (error instanceof Error && error.name !== "AbortError") window.location.href = url; }
    } else window.location.href = url;
  };
  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); setMenuOpen(false); };

  return <>
    <header className="site-header"><a href="#home" className="wordmark" aria-label="Yugen, back to top" onClick={() => setMenuOpen(false)}>YU<span>G</span>EN<i>.</i></a><div className="header-right"><span className="header-note"><span className="availability-dot"/>OPEN TO OPPORTUNITIES</span><button className="menu-trigger" aria-expanded={menuOpen} aria-controls="site-menu" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? "CLOSE" : "MENU"}<span className="menu-icon">{menuOpen ? <X size={16}/> : <Menu size={16}/>}</span></button></div></header>
    <AnimatePresence>{menuOpen && <><motion.button className="menu-scrim" aria-label="Close navigation" onClick={() => setMenuOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}/><motion.nav id="site-menu" ref={menuRef} className="menu-panel" aria-label="Main navigation" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>{navItems.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? "is-active" : ""} onClick={(event) => { event.preventDefault(); scrollTo(id); }}>{label}<ArrowDownRight size={15}/></a>)}</motion.nav></>}</AnimatePresence>

    <main>
      <section className="hero section-wrap" id="home"><div className="hero-topline"><span>BASED IN INDIA · IST</span></div><div className="hero-main"><motion.div className="hero-copy" initial={reduce ? false : "hidden"} animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.13, delayChildren: 0.18 } } }}><motion.p className="eyebrow hero-eyebrow" variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}>FULL STACK DEVELOPER <span>—</span> YUGEN</motion.p><motion.h1 variants={{ hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.7 } } }}>Hi, I’m<br/><span>Shivam<span className="period">.</span></span></motion.h1><motion.div className="hero-bottom" variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.55 } } }}><p>Full stack developer. Problem solver.<br/>Technology enthusiast.</p><a className="round-link" href="#about" aria-label="Scroll to about"><ArrowDown size={17}/></a></motion.div></motion.div><div className="hero-side" aria-hidden="true"><svg className="hero-triangle-art" viewBox="0 0 320 320" fill="none"><polygon className="triangle-outline triangle-one" points="160,18 302,284 18,284"/><polygon className="triangle-outline triangle-two" points="160,62 270,270 50,270"/><polygon className="triangle-outline triangle-three" points="160,103 238,252 82,252"/><path className="triangle-link" d="M18 284 160 18 270 270"/></svg><div className="hero-portrait"><img src="/images/yugen-profile.png" alt="Shivam Chitrans, known online as Yugen" width="160" height="205" fetchPriority="high"/></div><span className="hero-side-caption">BUILD WITH INTENTION</span></div></div><div className="hero-foot"><span>SCROLL TO EXPLORE</span><div className="scroll-line"><motion.i animate={reduce ? undefined : { scaleY: [0.3, 1, 0.3] }} transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}/></div></div></section>

      <section className="about section-wrap section-block" id="about"><SectionHeading eyebrow="A LITTLE INTRODUCTION" title="ABOUT ME"/><div className="about-layout"><div className="about-copy"><p className="about-lead">I build for the web, and I’m always curious about what’s next.</p><p>I’m a Full Stack Development student skilled in the MERN stack (MongoDB, Express.js, React, Node.js), with hands-on experience building responsive web applications and RESTful APIs. I have a strong foundation in Data Structures and Algorithms, and solve problems with Python and C++.</p><p>I care about writing clean, efficient code and keep learning modern web technologies. I’m actively looking for opportunities to apply my skills to real-world projects and grow as a full-stack developer.</p><p>Beyond software, I’m deeply interested in hardware technology. <span className="accent-line">I go by Yugen online.</span></p><div className="skills-block"><h3>SKILLS</h3><ul>{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></div></div><div className="profile-grid">{profileRows.map(([label, value], i) => <motion.div className="profile-row" key={label} initial={reduce ? false : { opacity: 0, x: 14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}><span>{label}</span><strong>{value}</strong></motion.div>)}</div></div></section>

      <section className="experience section-wrap section-block" id="experience"><SectionHeading eyebrow="EXPERIENCE & PROJECTS" title="EXPERIENCE"/><div className="experience-panel"><div className="experience-watermark">EX</div><div className="experience-tabs" role="tablist" aria-label="Experience and projects">{experience.map((item, index) => <button key={item.company} id={`experience-tab-${index}`} type="button" role="tab" aria-selected={activeExperienceIndex === index} aria-controls="experience-panel-content" className={activeExperienceIndex === index ? "experience-tab is-active" : "experience-tab"} onClick={() => setActiveExperienceIndex(index)}>{item.company}</button>)}</div>{activeExperience && <article className="experience-item" id="experience-panel-content" role="tabpanel" aria-labelledby={`experience-tab-${activeExperienceIndex}`}><div className="experience-meta"><span>{activeExperience.dates}</span><strong>{activeExperience.position}</strong></div><div className="experience-detail"><h3>{activeExperience.company}</h3><p>{activeExperience.description}</p>{activeExperience.highlights && <ul className="experience-highlights">{activeExperience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>}{activeExperience.skills.length > 0 && <div className="skill-list">{activeExperience.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>}{activeExperience.website && <a className="experience-link" href={activeExperience.website} target="_blank" rel="noreferrer">OPEN PROJECT <ExternalLink size={14}/></a>}</div></article>}<div className="experience-bottom"><span>ROOM TO GROW · SPACE TO BUILD</span><ArrowDownRight size={17}/></div></div></section>

      <section className="likes section-wrap section-block" id="likes"><SectionHeading eyebrow="THE OTHER SIDE OF THE SCREEN" title="WHAT I LIKE"/><p className="section-intro">When I’m away from the editor, there’s usually a controller nearby.</p><div className="likes-category"><div className="category-heading"><div><span className="eyebrow">COMPETITIVE</span><h3>First person shooters</h3></div><p>I like to play first person shooters mainly,<br/>but I also like story games.</p></div><div className="game-grid game-grid-three">{games.slice(0, 3).map((item, i) => <PosterCard key={item.id} item={item} index={i}/>)}</div></div><div className="likes-category"><div className="category-heading"><div><span className="eyebrow">SINGLE PLAYER</span><h3>Story games</h3></div><p>Rich worlds, big moments,<br/>and a good story to get lost in.</p></div><div className="game-grid game-grid-four">{games.slice(3).map((item, i) => <PosterCard key={item.id} item={item} index={i}/>)}</div></div></section>

      <section className="fiction section-wrap section-block" id="fiction"><SectionHeading eyebrow="WORLDS BETWEEN THE LINES" title={"MY FICTION\nCONSUMPTION"}/><p className="section-intro">Stories I come back to, characters that stay with me.</p><PosterGallery id="anime" items={anime} label="MY FAVORITE ANIME"/><PosterGallery id="manhwa" items={manhwa} label="MY FAVORITE MANHWAS"/><PosterGallery id="movie-gallery" items={movies} label="MOVIES"/><PosterGallery id="series-gallery" items={series} label="SERIES"/></section>

      <section className="contact section-wrap section-block" id="contact"><div className="contact-rule"/><div className="contact-top"><span className="eyebrow">YOUR TURN</span><span>HAVE A PROJECT IN MIND?</span></div><h2>LET’S BUILD<br/><span>SOMETHING.</span></h2><div className="contact-bottom"><p>I’m looking for the next challenge.<br/>Let’s make something worth using.</p><button className="contact-mail" onClick={shareEmail}><span>GET IN TOUCH</span><ArrowDownRight size={18}/></button></div><div className="contact-links"><a href="https://github.com/Yugendoescode" target="_blank" rel="noreferrer">GITHUB <ExternalLink size={13}/></a><a href="https://www.linkedin.com/in/shivam-chitrans2005/" target="_blank" rel="noreferrer">LINKEDIN <ExternalLink size={13}/></a><a href="mailto:shivamofficial2005@gmail.com">EMAIL <ExternalLink size={13}/></a><button onClick={copyEmail}>{copied ? <Check size={13}/> : <Copy size={13}/>} {copied ? "COPIED" : "COPY EMAIL"}</button></div></section>
    </main>
    <footer className="site-footer section-wrap"><a href="#home" className="wordmark" aria-label="Back to top">YU<span>G</span>EN<i>.</i></a><span>© {new Date().getFullYear()} SHIVAM CHITRANS</span><span>BUILT WITH CARE <b>✳</b></span><a href="https://www.themoviedb.org" target="_blank" rel="noreferrer" className="art-credit">ARTWORK CREDIT · TMDB</a><a href="#home" className="back-top">BACK TO TOP <ArrowUp size={14}/></a></footer>
  </>;
}
