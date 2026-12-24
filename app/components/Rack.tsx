"use client";
import { useState } from "react";
import { CATS, SKILLS, T, UPWORK, usedIn, type Cat, type Lang } from "../data";

export default function Rack({ lang, onOpen }: { lang: Lang; onOpen: (id: string) => void }) {
  const t = T[lang].rack;
  const [port, setPort] = useState<Record<string, string>>({ ai: "n8n" });

  return (
    <section id="rack" className="rack-sec">
      <div className="wrap">
        <div className="head">
          <div className="drop" aria-hidden="true">
            {(["ai", "cloud", "sec"] as const).map((c) => <i key={c} style={{ ["--c" as string]: CATS[c].ink }} />)}
          </div>
          <h2>{t.title}</h2>
          <p>{t.sub}</p>
        </div>
        <div className="rack">
          {t.units.map(([cat, name, desc]) => {
            const items = SKILLS.find((s) => s.cat === cat)!.items;
            const open = port[cat];
            const uses = open ? usedIn(open) : [];
            return (
              <div className="unit" key={cat} style={{ ["--c" as string]: CATS[cat as Cat].color, ["--ci" as string]: CATS[cat as Cat].ink }}>
                <div className="plate">
                  <h3>{name}</h3>
                  <p>{desc}</p>
                </div>
                <div>
                  <ul className="ports">
                    {items.map((s) => (
                      <li key={s}>
                        <button aria-pressed={open === s} onClick={() => setPort(open === s ? {} : { [cat]: s })}>
                          <i className="jack" aria-hidden="true" />
                          <span>{s}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  {open && (
                    <div className="uses" role="status">
                      <strong>{open}</strong>
                      {uses.length ? (
                        <>
                          <span>{t.usedIn}</span>
                          {uses.map((p) => (
                            <button key={p.id} onClick={() => onOpen(p.id)}>{p.title}</button>
                          ))}
                        </>
                      ) : (
                        <span>{t.coursework}</span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <a className="btn" href={UPWORK} target="_blank" rel="noopener noreferrer">{t.cta}</a>
      </div>
    </section>
  );
}
