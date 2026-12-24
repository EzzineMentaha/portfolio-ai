"use client";
import { useCallback, useEffect, useState } from "react";
import { CATS, PROJECTS, SKILLS, T, UPWORK, type Cat, type Lang } from "../data";
import NetworkMap from "./NetworkMap";
import Assistant from "./Assistant";

const SECTIONS = ["services", "projects", "skills", "about", "journey", "contact"] as const;

// client-facing work first, then the labs
const ORDER = ["b2b", "telegram", "soc", "triage", "hubspot", "migration", "openstack", "personalizer", "assistant", "vuln", "linuxsec", "exam", "portfolio", "grades"];
const SORTED = [...PROJECTS].sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>("en");
  const [filter, setFilter] = useState<Cat | "all">("all");
  const [flash, setFlash] = useState<string | null>(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const t = T[lang];

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "fr" || saved === "en") setLang(saved);
      else if (navigator.language?.toLowerCase().startsWith("fr")) setLang("fr");
    } catch {}
    document.documentElement.classList.add("js");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lang", lang);
    } catch {}
  }, [lang]);

  // scroll reveal
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [lang]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCvOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const selectProject = useCallback((id: string) => {
    setFilter("all");
    setFlash(id);
    requestAnimationFrame(() => {
      document.getElementById(`p-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    window.setTimeout(() => setFlash(null), 2400);
  }, []);

  const go = (id: string) => {
    setMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const chips: (Cat | "all")[] = ["all", "ai", "cloud", "sec", "build"];
  const chipLabel = (c: Cat | "all") => (c === "all" ? t.projects.all : CATS[c][lang]);

  return (
    <>
      <header className="nav">
        <button className="brand" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Mentaha Ezzine">
          <span className="brand-mark">M</span>
          <span className="brand-name">Mentaha Ezzine</span>
        </button>
        <nav className={menu ? "open" : ""}>
          {SECTIONS.map((s) => (
            <button key={s} onClick={() => go(s)}>
              {t.nav[s]}
            </button>
          ))}
        </nav>
        <div className="nav-actions">
          <div className="lang" role="group" aria-label="Language">
            <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>EN</button>
            <button className={lang === "fr" ? "on" : ""} onClick={() => setLang("fr")}>FR</button>
          </div>
          <button className="btn ghost small hide-sm" onClick={() => setCvOpen(true)}>
            {t.nav.cv}
          </button>
          <a className="btn small" href={UPWORK} target="_blank" rel="noopener noreferrer">
            {t.nav.hire}
          </a>
          <button className="burger" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}>
            <span /><span />
          </button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="cmd">
              <span>{t.hero.cmd}</span>
              <i className="caret" />
            </p>
            <span className="pill">
              <i /> {t.hero.pill}
            </span>
            <h1>
              {t.hero.title1}
              <br />
              <em>{t.hero.title2}</em>
              <br />
              {t.hero.title3}
            </h1>
            <p className="lead">{t.hero.sub}</p>
            <div className="cta">
              <a className="btn" href={UPWORK} target="_blank" rel="noopener noreferrer">{t.hero.cta1} ↗</a>
              <button className="btn ghost" onClick={() => go("projects")}>{t.hero.cta2}</button>
              <button className="btn link-btn" onClick={() => setCvOpen(true)}>{t.hero.cta3} ↓</button>
            </div>
            <dl className="stats">
              {t.hero.stats.map(([n, l], i) => (
                <div key={i}>
                  <dt>{n || PROJECTS.length}</dt>
                  <dd>{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="hero-map">
            <NetworkMap lang={lang} active={filter} onSelect={selectProject} hint={t.hero.hint} />
            <div className="legend">
              {(Object.keys(CATS) as Cat[]).map((c) => (
                <button
                  key={c}
                  className={filter === c ? "on" : ""}
                  onClick={() => setFilter(filter === c ? "all" : c)}
                  style={{ ["--c" as string]: CATS[c].color }}
                >
                  <i /> {CATS[c][lang]}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="sec">
          <div className="wrap">
            <p className="eyebrow reveal">{t.services.label}</p>
            <h2 className="reveal">{t.services.title}</h2>
            <p className="reveal sub">{t.services.sub}</p>
            <div className="services">
              {t.services.items.map(([title, desc, cat]) => (
                <div key={title} className="card service reveal" style={{ ["--c" as string]: CATS[cat as Cat].color }}>
                  <span className="svc-icon" />
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
            <a className="btn reveal" href={UPWORK} target="_blank" rel="noopener noreferrer">
              {t.services.cta} ↗
            </a>
          </div>
        </section>

        <section id="projects" className="sec alt">
          <div className="wrap">
            <p className="eyebrow reveal">{t.projects.label}</p>
            <h2 className="reveal">{t.projects.title}</h2>
            <div className="chips reveal">
              {chips.map((c) => (
                <button
                  key={c}
                  className={filter === c ? "on" : ""}
                  onClick={() => setFilter(c)}
                  style={c === "all" ? undefined : { ["--c" as string]: CATS[c].color }}
                >
                  {c !== "all" && <i />} {chipLabel(c)}
                </button>
              ))}
            </div>
            <div className="projects">
              {SORTED.filter((p) => filter === "all" || p.cat === filter).map((p) => (
                <article
                  key={p.id}
                  id={`p-${p.id}`}
                  className={`card project ${flash === p.id ? "flash" : ""}`}
                  style={{ ["--c" as string]: CATS[p.cat].color }}
                >
                  <div className="p-top">
                    <span className="p-cat">
                      <i /> {CATS[p.cat][lang]}
                    </span>
                    <span className="p-metric">{p[lang].metric}</span>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p[lang].desc}</p>
                  <ul className="tags">
                    {p.tags.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <div className="p-links">
                    {p.link ? (
                      <a href={p.link} target="_blank" rel="noopener noreferrer">
                        {t.projects.code} ↗
                      </a>
                    ) : (
                      <span className="muted">{t.projects.soon}</span>
                    )}
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noopener noreferrer">
                        {t.projects.demo} ↗
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="sec">
          <div className="wrap">
            <p className="eyebrow reveal">{t.skills.label}</p>
            <h2 className="reveal">{t.skills.title}</h2>
            <div className="skills">
              {SKILLS.map((g) => (
                <div key={g.cat} className="card skill reveal" style={{ ["--c" as string]: CATS[g.cat].color }}>
                  <h3>
                    <i /> {g[lang]}
                  </h3>
                  <ul>
                    {g.items.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="sec alt">
          <div className="wrap about">
            <figure className="about-photo reveal">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/about.jpg" alt="Mentaha Ezzine" loading="lazy" />
            </figure>
            <div>
            <div className="reveal">
              <p className="eyebrow">{t.about.label}</p>
              <h2>{t.about.title}</h2>
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <p>{t.about.p3}</p>
            </div>
            <aside className="card glance reveal">
              <h3>{t.about.glance}</h3>
              <dl>
                {t.about.rows.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </aside>
            </div>
          </div>
        </section>

        <section id="journey" className="sec">
          <div className="wrap narrow">
            <p className="eyebrow reveal">{t.journey.label}</p>
            <h2 className="reveal">{t.journey.title}</h2>
            <ol className="timeline">
              {t.journey.items.map(([when, what, detail]) => (
                <li key={when} className="reveal">
                  <span className="when">{when}</span>
                  <h3>{what}</h3>
                  <p>{detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="assistant" className="sec alt">
          <div className="wrap two">
            <div className="reveal">
              <p className="eyebrow">{t.assistant.label}</p>
              <h2>{t.assistant.title}</h2>
              <p>{t.assistant.sub}</p>
            </div>
            <div className="reveal">
              <Assistant lang={lang} />
            </div>
          </div>
        </section>

        <section id="contact" className="sec">
          <div className="wrap center">
            <p className="eyebrow reveal">{t.contact.label}</p>
            <h2 className="reveal">{t.contact.title}</h2>
            <p className="reveal">{t.contact.sub}</p>
            <div className="contact reveal">
              {t.contact.rows.map(([k, v, href]) => (
                <a key={k} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="card">
                  <span>{k}</span>
                  <strong>{v}</strong>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <p>© 2026 Mentaha Ezzine · {t.footer}</p>
      </footer>

      {cvOpen && (
        <div className="modal" role="dialog" aria-modal="true" aria-label={t.cvModal.title} onClick={() => setCvOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>{t.cvModal.title}</h3>
            <p>{t.cvModal.sub}</p>
            <a className="btn" href="/cv-en.pdf" download="Mentaha-Ezzine-CV-EN.pdf">
              {t.cvModal.en}
            </a>
            <a className="btn ghost" href="/cv-fr.pdf" download="Mentaha-Ezzine-CV-FR.pdf">
              {t.cvModal.fr}
            </a>
            <button className="link" onClick={() => setCvOpen(false)}>
              {t.cvModal.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
