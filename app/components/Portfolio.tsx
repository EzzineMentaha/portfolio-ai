"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { CATS, PROJECTS, SKILLS, T, UPWORK, type Cat, type Lang } from "../data";
import Hero from "./Hero";
import NetworkMap from "./NetworkMap";
import Assistant from "./Assistant";

const SECTIONS = ["services", "projects", "about", "contact"] as const;

// client-facing work first, then the labs
const ORDER = ["b2b", "telegram", "soc", "triage", "hubspot", "migration", "openstack", "personalizer", "assistant", "vuln", "linuxsec", "exam", "portfolio", "grades"];
const SORTED = [...PROJECTS].sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));

export default function Portfolio({ lang }: { lang: Lang }) {
  const router = useRouter();
  const [filter, setFilter] = useState<Cat | "all">("all");
  const [sel, setSel] = useState(SORTED[0].id);
  const [here, setHere] = useState("");
  const [menu, setMenu] = useState(false);
  const cv = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLElement>(null);
  const t = T[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    if (lang !== "en") return;
    // first visit with a French browser, or French chosen earlier
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "fr" || (!saved && navigator.language?.toLowerCase().startsWith("fr"))) router.replace("/fr" + location.hash);
    } catch {}
  }, [lang, router]);

  const other: Lang = lang === "en" ? "fr" : "en";
  const saveLang = () => {
    try {
      localStorage.setItem("lang", other);
    } catch {}
  };

  // highlight the section being read in the menu
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setHere(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("section").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const list = filter === "all" ? SORTED : SORTED.filter((p) => p.cat === filter);
  const pickCat = (c: Cat | "all") => {
    setFilter(c);
    const first = c === "all" ? SORTED[0] : SORTED.find((p) => p.cat === c)!;
    setSel(first.id);
  };
  const fromMap = useCallback((id: string) => {
    setSel(id);
    if (window.innerWidth < 960) panel.current?.scrollIntoView({ block: "nearest" });
  }, []);

  const p = PROJECTS.find((x) => x.id === sel)!;
  const at = Math.max(0, list.findIndex((x) => x.id === sel));
  const step = (n: number) => setSel(list[(at + n + list.length) % list.length].id);

  return (
    <div id="top" lang={lang}>
      <header className="nav">
        <a className="brand" href="#top">Mentaha Ezzine</a>
        <nav className={menu ? "open" : ""}>
          {SECTIONS.map((s) => (
            <a key={s} href={`#${s}`} aria-current={here === s ? "location" : undefined} onClick={() => setMenu(false)}>{t.nav[s]}</a>
          ))}
        </nav>
        <div className="nav-side">
          <Link className="plain" href={other === "fr" ? "/fr" : "/"} hrefLang={other} lang={other} onClick={saveLang}>
            {lang === "en" ? "Français" : "English"}
          </Link>
          <button className="btn small" onClick={() => cv.current?.showModal()}>{t.nav.cv}</button>
          <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}><span /><span /></button>
        </div>
      </header>

      <main>
        <Hero lang={lang} />

        <section id="services" className="services">
          <div className="wrap">
            <h2>{t.services.title}</h2>
            <ul>
              {t.services.units.map(([cat, name, desc]) => (
                <li key={cat} style={{ ["--c" as string]: CATS[cat].ink }}>
                  <h3>{name}</h3>
                  <p>{desc}</p>
                  <p className="tools">{SKILLS.find((s) => s.cat === cat)!.items.join(", ")}</p>
                </li>
              ))}
            </ul>
            <a className="btn" href={UPWORK} target="_blank" rel="noopener noreferrer">{t.services.cta}</a>
          </div>
        </section>

        <section id="demos" className="demos">
          <div className="wrap">
            <div className="head">
              <h2>{t.demos.title}</h2>
              <p>{t.demos.sub}</p>
            </div>
            <ul>
              {t.demos.items.map(([name, desc, cta, href]) => (
                <li key={href}>
                  <h3>{name}</h3>
                  <p>{desc}</p>
                  <a className="btn" href={href} target="_blank" rel="noopener noreferrer">{cta}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="projects" className="net">
          <div className="wrap">
            <div className="head">
              <h2>{t.projects.title}</h2>
              <p>{t.projects.sub}</p>
            </div>
            <div className="chips">
              {(["all", "ai", "cloud", "sec", "build"] as const).map((c) => (
                <button key={c} aria-pressed={filter === c} onClick={() => pickCat(c)} style={c === "all" ? undefined : { ["--c" as string]: CATS[c].color }}>
                  {c === "all" ? t.projects.all : CATS[c][lang]}
                </button>
              ))}
            </div>
            <div className="net-grid">
              <NetworkMap lang={lang} active={filter} selected={sel} onSelect={fromMap} />
              <article className="panel" ref={panel} style={{ ["--c" as string]: CATS[p.cat].color }} aria-live="polite">
                <p className="metric">{p[lang].metric}</p>
                <h3>{p.title}</h3>
                <p>{p[lang].desc}</p>
                <p className="stack">{p.tags.join(", ")}</p>
                <div className="acts">
                  {p.link ? <a className="btn line" href={p.link} target="_blank" rel="noopener noreferrer">{t.projects.code}</a> : <span>{t.projects.soon}</span>}
                </div>
                <div className="step">
                  <button onClick={() => step(-1)} aria-label={t.projects.prev}>←</button>
                  <span>{at + 1} / {list.length}</span>
                  <button onClick={() => step(1)} aria-label={t.projects.next}>→</button>
                </div>
              </article>
            </div>
            <ul className="index">
              {list.map((x) => (
                <li key={x.id}>
                  <button aria-pressed={x.id === sel} onClick={() => { setSel(x.id); panel.current?.scrollIntoView({ block: "center" }); }} style={{ ["--c" as string]: CATS[x.cat].color }}>
                    <b>{x.title}</b>
                    <span>{x[lang].metric}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="about">
          <div className="wrap about-grid">
            <div>
              <h2>{t.about.title}</h2>
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <p>{t.about.p3}</p>
              <dl className="facts">
                {t.about.rows.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
            </div>
            <figure>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/me-half.webp" alt="Mentaha Ezzine" loading="lazy" />
            </figure>
          </div>
          <div className="wrap path">
            <h2>{t.journey.title}</h2>
            <ol>
              {t.journey.items.map(([when, what, detail]) => (
                <li key={when}>
                  <time>{when}</time>
                  <div><h3>{what}</h3><p>{detail}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap contact-grid">
            <div>
              <h2>{t.contact.title}</h2>
              <p>{t.contact.sub}</p>
              <a className="btn light" href={UPWORK} target="_blank" rel="noopener noreferrer">{t.hero.cta1}</a>
              <dl>
                {t.contact.rows.slice(1).map(([k, v, href]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd><a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{v}</a></dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3>{t.assistant.title}</h3>
              <Assistant lang={lang} />
            </div>
          </div>
          <p className="foot wrap">© 2026 Mentaha Ezzine. {t.footer}.</p>
        </section>
      </main>

      <dialog ref={cv} className="cv" onClick={(e) => e.target === e.currentTarget && cv.current?.close()}>
        <div>
          <h3>{t.cvModal.title}</h3>
          <a className="btn" href="/cv-en.pdf" download="Mentaha-Ezzine-CV-EN.pdf">{t.cvModal.en}</a>
          <a className="btn" href="/cv-fr.pdf" download="Mentaha-Ezzine-CV-FR.pdf">{t.cvModal.fr}</a>
          <button className="plain" onClick={() => cv.current?.close()}>{t.cvModal.close}</button>
        </div>
      </dialog>
    </div>
  );
}
