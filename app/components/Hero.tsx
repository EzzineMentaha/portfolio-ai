"use client";
import { useEffect, useRef, useState } from "react";
import { CATS, T, UPWORK, type Cat, type Lang } from "../data";

type Cable = { d: string; cat: Cat };

// Three patch cables: each starts at a word, passes behind the portrait and drops into the rack below.
export default function Hero({ lang, onPick, onProjects }: { lang: Lang; onPick: (c: Cat) => void; onProjects: () => void }) {
  const t = T[lang].hero;
  const root = useRef<HTMLElement>(null);
  const words = useRef<(HTMLElement | null)[]>([]);
  const [cables, setCables] = useState<Cable[]>([]);
  const [size, setSize] = useState({ w: 1, h: 1 });
  const [hot, setHot] = useState<Cat | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      const w = box.width;
      const h = box.height;
      const phone = w < 820;
      const next = t.words.map(([, cat], i) => {
        const r = words.current[i]!.getBoundingClientRect();
        const x = r.right - box.left + (phone ? 8 : 18);
        const y = r.top - box.top + r.height * 0.56;
        const gap = phone ? 13 : 30;
        // lanes line up with the right edge of the rack in the next section
        const wrap = Math.min(1560, w - 2 * Math.min(56, Math.max(17.6, w * 0.04)));
        const lane = (w + wrap) / 2 - (phone ? 16 : 40) - i * gap;
        const rad = phone ? 22 : 70;
        const straight = Math.max(x + 4, lane - rad);
        return { cat: cat as Cat, d: `M ${x} ${y} H ${straight} Q ${lane} ${y} ${lane} ${y + rad} V ${h + 4}` };
      });
      setSize({ w, h });
      setCables(next);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [t]);

  return (
    <section className="hero" ref={root}>
      <svg className="cables" viewBox={`0 0 ${size.w} ${size.h}`} aria-hidden="true">
        {cables.map((c) => (
          <g key={c.cat} className={hot && hot !== c.cat ? "dim" : ""} style={{ ["--c" as string]: CATS[c.cat].ink }}>
            <path d={c.d} className="cable" pathLength={1} />
            <path d={c.d} className="shine" />
            <path d={c.d} className={`packet ${hot === c.cat ? "fast" : ""}`} pathLength={100} />
          </g>
        ))}
      </svg>
      <h1 className={lang}>
        {t.words.map(([word, cat], i) => (
          <button
            key={cat}
            onClick={() => onPick(cat as Cat)}
            onMouseEnter={() => setHot(cat as Cat)}
            onMouseLeave={() => setHot(null)}
            onFocus={() => setHot(cat as Cat)}
            onBlur={() => setHot(null)}
            style={{ ["--c" as string]: CATS[cat as Cat].ink }}
          >
            <span ref={(e) => { words.current[i] = e; }}>{word}</span>
          </button>
        ))}
      </h1>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hero-me" src="/me-full.webp" alt="Mentaha Ezzine, standing" />
      <div className="hero-foot">
        <p className="intro">{t.intro}</p>
        <p className="open">{t.open}</p>
        <div className="cta">
          <a className="btn" href={UPWORK} target="_blank" rel="noopener noreferrer">{t.cta1}</a>
          <button className="btn line" onClick={onProjects}>{t.cta2}</button>
        </div>
      </div>
    </section>
  );
}
