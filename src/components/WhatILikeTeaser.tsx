import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { anime, games, manhwa, movies } from "../data/media";

type PreviewPosition = { left: number; top: number };

export function WhatILikeTeaser() {
  const reduce = useReducedMotion();
  const [position, setPosition] = useState<PreviewPosition>({ left: 0, top: 0 });
  const [visible, setVisible] = useState(false);
  const movePreview = (clientX: number, clientY: number) => {
    const width = 264;
    const height = 174;
    setPosition({
      left: Math.max(12, Math.min(clientX + 22, window.innerWidth - width - 12)),
      top: Math.max(12, Math.min(clientY + 18, window.innerHeight - height - 12)),
    });
  };
  const previewItems = [games[0], anime[0], manhwa[1], movies[2]];

  return <>
    <a className="whatilike-teaser" href="/whatilike"
      onMouseEnter={(event) => { movePreview(event.clientX, event.clientY); setVisible(true); }}
      onMouseMove={(event) => movePreview(event.clientX, event.clientY)}
      onMouseLeave={() => setVisible(false)}
      onFocus={(event) => { const rect = event.currentTarget.getBoundingClientRect(); movePreview(rect.left + rect.width * .62, rect.top + rect.height * .5); setVisible(true); }}
      onBlur={() => setVisible(false)}>
      <span className="whatilike-teaser-copy"><span className="eyebrow">WHEN I STEP AWAY FROM THE EDITOR</span><strong>What I Like</strong><span>Games, stories, films & more</span></span>
      <span className="whatilike-teaser-arrow" aria-hidden="true"><ArrowUpRight size={22}/></span>
    </a>
    <AnimatePresence>{visible && <motion.aside className="whatilike-preview" aria-hidden="true" style={{ left: position.left, top: position.top }} initial={reduce ? false : { opacity: 0, scale: .94, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .96, y: 5 }} transition={{ duration: .16 }}>
      <div className="whatilike-preview-images">{previewItems.map((item) => <span key={item.id} className="whatilike-preview-image">{item.image && <img src={item.image} alt=""/>}</span>)}</div>
      <div className="whatilike-preview-meta"><span>ON MY OFF HOURS</span><strong>Games · Anime · Manhwa</strong><small>Movies · Series · Story games</small></div>
    </motion.aside>}</AnimatePresence>
  </>;
}
