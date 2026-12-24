"use client";
import { useEffect, useRef, useState } from "react";
import { CATS, CROSS_LINKS, PROJECTS, type Cat, type Lang } from "../data";

type MapNode = {
  id: string;
  kind: "center" | "hub" | "project";
  cat?: Cat;
  label: string;
  bx: number; // base position, 0..1 of the square
  by: number;
  r: number;
  phase: number;
  delay: number; // intro delay, 0..1
  nextPulse: number;
};
type Edge = { a: number; b: number; cat: Cat | "none"; bend: number; speed: number; offset: number; delay: number };

const HUB_ANGLE: Record<Cat, number> = { ai: 145, cloud: 35, build: 215, sec: 325 };
const ORDER: Cat[] = ["ai", "cloud", "sec", "build"];

const PLACE: Record<string, [number, number]> = {
  "hub-ai": [0.29, 0.29],
  "hub-cloud": [0.71, 0.29],
  "hub-build": [0.29, 0.68],
  "hub-sec": [0.71, 0.68],
  telegram: [0.41, 0.1],
  b2b: [0.23, 0.08],
  hubspot: [0.1, 0.2],
  personalizer: [0.1, 0.35],
  assistant: [0.12, 0.49],
  migration: [0.63, 0.08],
  openstack: [0.89, 0.22],
  exam: [0.1, 0.65],
  portfolio: [0.13, 0.82],
  grades: [0.33, 0.88],
  linuxsec: [0.88, 0.52],
  vuln: [0.9, 0.69],
  triage: [0.81, 0.86],
  soc: [0.59, 0.88],
};

