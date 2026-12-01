import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { PosterCard } from "./PosterCard";
import type { MediaItem } from "../data/media";
export function PosterGallery({ items, label, id, start = 4 }: { items: MediaItem[]; label: string; id?: string; start?: number }) {
  const [shown, setShown] = useState(start);
  const visible = items.slice(0, shown);
  return <div className="gallery" id={id}><div className="gallery-top"><h3>{label}</h3><span>{String(items.length).padStart(2, "0")} TITLES</span></div><div className="poster-grid">{visible.map((item, i) => <PosterCard key={item.id} item={item} index={i}/>)}</div>{shown < items.length && <button className="load-more" onClick={() => setShown((count) => Math.min(count + 4, items.length))}>LOAD MORE <ArrowDown size={14}/><span>{String(items.length - shown).padStart(2, "0")} REMAINING</span></button>}{shown >= items.length && <p className="gallery-end">— THAT’S THE COLLECTION —</p>}</div>;
}