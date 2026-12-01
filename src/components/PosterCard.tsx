import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { MediaItem } from "../data/media";
export function PosterCard({ item, index = 0 }: { item: MediaItem; index?: number }) {
  const [failed, setFailed] = useState(false);
  const reduce = useReducedMotion();
  return <motion.article aria-label={item.title} className={`poster-card tone-${item.tone}${failed ? " image-failed" : ""}`} initial={reduce ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.42, delay: Math.min(index % 4, 3) * 0.055 }}>
    <div className="poster-art" aria-hidden="true">{item.image && !failed && <img src={item.image} alt={item.alt ?? `${item.title} poster artwork`} loading="lazy" decoding="async" onError={() => setFailed(true)} />}<span className="poster-grain"/></div>
  </motion.article>;
}