function rng(seed: number) {
  let t = seed;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

function buildGraph() {
  const rand = rng(7);
  const nodes: MapNode[] = [];
  const edges: Edge[] = [];
  nodes.push({ id: "me", kind: "center", label: "", bx: 0.5, by: 0.5, r: 0, phase: 0, delay: 0, nextPulse: 0 });
  const hubIdx: Record<string, number> = {};
  ORDER.forEach((cat, ci) => {
    const ang = (HUB_ANGLE[cat] * Math.PI) / 180;
    hubIdx[cat] = nodes.length;
    nodes.push({ id: `hub-${cat}`, kind: "hub", cat, label: cat, bx: 0.5 + Math.cos(ang) * 0.25, by: 0.5 - Math.sin(ang) * 0.25, r: 12, phase: ci * 1.7, delay: 0.1 + ci * 0.05, nextPulse: 0 });
  });
  ORDER.forEach((cat) => {
    const hub = nodes[hubIdx[cat]];
    const ang = (HUB_ANGLE[cat] * Math.PI) / 180;
    const items = PROJECTS.filter((p) => p.cat === cat);
    items.forEach((p, i) => {
      const n = items.length;
      const spread = n === 1 ? 0 : -75 + (150 * i) / (n - 1);
      const a = ang + (spread * Math.PI) / 180;
      const dist = 0.2 + (i % 2) * 0.05;
      nodes.push({
        id: p.id,
        kind: "project",
        cat,
        label: p.short,
        bx: hub.bx + Math.cos(a) * dist,
        by: hub.by - Math.sin(a) * dist,
        r: 7.5,
        phase: rand() * 6,
        delay: 0.3 + (nodes.length / 20) * 0.6,
        nextPulse: 2000 + rand() * 4000,
      });
    });
  });

  // hand-placed layout: every label has its own space
  nodes.forEach((n) => {
    const at = PLACE[n.id];
    if (at) [n.bx, n.by] = at;
  });

  ORDER.forEach((cat, ci) => {
    const hi = hubIdx[cat];
    edges.push({ a: 0, b: hi, cat, bend: ci % 2 ? 0.03 : -0.03, speed: 0.00018 + ci * 0.00003, offset: ci * 0.25, delay: 0.1 + ci * 0.05 });
  });
  nodes.forEach((n, idx) => {
    if (n.kind !== "project") return;
    edges.push({ a: hubIdx[n.cat!], b: idx, cat: n.cat!, bend: (idx % 2 ? 1 : -1) * 0.018, speed: 0.00022 + (idx % 3) * 0.00004, offset: rand(), delay: n.delay });
  });
  CROSS_LINKS.forEach(([x, y], i) => {
    const a = nodes.findIndex((n) => n.id === x);
    const b = nodes.findIndex((n) => n.id === y);
    if (a < 0 || b < 0) return;
    edges.push({ a, b, cat: "none", bend: 0.05, speed: 0.00016, offset: i * 0.13, delay: 0.75 });
  });
  return { nodes, edges };
}

const ease = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

export default function NetworkMap({
  lang,
  active,
  onSelect,
  selected,
}: {
  lang: Lang;
  active: Cat | "all";
  onSelect: (id: string) => void;
  selected: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const graph = useRef(buildGraph());
  const activeRef = useRef(active);
  const selRef = useRef(selected);
  const hoverRef = useRef<number>(-1);
  const pointer = useRef({ x: 0.5, y: 0.5, inside: false });
  const [tip, setTip] = useState<{ x: number; y: number; id: string } | null>(null);
  const [photo, setPhoto] = useState(false);

  useEffect(() => {
    selRef.current = selected;
  }, [selected]);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setPhoto(true);
    img.src = "/me.jpg";
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { nodes, edges } = graph.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0;
    let H = 0;
    let S = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    let start = performance.now();
    const pulses: { x: number; y: number; t: number; color: string }[] = [];

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = rect.width;
      H = rect.height;
      S = Math.min(W, H);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw(performance.now() + 100000);
    };

    const pos = (n: MapNode, t: number) => {
      const px = (pointer.current.x - 0.5) * 0.018;
      const py = (pointer.current.y - 0.5) * 0.018;
      const depth = n.kind === "project" ? 1.4 : 0.8;
      const dx = reduced ? 0 : Math.sin(t * 0.0006 + n.phase) * 0.006;
      const dy = reduced ? 0 : Math.cos(t * 0.0005 + n.phase * 1.3) * 0.006;
      return {
        x: (W - S) / 2 + (n.bx + dx + px * depth) * S,
        y: (H - S) / 2 + (n.by + dy + py * depth) * S,
      };
    };

    const dimFor = (n: MapNode) => {
      const a = activeRef.current;
      if (a === "all" || n.kind === "center") return 1;
      return n.cat === a ? 1 : 0.16;
    };

    function draw(now: number) {
      const t = now - start;
      const intro = reduced ? 1 : Math.min(1, t / 2800);
      ctx!.clearRect(0, 0, W, H);
      const cx = W / 2;
      const cy = H / 2;

      // soft orbit rings
      ctx!.lineWidth = 1;
      [0.165, 0.29, 0.42].forEach((rr, i) => {
        ctx!.strokeStyle = `rgba(160,200,186,${0.14 - i * 0.03})`;
        ctx!.setLineDash(i === 1 ? [3, 7] : []);
        ctx!.beginPath();
        ctx!.arc(cx, cy, rr * S * ease(intro * 1.4), 0, Math.PI * 2);
        ctx!.stroke();
      });
      ctx!.setLineDash([]);

      // radar sweep, a quiet nod to security monitoring
      const conic = (ctx as CanvasRenderingContext2D & { createConicGradient?: (a: number, x: number, y: number) => CanvasGradient }).createConicGradient;
      if (conic && !reduced) {
        const g = conic.call(ctx, (t * 0.0004) % (Math.PI * 2), cx, cy);
        g.addColorStop(0, "rgba(61,220,151,0.20)");
        g.addColorStop(0.16, "rgba(61,220,151,0)");
        g.addColorStop(1, "rgba(61,220,151,0)");
        ctx!.fillStyle = g;
        ctx!.beginPath();
        ctx!.arc(cx, cy, 0.42 * S * ease(intro * 1.4), 0, Math.PI * 2);
        ctx!.fill();
      }

      const hov = hoverRef.current;
      const connected = new Set<number>();
      if (hov >= 0) {
        connected.add(hov);
        edges.forEach((e) => {
          if (e.a === hov) connected.add(e.b);
          if (e.b === hov) connected.add(e.a);
        });
      }

      // edges
      edges.forEach((e) => {
        const na = nodes[e.a];
        const nb = nodes[e.b];
        const prog = ease((intro - e.delay) / 0.25);
        if (prog <= 0) return;
        const pa = pos(na, t);
        const pb = pos(nb, t);
        const mx = (pa.x + pb.x) / 2;
        const my = (pa.y + pb.y) / 2;
        const nx = -(pb.y - pa.y);
        const ny = pb.x - pa.x;
        const len = Math.hypot(nx, ny) || 1;
        const qx = mx + (nx / len) * e.bend * S;
        const qy = my + (ny / len) * e.bend * S;
        const dim = Math.min(dimFor(na), dimFor(nb));
        const hot = hov >= 0 && (e.a === hov || e.b === hov);
        const color = e.cat === "none" ? "160,200,186" : hexToRgb(CATS[e.cat].color);
        ctx!.strokeStyle = `rgba(${color},${(hot ? 0.85 : e.cat === "none" ? 0.25 : 0.4) * dim * prog})`;
        ctx!.lineWidth = hot ? 1.8 : 1.1;
        ctx!.setLineDash(e.cat === "none" ? [2, 5] : []);
        ctx!.beginPath();
        ctx!.moveTo(pa.x, pa.y);
        const ex = pa.x + (pb.x - pa.x) * prog;
        const ey = pa.y + (pb.y - pa.y) * prog;
        ctx!.quadraticCurveTo(qx, qy, ex, ey);
        ctx!.stroke();
        ctx!.setLineDash([]);

        // data packets
        if (!reduced && prog >= 1) {
          const u = (((t * e.speed + e.offset) % 1) + 1) % 1;
          const k = e.a % 2 === 0 ? u : 1 - u;
          const bx = (1 - k) * (1 - k) * pa.x + 2 * (1 - k) * k * qx + k * k * pb.x;
          const by = (1 - k) * (1 - k) * pa.y + 2 * (1 - k) * k * qy + k * k * pb.y;
          const rgb = e.cat === "none" ? "61,220,151" : color;
          const glow = ctx!.createRadialGradient(bx, by, 0, bx, by, 9);
          glow.addColorStop(0, `rgba(${rgb},${0.9 * dim})`);
          glow.addColorStop(1, `rgba(${rgb},0)`);
          ctx!.fillStyle = glow;
          ctx!.beginPath();
          ctx!.arc(bx, by, 9, 0, Math.PI * 2);
          ctx!.fill();
        }
      });

      // security pulses ("inspected")
      if (!reduced) {
        nodes.forEach((n) => {
          if (n.cat === "sec" && n.kind === "project" && intro >= 1 && t > n.nextPulse) {
            const p = pos(n, t);
            pulses.push({ x: p.x, y: p.y, t, color: CATS.sec.color });
            n.nextPulse = t + 3500 + Math.random() * 4000;
          }
        });
      }
      for (let i = pulses.length - 1; i >= 0; i--) {
        const pu = pulses[i];
        const age = (t - pu.t) / 1400;
        if (age > 1) {
          pulses.splice(i, 1);
          continue;
        }
        ctx!.strokeStyle = `rgba(${hexToRgb(pu.color)},${0.5 * (1 - age)})`;
        ctx!.lineWidth = 1.5;
        ctx!.beginPath();
        ctx!.arc(pu.x, pu.y, 8 + age * 26, 0, Math.PI * 2);
        ctx!.stroke();
      }

      // nodes
      const small = W < 520;
      nodes.forEach((n, i) => {
        if (n.kind === "center") return;
        const prog = ease((intro - n.delay) / 0.2);
        if (prog <= 0) return;
        const p = pos(n, t);
        const dim = dimFor(n);
        const isHover = hov === i;
        const near = hov >= 0 && connected.has(i);
        const col = CATS[n.cat!].color;
        const rgb = hexToRgb(col);
        const rad = n.r * prog * (isHover ? 1.45 : near ? 1.15 : 1);

        if (n.kind === "hub") {
          // hexagon "switch" node
          const hexPath = (r: number, rot: number) => {
            ctx!.beginPath();
            for (let k = 0; k < 6; k++) {
              const ang = rot + (k * Math.PI) / 3;
              const px = p.x + Math.cos(ang) * r;
              const py = p.y + Math.sin(ang) * r;
              if (k === 0) ctx!.moveTo(px, py);
              else ctx!.lineTo(px, py);
            }
            ctx!.closePath();
          };
          const g2 = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad * 3.4);
          g2.addColorStop(0, `rgba(${rgb},${0.35 * dim})`);
          g2.addColorStop(1, `rgba(${rgb},0)`);
          ctx!.fillStyle = g2;
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, rad * 3.4, 0, Math.PI * 2);
          ctx!.fill();
          hexPath(rad * 1.5, Math.PI / 6);
          ctx!.fillStyle = `rgba(9,36,30,${dim})`;
          ctx!.fill();
          ctx!.strokeStyle = `rgba(${rgb},${dim})`;
          ctx!.lineWidth = 2;
          ctx!.stroke();
          hexPath(rad * 0.8, Math.PI / 6 + t * 0.0003);
          ctx!.fillStyle = `rgba(${rgb},${0.9 * dim})`;
          ctx!.fill();
          ctx!.font = `600 ${small ? 10 : 12}px 'Hanken Grotesk Variable', system-ui, sans-serif`;
          ctx!.textAlign = "center";
          const label = (lang === "fr" ? CATS[n.cat!].fr : CATS[n.cat!].en);
          const lx = p.x;
          const ly = small && p.y < cy ? p.y - rad * 1.5 - 16 : p.y + rad * 1.5 + 18;
          const tw = ctx!.measureText(label).width + 14;
          ctx!.fillStyle = `rgba(9,36,30,${0.92 * dim * prog})`;
          ctx!.beginPath();
          ctx!.roundRect(lx - tw / 2, ly - 10, tw, 20, 4);
          ctx!.fill();
          ctx!.strokeStyle = `rgba(${rgb},${0.5 * dim * prog})`;
          ctx!.lineWidth = 1;
          ctx!.stroke();
          ctx!.fillStyle = `rgba(${rgb},${dim * prog})`;
          ctx!.fillText(label, lx, ly + 3.5);
          return;
        }

        // project node: soft glow + ring + core
        const glow = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad * 3.2);
        glow.addColorStop(0, `rgba(${rgb},${0.45 * dim})`);
        glow.addColorStop(1, `rgba(${rgb},0)`);
        ctx!.fillStyle = glow;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, rad * 3.2, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.fillStyle = `rgba(9,36,30,${dim})`;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, rad, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.strokeStyle = `rgba(${rgb},${dim})`;
        ctx!.lineWidth = 2;
        ctx!.stroke();
        ctx!.fillStyle = `rgba(${rgb},${dim})`;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, rad * 0.42, 0, Math.PI * 2);
        ctx!.fill();

        if (selRef.current === n.id) {
          ctx!.strokeStyle = `rgba(255,255,255,${0.95 * dim})`;
          ctx!.lineWidth = 2;
          ctx!.beginPath();
          ctx!.arc(p.x, p.y, rad + 7, 0, Math.PI * 2);
          ctx!.stroke();
        }

        if (n.cat === "sec" && rad > 6) {
          // tiny lock shackle above security nodes
          ctx!.strokeStyle = `rgba(${rgb},${0.9 * dim})`;
          ctx!.lineWidth = 1.4;
          ctx!.beginPath();
          ctx!.arc(p.x, p.y - rad - 3.5, 2.6, Math.PI, 0);
          ctx!.stroke();
        }

        if (!small || isHover || selRef.current === n.id || (activeRef.current !== "all" && dim === 1)) {
          ctx!.font = `${isHover ? 600 : 500} ${small ? 11 : 12}px 'Hanken Grotesk Variable', system-ui, sans-serif`;
          ctx!.textAlign = "center";
          ctx!.fillStyle = `rgba(233,244,239,${(isHover ? 1 : 0.82) * dim * prog})`;
          ctx!.fillText(n.label, p.x, p.y + rad + 17);
        }
      });

      // center orbit ring (avatar itself is an HTML overlay)
      const cp = ease(intro * 3);
      ctx!.strokeStyle = `rgba(61,220,151,${0.6 * cp})`;
      ctx!.lineWidth = 1.5;
      ctx!.beginPath();
      ctx!.arc(cx, cy, Math.max(52, S * 0.128) * cp, 0, Math.PI * 2);
      ctx!.stroke();
    }

    const frame = (now: number) => {
      if (visible) draw(now);
      raf = requestAnimationFrame(frame);
    };

    const hit = (mx: number, my: number) => {
      const t = performance.now() - start;
      let found = -1;
      let best = 1e9;
      nodes.forEach((n, i) => {
        if (n.kind === "center") return;
        if (dimFor(n) < 0.5) return;
        const p = pos(n, t);
        const d = Math.hypot(p.x - mx, p.y - my);
        const reach = n.kind === "hub" ? 20 : 17;
        if (d < reach && d < best) {
          best = d;
          found = i;
        }
      });
      return found;
    };

    const onMove = (ev: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = ev.clientX - rect.left;
      const my = ev.clientY - rect.top;
      pointer.current = { x: mx / rect.width, y: my / rect.height, inside: true };
      const i = hit(mx, my);
      if (i !== hoverRef.current) {
        hoverRef.current = i;
        canvas.style.cursor = i >= 0 && nodes[i].kind === "project" ? "pointer" : "default";
        if (i >= 0 && nodes[i].kind === "project") {
          const p = pos(nodes[i], performance.now() - start);
          setTip({ x: p.x, y: p.y, id: nodes[i].id });
        } else setTip(null);
        if (reduced) draw(performance.now() + 100000);
      }
    };
    const onLeave = () => {
      hoverRef.current = -1;
      pointer.current = { x: 0.5, y: 0.5, inside: false };
      setTip(null);
      if (reduced) draw(performance.now() + 100000);
    };
    const onClick = (ev: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const i = hit(ev.clientX - rect.left, ev.clientY - rect.top);
      if (i >= 0 && nodes[i].kind === "project") onSelect(nodes[i].id);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    });
    io.observe(wrap);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("click", onClick as EventListener);
    resize();
    if (!reduced) raf = requestAnimationFrame(frame);
    else draw(performance.now() + 100000);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("click", onClick as EventListener);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const tipProject = tip ? PROJECTS.find((p) => p.id === tip.id) : null;

  return (
    <div className="map-wrap" ref={wrapRef}>
      <canvas ref={canvasRef} className="map-canvas" role="img" aria-label="Interactive map of my projects, grouped by AI automation, network and cloud, security and software" />
      <div className="map-avatar" aria-hidden="true">
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/me.jpg" alt="" />
        ) : (
          <span>M</span>
        )}
      </div>
      {tipProject && tip && (
        <div className="map-tip" style={{ left: tip.x, top: tip.y }}>
          <strong>{tipProject.title}</strong>
          <span>{tipProject[lang].metric}</span>
        </div>
      )}
    </div>
  );
}

function hexToRgb(hex: string) {
  const h = hex.replace("#", "");
  const n = parseInt(h, 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}
