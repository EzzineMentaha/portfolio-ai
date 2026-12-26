import { T, UPWORK, type Lang } from "../data";

// a quiet, still network behind the portrait
const DOTS: [number, number, string][] = [
  [70, 150, "#00875F"], [150, 300, "#00875F"], [40, 440, "#D65A78"], [190, 90, "#2F5FD0"], [430, 70, "#2F5FD0"],
  [560, 180, "#2F5FD0"], [470, 300, "#E3A008"], [590, 400, "#E3A008"], [500, 530, "#E3A008"], [120, 570, "#D65A78"],
];
const LINES: [number, number][] = [[0, 1], [0, 3], [1, 2], [1, 9], [2, 9], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [6, 8], [1, 6], [4, 6]];

export default function Hero({ lang }: { lang: Lang }) {
  const t = T[lang].hero;
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <h1>{t.title}</h1>
          <p className="intro">{t.intro}</p>
          <p className="open">{t.open}</p>
          <div className="cta">
            <a className="btn" href={UPWORK} target="_blank" rel="noopener noreferrer">{t.cta1}</a>
            <a className="btn line" href="mailto:ezzinemontahe@gmail.com">{t.mail}</a>
            <a className="more" href="#projects">{t.cta2}</a>
          </div>
        </div>
        <div className="hero-pic">
          <svg viewBox="0 0 630 640" aria-hidden="true">
            {LINES.map(([a, b]) => <line key={`${a}-${b}`} x1={DOTS[a][0]} y1={DOTS[a][1]} x2={DOTS[b][0]} y2={DOTS[b][1]} />)}
            {DOTS.map(([x, y, c]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill={c} />)}
          </svg>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/me-full.webp" alt={lang === "fr" ? "Mentaha Ezzine, debout, un câble réseau à la main" : "Mentaha Ezzine, standing, holding a network cable"} />
        </div>
      </div>
    </section>
  );
}
