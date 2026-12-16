"use client";

import { useEffect, useRef, useState } from "react";
import ChatWidget from "./components/ChatWidget";

const SKILLS = [
  { name: "n8n", icon: "https://cdn.simpleicons.org/n8n/EA4B71" },
  { name: "OpenAI", icon: "https://cdn.simpleicons.org/openai/ffffff" },
  { name: "Linux", icon: "https://cdn.simpleicons.org/linux/ffffff" },
  { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/F7DF1E" },
  { name: "Java", icon: "https://cdn.simpleicons.org/openjdk/ffffff" },
  { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql/4479A1" },
  { name: "Git", icon: "https://cdn.simpleicons.org/git/F05032" },
  { name: "Telegram", icon: "https://cdn.simpleicons.org/telegram/26A5E4" },
  { name: "Spring Boot", icon: "https://cdn.simpleicons.org/springboot/6DB33F" },
  { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB" },
  { name: "Groq", icon: "https://cdn.simpleicons.org/groq/ffffff" },
  { name: "GitHub", icon: "https://cdn.simpleicons.org/github/ffffff" },
  { name: "Docker", icon: "https://cdn.simpleicons.org/docker/2496ED" },
  { name: "Kali Linux", icon: "https://cdn.simpleicons.org/kalilinux/557C94" },
  { name: "Wireshark", icon: "https://cdn.simpleicons.org/wireshark/1679A7" },
  { name: "Cisco", icon: "https://cdn.simpleicons.org/cisco/049fd9" },
  { name: "Nginx", icon: "https://cdn.simpleicons.org/nginx/009639" },
  { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/4169E1" },
  { name: "FastAPI", icon: "https://cdn.simpleicons.org/fastapi/009688" },
];

const PROJECTS = [
  {
    title: "B2B Email Automation",
    desc: "AI-powered prospecting system — automated personalized outreach using n8n + Groq + Brevo. Google Sheets as CRM, 100+ contacts, dynamic AI-generated emails in French.",
    tags: ["n8n", "Groq API", "Brevo"],
    cat: "ai",
    badge: "Client Work",
    link: "#",
    metric: "100+ contacts automated",
  },
  {
    title: "Network Alert Triage",
    desc: "Random Forest attack detector (CIC-IDS2017) tested on traffic from my own VirtualBox lab. It flagged 1000 of 1001 flows in a scan it had never seen, and an LLM agent explains each alert with a severity and a next step.",
    tags: ["Python", "scikit-learn", "FastAPI", "Streamlit", "Docker"],
    cat: "net",
    badge: "Security + ML",
    link: "https://github.com/EzzineMentaha/network-alert-triage",
    metric: "1000/1001 flows flagged",
  },
  {
    title: "HubSpot Lead Automation",
    desc: "Portfolio project: n8n validates incoming leads from a webhook, creates HubSpot contacts and deals, logs to Google Sheets and sends Slack alerts. Tested end-to-end.",
    tags: ["n8n", "HubSpot", "Slack", "Google Sheets"],
    cat: "ai",
    badge: "AI Automation",
    link: "https://github.com/EzzineMentaha/hubspot-lead-automation",
    metric: "Lead → CRM → Slack",
  },
  {
    title: "Home SOC Lab: Wazuh & MITRE ATT&CK",
    desc: "Home Security Operations Center that detects simulated attacks, auto-blocks brute-force IPs, and tickets alerts into a real GLPI service desk through n8n, with a Grafana dashboard measuring detection latency.",
    tags: ["Wazuh", "MITRE ATT&CK", "Suricata", "GLPI", "n8n", "Grafana"],
    cat: "net",
    badge: "Security",
    link: "https://github.com/EzzineMentaha/home-soc-lab",
    metric: "6 ATT&CK techniques",
  },
  {
    title: "Telegram AI Support Bot",
    desc: "Support bot with conversation memory, FAQ matching, smart escalation and Google Sheets logging. Upgraded to a ReAct AI agent with live web search through Tavily MCP. Self-hosted on AWS EC2 with Nginx, SSL and PM2.",
    tags: ["n8n", "Groq API", "Telegram", "Tavily MCP"],
    cat: "ai",
    badge: "AI Automation",
    link: "https://github.com/EzzineMentaha/telegram-ai-support-bot",
    demo: "https://mentaha-ai-demos.vercel.app/chatbot/",
    metric: "ReAct AI agent",
  },
  {
    title: "OpenStack Private Cloud Lab",
    desc: "Single-node private cloud on DevStack (Keystone, Nova, Neutron/OVN, Glance, Horizon) with an isolated network, router and instance, plus 11 documented troubleshooting fixes.",
    tags: ["OpenStack", "DevStack", "VirtualBox", "Linux"],
    cat: "net",
    badge: "Cloud",
    link: "https://github.com/EzzineMentaha/openstack-private-cloud-lab",
    metric: "Private cloud lab",
  },
  {
    title: "n8n Cloud Migration",
    desc: "Moved a self-hosted n8n stack from DigitalOcean to Azure to AWS EC2 (Ubuntu 24.04, t3.micro): Nginx with Let's Encrypt SSL, PM2, Elastic IP, swap and EBS tuning, DNS and webhook fixes so the Telegram bots kept working.",
    tags: ["AWS EC2", "Nginx", "Linux", "DNS"],
    cat: "net",
    badge: "Cloud",
    link: "#",
    metric: "DO → Azure → AWS",
  },
  {
    title: "Vuln Triage Pipeline",
    desc: "Python pipeline: nmap scan → XML parser → NVD API CVE lookup → Markdown/JSON report. Tested against Metasploitable 2.",
    tags: ["Python", "nmap", "NVD API"],
    cat: "net",
    badge: "Security",
    link: "https://github.com/EzzineMentaha/vuln-triage-pipeline",
    metric: "nmap → NVD → report",
  },
  {
    title: "Lead Personalizer",
    desc: "Python script that reads a CSV of leads, writes a personalized opener for each one with an LLM, and exports the enriched CSV.",
    tags: ["Python", "Groq API", "CSV"],
    cat: "ai",
    badge: "AI Automation",
    link: "https://github.com/EzzineMentaha/lead-personalizer",
    demo: "https://mentaha-ai-demos.vercel.app/lead-followup/",
    metric: "CSV in → CSV out",
  },
  {
    title: "Exam Monitoring System",
    desc: "Academic team project: real-time exam supervision (FastAPI, WebSocket, C# client, PostgreSQL). My part: the instructor dashboard in HTML/CSS/JS with live WebSocket updates, JWT login and blacklist management.",
    tags: ["JavaScript", "WebSocket", "JWT", "FastAPI"],
    cat: "dev",
    badge: "Full Stack",
    link: "https://github.com/EzzineMentaha/exam-monitor-system",
    metric: "Team project · front-end"
  },
  {
    title: "Linux Security Lab",
    desc: "Ubuntu server hardening with SSH configuration, firewall rules, and automated Trivy vulnerability scanning with Jira reporting.",
    tags: ["Linux", "Bash", "Security"],
    cat: "net",
    badge: "Security",
    link: "https://github.com/EzzineMentaha",
    metric: "Hardened server",
  },
  {
    title: "Home AI Assistant",
    desc: "Personal Telegram bot with LLM integration, conversation memory, PDF reading, and multi-command support (/study /translate /cook /clear). Fully multilingual: EN, FR, AR.",
    tags: ["n8n", "Groq API", "Telegram"],
    cat: "ai",
    badge: "AI Automation",
    link: "https://github.com/EzzineMentaha/home-ai-assistant",
    metric: "3 languages supported",
  },
  {
    title: "Portfolio AI",
    desc: "This site — Next.js portfolio with an embedded AI assistant that answers questions about my work and logs conversations to Google Sheets.",
    tags: ["Next.js", "Groq API", "Vercel"],
    cat: "ai",
    badge: "AI + Web",
    link: "https://github.com/EzzineMentaha/portfolio-ai",
    metric: "Live AI chat",
  },
  {
    title: "Student Grade Tracker",
    desc: "Full-stack CRUD web app with student dashboard, grade calculations, and averages. Spring Boot + Thymeleaf + MySQL.",
    tags: ["Spring Boot", "MySQL", "Java"],
    cat: "dev",
    badge: "Full Stack",
    link: "https://github.com/EzzineMentaha/student-grade-tracker",
    metric: "Full-stack app",
  },
];


export default function Home() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@300;400;500;600;700&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }

        :root {
          --dark: #080808;
          --dark-2: #0f0f0f;
          --dark-3: #161616;
          --dark-4: #1e1e1e;
          --sage: #6B8F6E;
          --sage-light: #8fb892;
          --sage-glow: rgba(107,143,110,0.15);
          --pink: #C4728A;
          --pink-light: #d98fa3;
          --pink-glow: rgba(196,114,138,0.15);
          --cream: #e8e0d0;
          --text: #c8c4be;
          --text-muted: #8a8580;
          --border: rgba(255,255,255,0.08);
        }

        html { scroll-behavior: smooth; }

        body {
          background: var(--dark);
          color: var(--text);
          font-family: 'DM Sans', sans-serif;
          font-weight: 300;
          overflow-x: hidden;
          cursor: none;
        }

        .chakra { font-family: 'Chakra Petch', sans-serif; }

        /* CUSTOM CURSOR */
        .cursor-dot {
          width: 6px; height: 6px;
          background: var(--sage);
          border-radius: 50%;
          position: fixed;
          pointer-events: none;
          z-index: 9999;
          transform: translate(-50%, -50%);
          transition: transform 0.1s ease;
        }

        .cursor-ring {
          width: 32px; height: 32px;
          border: 1px solid rgba(107,143,110,0.5);
          border-radius: 50%;
          position: fixed;
          pointer-events: none;
          z-index: 9998;
          transform: translate(-50%, -50%);
          transition: all 0.15s ease;
        }

        /* SCROLL REVEAL */
        .reveal {
          opacity: 0;
          transform: translateY(32px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }
        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.2s; }
        .reveal-delay-3 { transition-delay: 0.3s; }
        .reveal-delay-4 { transition-delay: 0.4s; }

        /* ANIMATIONS */
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(24px); }
          to { opacity:1; transform:translateY(0); }
        }
        @keyframes blink {
          0%,100% { opacity:1; } 50% { opacity:0; }
        }
        @keyframes marquee {
          from { transform:translateX(0); }
          to { transform:translateX(-50%); }
        }
        @keyframes float {
          0%,100% { transform:translateY(0); }
          50% { transform:translateY(-8px); }
        }
        @keyframes pulse-glow {
          0%,100% { box-shadow: 0 0 20px rgba(107,143,110,0.2); }
          50% { box-shadow: 0 0 40px rgba(107,143,110,0.4); }
        }
        @keyframes grid-fade {
          from { opacity:0; } to { opacity:1; }
        }
        @keyframes scanline {
          from { transform: translateY(-100%); }
          to { transform: translateY(100vh); }
        }

        .fade-up { animation: fadeUp 0.8s ease forwards; opacity:0; }
        .d1{animation-delay:0.1s} .d2{animation-delay:0.25s}
        .d3{animation-delay:0.4s} .d4{animation-delay:0.55s}
        .d5{animation-delay:0.7s}

        .cursor-blink {
          display:inline-block; width:3px; height:0.8em;
          background:var(--sage); margin-left:4px;
          vertical-align:middle;
          animation: blink 1s step-end infinite;
        }

        /* NAV */
        nav {
          position: fixed; top:0; left:0; right:0; z-index:100;
          padding: 1.1rem 3rem;
          display: flex; justify-content:space-between; align-items:center;
          background: rgba(8,8,8,0.85);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
        }

        .nav-logo {
          font-family:'Chakra Petch',sans-serif;
          font-size:1rem; font-weight:700;
          letter-spacing:0.12em; color:#fff;
        }

        .nav-links { display:flex; gap:2.5rem; align-items:center; }

        .nav-link {
          font-family:'Chakra Petch',sans-serif;
          font-size:0.78rem; font-weight:500;
          letter-spacing:0.08em; text-transform:uppercase;
          color:var(--text-muted); text-decoration:none;
          transition:color 0.2s;
          position:relative;
        }
        .nav-link::after {
          content:''; position:absolute; bottom:-4px; left:0;
          width:0; height:1px; background:var(--sage);
          transition:width 0.3s ease;
        }
        .nav-link:hover { color:#fff; }
        .nav-link:hover::after { width:100%; }

        .btn-hire {
          font-family:'Chakra Petch',sans-serif;
          font-size:0.78rem; font-weight:600;
          letter-spacing:0.1em; text-transform:uppercase;
          color:#fff; text-decoration:none;
          padding:0.6rem 1.4rem;
          border:1px solid var(--sage);
          border-radius:4px;
          transition:all 0.3s ease;
          position:relative; overflow:hidden;
        }
        .btn-hire::before {
          content:''; position:absolute; inset:0;
          background:var(--sage); transform:translateX(-100%);
          transition:transform 0.3s ease;
        }
        .btn-hire:hover::before { transform:translateX(0); }
        .btn-hire span { position:relative; z-index:1; }

        /* HERO */
        .hero {
          min-height:100vh;
          display:flex; flex-direction:column; justify-content:center;
          padding: 8rem 3rem 4rem;
          position:relative; overflow:hidden;
        }

        .hero-grid {
          position:absolute; inset:0;
          background-image:
            linear-gradient(rgba(107,143,110,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(107,143,110,0.04) 1px, transparent 1px);
          background-size: 80px 80px;
          animation: grid-fade 2s ease forwards;
        }

        .hero-glow {
          position:absolute;
          width:600px; height:600px;
          background:radial-gradient(circle, rgba(107,143,110,0.08) 0%, transparent 70%);
          border-radius:50%;
          top:50%; left:50%;
          transform:translate(-50%,-50%);
          pointer-events:none;
        }

        .hero-scanline {
          position:absolute; left:0; right:0;
          height:1px;
          background:linear-gradient(to right, transparent, rgba(107,143,110,0.3), transparent);
          animation: scanline 8s linear infinite;
          pointer-events:none;
        }

        .hero-inner {
          max-width:1200px; margin:0 auto; width:100%;
          position:relative; z-index:1;
          display:flex; flex-direction:column; align-items:center;
          text-align:center;
        }

        .hero-badge {
          display:inline-flex; align-items:center; gap:0.6rem;
          font-family:'Chakra Petch',sans-serif;
          font-size:0.72rem; font-weight:600;
          letter-spacing:0.2em; text-transform:uppercase;
          color:var(--pink-light); margin-bottom:2rem;
          padding:0.4rem 1rem;
          border:1px solid rgba(196,114,138,0.3);
          border-radius:100px;
          background:rgba(196,114,138,0.05);
        }

        .hero-dot {
          width:6px; height:6px; border-radius:50%;
          background:var(--pink);
          box-shadow: 0 0 8px var(--pink);
          animation: pulse-glow 2s ease infinite;
        }

        .hero-title {
          font-family:'Chakra Petch',sans-serif;
          font-size:clamp(3rem, 7.5vw, 8rem);
          font-weight:700; line-height:1.0;
          color:#fff; margin-bottom:1.5rem;
          letter-spacing:-0.02em;
          white-space:nowrap;
        }

        .hero-title .outline {
          color:transparent;
          -webkit-text-stroke:2px var(--sage);
        }

        .hero-sub {
          font-size:clamp(1rem, 1.5vw, 1.2rem);
          line-height:1.8; color:rgba(255,255,255,0.4);
          max-width:560px; margin-bottom:3rem; font-weight:300;
        }

        .hero-buttons {
          display:flex; gap:1rem; flex-wrap:wrap; justify-content:center;
          margin-bottom:4rem;
        }

        .btn-primary {
          font-family:'Chakra Petch',sans-serif;
          font-size:0.8rem; font-weight:600;
          letter-spacing:0.1em; text-transform:uppercase;
          background:var(--sage); color:#fff;
          padding:0.8rem 2rem; border-radius:4px;
          border:none; cursor:pointer;
          transition:all 0.3s ease;
          position:relative; overflow:hidden;
        }
        .btn-primary:hover { background:var(--sage-light); transform:translateY(-2px); box-shadow:0 8px 24px rgba(107,143,110,0.3); }

        .filter-row { display:flex; gap:0.6rem; flex-wrap:wrap; margin-bottom:2rem; }
        .filter-chip {
          font-family:'Chakra Petch',sans-serif; font-size:0.75rem; font-weight:600;
          letter-spacing:0.08em; text-transform:uppercase;
          padding:0.55rem 1.1rem; border-radius:4px; cursor:pointer;
          background:transparent; color:var(--text-muted);
          border:1px solid var(--border); transition:all 0.2s ease;
        }
        .filter-chip:hover { color:#fff; border-color:rgba(107,143,110,0.4); }
        .filter-chip.active { background:var(--sage); border-color:var(--sage); color:#fff; }
        .btn-secondary {
          font-family:'Chakra Petch',sans-serif;
          font-size:0.8rem; font-weight:500;
          letter-spacing:0.08em; text-transform:uppercase;
          background:transparent; color:rgba(255,255,255,0.7);
          padding:0.8rem 2rem; border-radius:4px;
          border:1px solid rgba(255,255,255,0.15);
          cursor:pointer; text-decoration:none;
          transition:all 0.3s ease;
        }
        .btn-secondary:hover { border-color:var(--sage); color:#fff; }

        /* CONTACT DROPDOWN */
        .contact-menu {
          position:absolute; top:calc(100% + 10px); left:50%;
          transform:translateX(-50%);
          background:#111; border:1px solid rgba(255,255,255,0.1);
          border-radius:10px; padding:0.5rem;
          display:flex; flex-direction:column; gap:0.25rem;
          min-width:240px; z-index:9999;
          box-shadow:0 20px 60px rgba(0,0,0,0.6);
        }

        .contact-option {
          display:flex; justify-content:space-between; align-items:center;
          padding:0.8rem 1rem; border-radius:8px;
          text-decoration:none; color:#fff;
          transition:background 0.15s;
        }
        .contact-option:hover { background:rgba(107,143,110,0.1); }

        /* MARQUEE */
        .marquee-wrap { overflow:hidden; padding:1.5rem 0; }
        .marquee-track {
          display:flex; width:max-content;
          animation:marquee 35s linear infinite;
          gap:2.5rem;
        }
        .marquee-track:hover { animation-play-state:paused; }

        .skill-logo {
          display:flex; flex-direction:column; align-items:center; gap:0.5rem;
          opacity:0.5; transition:opacity 0.3s, transform 0.3s;
          cursor:default;
        }
        .skill-logo:hover { opacity:1; transform:translateY(-4px); }
        .skill-logo img { width:32px; height:32px; object-fit:contain; filter:brightness(0.9); }
        .skill-logo span {
          font-family:'Chakra Petch',sans-serif;
          font-size:0.6rem; font-weight:600;
          letter-spacing:0.1em; text-transform:uppercase;
          color:var(--text-muted);
        }

        /* SECTIONS */
        section { padding:6rem 3rem; }
        .section-inner { max-width:1200px; margin:0 auto; }

        .section-label {
          font-family:'Chakra Petch',sans-serif;
          font-size:0.68rem; font-weight:600;
          letter-spacing:0.2em; text-transform:uppercase;
          color:var(--pink-light); margin-bottom:0.75rem;
          display:flex; align-items:center; gap:0.75rem;
        }
        .section-label::after {
          content:''; flex:1; max-width:60px; height:1px;
          background:linear-gradient(to right, var(--sage), var(--pink));
          opacity:0.6;
        }

        .section-title {
          font-family:'Chakra Petch',sans-serif;
          font-size:clamp(2rem, 4vw, 3.2rem);
          font-weight:700; color:#fff;
          letter-spacing:-0.02em; margin-bottom:3rem;
          line-height:1.1;
        }

        /* PROJECTS */
        .projects-grid {
          display:grid; grid-template-columns:repeat(2,1fr);
          gap:1.25rem;
        }

        .project-card {
          background:var(--dark-2);
          border:1px solid var(--border);
          border-radius:12px; padding:2rem;
          text-decoration:none; color:inherit;
          display:block; position:relative; overflow:hidden;
          transition:all 0.4s ease;
        }

        .project-card::before {
          content:''; position:absolute;
          top:0; left:0; right:0; height:1px;
          background:linear-gradient(to right, transparent, var(--sage), transparent);
          transform:scaleX(0); transition:transform 0.4s ease;
        }

        .project-card::after {
          content:''; position:absolute; inset:0;
          background:radial-gradient(circle at 50% 0%, rgba(107,143,110,0.05) 0%, transparent 60%);
          opacity:0; transition:opacity 0.4s ease;
        }

        .project-card:hover {
          border-color:rgba(107,143,110,0.3);
          transform:translateY(-4px);
          box-shadow:0 20px 60px rgba(0,0,0,0.4);
        }
        .project-card:hover::before { transform:scaleX(1); }
        .project-card:hover::after { opacity:1; }

        .project-badge {
          font-family:'Chakra Petch',sans-serif;
          font-size:0.65rem; font-weight:600;
          letter-spacing:0.1em; text-transform:uppercase;
          color:var(--pink-light); background:rgba(196,114,138,0.1);
          border:1px solid rgba(196,114,138,0.25);
          padding:3px 10px; border-radius:100px;
        }

        .project-metric {
          font-family:'Chakra Petch',sans-serif;
          font-size:0.65rem; font-weight:500;
          letter-spacing:0.08em; color:#a09b96;
        }

        .project-title {
          font-family:'Chakra Petch',sans-serif;
          font-size:1.15rem; font-weight:700;
          color:#fff; margin:0.85rem 0 0.5rem;
          letter-spacing:-0.01em;
        }

        .project-desc {
          font-size:0.9rem; line-height:1.8;
          color:#9a9590; margin-bottom:1.25rem;
        }

        .project-tag {
          font-family:'Chakra Petch',sans-serif;
          font-size:0.65rem; font-weight:600;
          letter-spacing:0.08em; text-transform:uppercase;
          background:var(--dark-4); color:var(--text-muted);
          padding:3px 9px; border-radius:4px;
          border:1px solid var(--border);
        }

        .project-demo {
          display:inline-block; margin-top:1rem; position:relative; z-index:2;
          font-family:'Chakra Petch',sans-serif;
          font-size:0.75rem; font-weight:700;
          letter-spacing:0.06em; text-transform:uppercase;
          color:var(--sage); border:1px solid var(--sage);
          padding:6px 12px; border-radius:6px; cursor:pointer;
          transition:background 0.2s, color 0.2s;
        }
        .project-demo:hover, .project-demo:focus { background:var(--sage); color:#080808; outline:none; }

        /* DARK STRIP */
        .dark-strip {
          background:var(--dark-2);
          border-top:1px solid var(--border);
          border-bottom:1px solid var(--border);
          padding:4rem 3rem;
        }

        /* CHAT SECTION */
        .chat-box {
          background:var(--dark-2);
          border:1px solid var(--border);
          border-radius:16px; overflow:hidden;
          box-shadow:0 0 60px rgba(107,143,110,0.05);
        }

        .chat-header {
          padding:1rem 1.5rem;
          border-bottom:1px solid var(--border);
          display:flex; align-items:center; gap:0.75rem;
        }

        /* CONTACT */
        .contact-card {
          background:var(--dark-2);
          border:1px solid var(--border);
          border-radius:12px; padding:1.5rem 1.75rem;
          text-decoration:none; color:var(--text);
          display:flex; align-items:center; justify-content:space-between;
          transition:all 0.3s ease; position:relative; overflow:hidden;
        }
        .contact-card::before {
          content:''; position:absolute; left:0; top:0; bottom:0;
          width:3px; background:var(--sage);
          transform:scaleY(0); transition:transform 0.3s ease;
        }
        .contact-card:hover { border-color:rgba(107,143,110,0.3); color:#fff; transform:translateX(4px); }
        .contact-card:hover::before { transform:scaleY(1); }

        /* FOOTER */
        footer {
          background:var(--dark);
          border-top:1px solid var(--border);
          padding:2rem 3rem;
          display:flex; justify-content:space-between; align-items:center;
          flex-wrap:wrap; gap:1rem;
        }

        @media(max-width:768px) {
          .hero-title { white-space:normal !important; font-size:clamp(2.5rem,10vw,4rem) !important; }
          .projects-grid { grid-template-columns:1fr !important; }
          .contact-grid { grid-template-columns:1fr !important; }
          .nav-links { display:none; }
          nav { padding:1rem 1.5rem; }
          section { padding:4rem 1.5rem; }
          .hero { padding:7rem 1.5rem 3rem; }
        }
      `}</style>

      {/* CURSOR */}
      <div className="cursor-dot" style={{ left: mousePos.x, top: mousePos.y }} />
      <div className="cursor-ring" style={{ left: mousePos.x, top: mousePos.y }} />

      {/* NAV */}
      <nav>
        <span className="nav-logo chakra">
          ME<span style={{ color: "var(--sage)" }}>.</span>
        </span>
        <div className="nav-links">
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#skills" className="nav-link">Skills</a>
          <a href="#chat" className="nav-link">AI Chat</a>
          <a href="#contact" className="nav-link">Contact</a>
          <a href="https://www.upwork.com/freelancers/~01be288743c2f0f1e9" target="_blank" className="btn-hire">
            <span>Hire me ↗</span>
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <div className="hero-grid" />
        <div className="hero-glow" />
        <div className="hero-scanline" />

        <div className="hero-inner">
          <div className="hero-badge fade-up d1">
            <span className="hero-dot" />
            Open to PFE · Alternance · Freelance · Tunisia
          </div>

          <h1 className="hero-title fade-up d2">
            I build <span className="outline">AI</span><br />
            automations &<br />
            secure networks<span style={{ color: "var(--sage)" }}>.</span>
            <span className="cursor-blink" />
          </h1>

          <p className="hero-sub fade-up d3">
            Mentaha Ezzine — Network &amp; Systems Engineering student.
            LLM-powered automations on one side, Linux, cloud and security labs on the other.
          </p>

          <div className="hero-buttons fade-up d4" style={{ position: "relative", zIndex: 20 }}>
  <a href="#contact" className="btn-primary" style={{ textDecoration: "none" }}>
    Get in touch ↓
  </a>
  <a href="#projects" className="btn-secondary">See my work ↓</a>
  <div style={{ position: "relative", display: "inline-block" }} id="cv-wrapper">
    <button className="btn-secondary" onClick={() => {
      const m = document.getElementById("cv-menu");
      if (m) m.style.display = m.style.display === "flex" ? "none" : "flex";
    }}>
      Download CV ↓
    </button>
    <div id="cv-menu" style={{
      display: "none", position: "absolute",
      top: "calc(100% + 10px)", left: "50%",
      transform: "translateX(-50%)",
      background: "#111", border: "1px solid rgba(255,255,255,0.1)",
      borderRadius: "10px", padding: "0.5rem",
      flexDirection: "column", gap: "0.25rem",
      minWidth: "200px", zIndex: 9999,
      boxShadow: "0 20px 60px rgba(0,0,0,0.6)"
    }}>
      {[
        { label: "English Version", href: "/cv-en.pdf" },
        { label: "French Version", href: "/cv-fr.pdf" },
      ].map(c => (
        <a key={c.label} href={c.href} download target="_blank" rel="noopener noreferrer"
          style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "0.8rem 1rem", borderRadius: "8px",
            textDecoration: "none", color: "#fff", transition: "background 0.15s"
          }}
          onMouseEnter={e => (e.currentTarget.style.background = "rgba(107,143,110,0.1)")}
          onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
        >
          <span className="chakra" style={{ fontWeight: 600, fontSize: "0.88rem" }}>{c.label}</span>
          <span style={{ color: "var(--sage)" }}>↓</span>
        </a>
      ))}
    </div>
  </div>
</div>

          {/* Mini stats */}
          <div className="fade-up d5" style={{
            position: "relative", zIndex: 1,
            display: "flex", gap: "3rem", justifyContent: "center",
            borderTop: "1px solid var(--border)", paddingTop: "2.5rem",
            flexWrap: "wrap"
          }}>
            {[["10+", "Projects Built"], ["AI · Cloud · Security", "Focus"], ["AR·FR·EN", "Languages"], ["Open", "For Work"]].map(([val, label]) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div className="chakra" style={{ fontSize: "1.3rem", fontWeight: 700, color: "#fff", marginBottom: "4px" }}>{val}</div>
                <div className="chakra" style={{ fontSize: "0.62rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--text-muted)" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS MARQUEE */}
      <div id="skills" style={{ background: "var(--dark-2)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="marquee-wrap">
          <div className="marquee-track">
            {[...SKILLS, ...SKILLS].map((s, i) => (
              <div key={i} className="skill-logo">
                <img src={s.icon} alt={s.name} onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                <span>{s.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PROJECTS */}
      <section id="projects" style={{ background: "var(--dark)" }}>
        <div className="section-inner">
          <p className="section-label reveal">Featured Work</p>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2.5rem", flexWrap: "wrap", gap: "1rem" }}>
            <h2 className="section-title reveal" style={{ marginBottom: 0 }}>Things I've built</h2>
            <a href="https://github.com/EzzineMentaha" target="_blank" style={{
              fontFamily: "Chakra Petch, sans-serif", fontSize: "0.75rem",
              color: "var(--text-muted)", textDecoration: "none",
              letterSpacing: "0.08em", transition: "color 0.2s"
            }}>View all on GitHub ↗</a>
          </div>

          <div className="filter-row">
            {[["all", "All"], ["ai", "AI & Automation"], ["net", "Networks, Cloud & Security"], ["dev", "Software"]].map(([k, label]) => (
              <button key={k} className={`filter-chip${filter === k ? " active" : ""}`} onClick={() => setFilter(k)}>
                {label}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {PROJECTS.map((p, i) => (
              <div key={p.title} role={p.link === "#" ? undefined : "link"} tabIndex={p.link === "#" ? undefined : 0}
                onClick={() => { if (p.link !== "#") window.open(p.link, "_blank", "noopener,noreferrer"); }}
                onKeyDown={e => { if (e.key === "Enter" && p.link !== "#") window.open(p.link, "_blank", "noopener,noreferrer"); }}
                style={{ display: filter === "all" || filter === p.cat ? undefined : "none", cursor: p.link === "#" ? undefined : "pointer" }}
                className={`project-card reveal reveal-delay-${(i % 4) + 1}`}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                  <span className="project-badge">{p.badge}</span>
                  <span className="project-metric">{p.metric}</span>
                </div>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.desc}</p>
                <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                  {p.tags.map(t => <span key={t} className="project-tag">{t}</span>)}
                </div>
                {"demo" in p && p.demo && (
                  <a href={p.demo as string} target="_blank" rel="noopener noreferrer" className="project-demo"
                    onClick={e => e.stopPropagation()} onKeyDown={e => e.stopPropagation()}>
                    Try the live demo →
                  </a>
                )}
                <div style={{
                  position: "absolute", top: "1.5rem", right: "1.5rem",
                  color: "var(--text-muted)", fontSize: "1rem",
                  transition: "color 0.2s, transform 0.2s"
                }}>↗</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DARK STRIP */}
      <div className="dark-strip">
        <div className="section-inner" style={{
          display: "flex", justifyContent: "space-between",
          alignItems: "center", flexWrap: "wrap", gap: "3rem"
        }}>
          <div className="reveal">
            <h3 className="chakra" style={{
              fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 700,
              color: "#fff", lineHeight: 1.2, marginBottom: "1rem"
            }}>
              Solution-oriented.<br />
              <span style={{ color: "var(--sage)" }}>Accountable for outcomes.</span>
            </h3>
            <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.95rem", maxWidth: "400px", lineHeight: 1.8 }}>
              I don't just write code — I deliver working solutions.
              Every project I take on, I see through to completion.
            </p>
          </div>
          <div className="reveal reveal-delay-2" style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {["Arabic · Native", "French · Fluent", "English · C1"].map(l => (
              <span key={l} className="chakra" style={{
                border: "1px solid rgba(255,255,255,0.1)",
                color: "rgba(255,255,255,0.5)",
                padding: "0.55rem 1.25rem", borderRadius: "4px",
                fontSize: "0.82rem", fontWeight: 500, letterSpacing: "0.06em"
              }}>{l}</span>
            ))}
          </div>
        </div>
      </div>

      {/* AI CHAT */}
      <section id="chat" style={{ background: "var(--dark)" }}>
        <div className="section-inner">
          <p className="section-label reveal">AI Assistant</p>
          <h2 className="section-title reveal">Ask me anything</h2>
          <p className="reveal" style={{ color: "var(--text-muted)", fontSize: "1rem", marginBottom: "2.5rem", maxWidth: "500px", lineHeight: 1.7 }}>
            My AI assistant knows everything about my work, skills, and availability. Try it right here.
          </p>
          <div className="chat-box reveal">
            <div className="chat-header">
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--sage)", animation: "pulse-glow 2s infinite" }} />
              <span className="chakra" style={{ fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.06em", color: "#fff" }}>
                Mentaha's AI Assistant
              </span>
              <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginLeft: "auto" }}>
                Powered by Groq · gpt-oss 120B
              </span>
            </div>
            <div style={{ padding: "1.5rem" }}>
              <ChatWidget inline={true} />
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ background: "var(--dark-2)", borderTop: "1px solid var(--border)" }}>
        <div className="section-inner">
          <p className="section-label reveal">Contact</p>
          <h2 className="section-title reveal">Let's work together</h2>
          <p className="reveal" style={{ color: "var(--text-muted)", fontSize: "1rem", marginBottom: "3rem", lineHeight: 1.7 }}>
            Open to PFE and internship opportunities, alternance, freelance projects and collaborations.
          </p>
          <div className="contact-grid reveal" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
            {[
              { label: "Upwork", sub: "Hire me directly", href: "https://www.upwork.com/freelancers/~01be288743c2f0f1e9" },
              { label: "LinkedIn", sub: "Connect professionally", href: "https://www.linkedin.com/in/mentaha-ezzine-baa6b1297/" },
              { label: "GitHub", sub: "Code, labs and write-ups", href: "https://github.com/EzzineMentaha" },
              { label: "Email", sub: "ezzinemontahe@gmail.com", href: "mailto:ezzinemontahe@gmail.com" },
            ].map(c => (
              <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" className="contact-card">
                <div>
                  <div className="chakra" style={{ fontWeight: 700, fontSize: "1rem", marginBottom: "4px" }}>{c.label}</div>
                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{c.sub}</div>
                </div>
                <span style={{ fontSize: "1.2rem", color: "var(--sage)" }}>↗</span>
              </a>
            ))}
          </div>
          <p className="reveal" style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: "1.5rem" }}>
            For PFE, internship and academic inquiries:{" "}
            <a href="mailto:mentaha.ezzine@etudiant-isi.utm.tn" style={{ color: "var(--sage-light)", textDecoration: "none" }}>
              mentaha.ezzine@etudiant-isi.utm.tn
            </a>
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <span className="chakra" style={{ fontSize: "0.9rem", fontWeight: 700, color: "rgba(255,255,255,0.3)", letterSpacing: "0.12em" }}>
          ME<span style={{ color: "var(--sage)" }}>.</span>
        </span>
        <span style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.2)" }}>
          © 2026 Mentaha Ezzine · Built with Next.js + Groq AI
        </span>
      </footer>

      <ChatWidget inline={false} />
    </>
  );
}
