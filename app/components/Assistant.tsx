"use client";
import { useEffect, useRef, useState } from "react";
import { T, type Lang } from "../data";

// the assistant is asked for plain text; this cleans up any markup that slips through and makes links clickable
function Text({ children }: { children: string }) {
  const clean = children
    .replace(/\[([^\]]+)\]\((?:mailto:)?([^)\s]+)\)/g, "$1: $2")
    .replace(/<(https?:[^>\s]+|[^>\s]+@[^>\s]+)>/g, "$1")
    .replace(/\*\*|__|`/g, "")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*[*•]\s+/gm, "- ");
  return clean.split(/(https?:\/\/[^\s)]*[^\s).,;:!?]|[\w.+-]+@[\w-]+\.[\w.-]*\w)/g).map((part, i) =>
    i % 2 ? (
      <a key={i} href={part.startsWith("http") ? part : `mailto:${part}`} target={part.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{part}</a>
    ) : (
      part
    )
  );
}

type Msg = { role: "user" | "assistant"; content: string };

export default function Assistant({ lang }: { lang: Lang }) {
  const t = T[lang].assistant;
  const [messages, setMessages] = useState<Msg[]>([{ role: "assistant", content: t.greet }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(() => Math.random().toString(36).substring(2, 10));
  const [touched, setTouched] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // keep the greeting in the current language until the visitor starts talking
  useEffect(() => {
    if (!touched) setMessages([{ role: "assistant", content: t.greet }]);
  }, [lang, touched, t.greet]);

  useEffect(() => {
    if (touched) box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading, touched]);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || loading) return;
    setTouched(true);
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next, sessionId, lang }),
      });
      const data = await res.json();
      setMessages([...next, { role: "assistant", content: data.reply || t.error }]);
    } catch {
      setMessages([...next, { role: "assistant", content: t.error }]);
    }
    setLoading(false);
  };

  return (
    <div className="chat">
      <div className="chat-head">
        <span className="chat-dot" />
        <span>Mentaha · AI</span>
      </div>
      <div className="chat-body" ref={box}>
        {messages.map((m, i) => (
          <div key={i} className={`bubble-row ${m.role}`}>
            <div className={`bubble ${m.role}`}><Text>{m.content}</Text></div>
          </div>
        ))}
        {loading && (
          <div className="bubble-row assistant">
            <div className="bubble assistant typing">
              <i /><i /><i />
            </div>
          </div>
        )}
      </div>
      {!touched && (
        <div className="chat-chips">
          {t.chips.map((c) => (
            <button key={c} onClick={() => send(c)}>
              {c}
            </button>
          ))}
        </div>
      )}
      <form
        className="chat-input"
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={t.placeholder} aria-label={t.placeholder} />
        <button type="submit" disabled={loading || !input.trim()}>
          {t.send}
        </button>
      </form>
      <p className="privacy">{t.privacy}</p>
    </div>
  );
}
