import { motion, useReducedMotion } from "motion/react";
export function SectionHeading({ eyebrow, title, id }: { eyebrow: string; title: string; id?: string }) {
  const reduce = useReducedMotion();
  return <motion.div id={id} className="section-heading" initial={reduce ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.55 }}><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div></motion.div>;
}
