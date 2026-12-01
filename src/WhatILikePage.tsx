import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, ArrowUp, Menu, X } from "lucide-react";
import { anime, games, manhwa, movies, series } from "./data/media";
import { PosterCard } from "./components/PosterCard";
import { PosterGallery } from "./components/PosterGallery";

const navItems = [
  ["/#home", "Home"], ["/#about", "About"], ["/#experience", "Selected Work"], ["/whatilike", "What I Like"], ["/#contact", "Contact"],
];

export default function WhatILikePage() {
  const reduce = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return <>
    <header className="site-header"><a href="/#home" className="wordmark" aria-label="Yugen, back to home">YU<span>G</span>EN<i>.</i></a><div className="header-right"><span className="header-note"><span className="availability-dot"/>OPEN TO OPPORTUNITIES</span><button className="menu-trigger" aria-expanded={menuOpen} aria-controls="site-menu" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? "CLOSE" : "MENU"}<span className="menu-icon">{menuOpen ? <X size={16}/> : <Menu size={16}/>}</span></button></div></header>
    <AnimatePresence>{menuOpen && <><motion.button className="menu-scrim" aria-label="Close navigation" onClick={() => setMenuOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}/><motion.nav id="site-menu" ref={menuRef} className="menu-panel" aria-label="Main navigation" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>{navItems.map(([href, label]) => <a key={href} href={href} className={href === "/whatilike" ? "is-active" : ""} onClick={() => setMenuOpen(false)}>{label}<ArrowDownRight size={15}/></a>)}</motion.nav></>}</AnimatePresence>

    <main className="whatilike-page">
      <section className="whatilike-hero section-wrap">
        <motion.p className="eyebrow" initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45 }}>THE OTHER SIDE OF THE SCREEN</motion.p>
        <motion.h1 initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, delay: .08 }}>WHAT I<br/><span>LIKE<span className="period">.</span></span></motion.h1>
        <motion.p className="whatilike-intro" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, delay: .16 }}>Games, films, series, anime, and manhwa I come back to when I step away from the editor.</motion.p>
      </section>
      <section className="interests section-wrap section-block" aria-label="Personal interests">
        <div className="likes-category"><div className="category-heading"><div><span className="eyebrow">GAMES · COMPETITIVE</span><h2>First person shooters</h2></div><p>I like to play first person shooters mainly,<br/>but I also like story games.</p></div><div className="game-grid game-grid-three">{games.slice(0, 3).map((item, i) => <PosterCard key={item.id} item={item} index={i}/>)}</div></div>
        <div className="likes-category"><div className="category-heading"><div><span className="eyebrow">GAMES · SINGLE PLAYER</span><h2>Story games</h2></div><p>Rich worlds, big moments,<br/>and a good story to get lost in.</p></div><div className="game-grid game-grid-four">{games.slice(3).map((item, i) => <PosterCard key={item.id} item={item} index={i}/>)}</div></div>
        <div className="interest-galleries"><div className="interest-galleries-heading"><span className="eyebrow">WORLDS BETWEEN THE LINES</span><h2>Stories I keep coming back to</h2></div><PosterGallery items={anime} label="MY FAVORITE ANIME"/><PosterGallery items={manhwa} label="MY FAVORITE MANHWAS"/><PosterGallery items={movies} label="MOVIES"/><PosterGallery items={series} label="SERIES"/></div>
      </section>
    </main>
    <footer className="site-footer section-wrap whatilike-footer"><a href="/#home" className="wordmark" aria-label="Back to home">YU<span>G</span>EN<i>.</i></a><span>© {new Date().getFullYear()} SHIVAM CHITRANS</span><span>BUILT WITH CARE <b>✳</b></span><a href="/#home" className="back-top">BACK TO TOP <ArrowUp size={14}/></a></footer>
  </>;
}
