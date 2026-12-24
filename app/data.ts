export type Lang = "en" | "fr";
export type Cat = "ai" | "cloud" | "sec" | "build";

export const CATS: Record<Cat, { color: string; ink: string; en: string; fr: string }> = {
  ai: { color: "#3DDC97", ink: "#00875F", en: "AI & Automation", fr: "IA & Automatisation" },
  cloud: { color: "#7AA7FF", ink: "#2F5FD0", en: "Network & Cloud", fr: "Réseau & Cloud" },
  sec: { color: "#FFC145", ink: "#E3A008", en: "Security", fr: "Sécurité" },
  build: { color: "#FF9DB0", ink: "#D65A78", en: "Software", fr: "Développement" },
};

export type Project = {
  id: string;
  cat: Cat;
  title: string;
  short: string;
  tags: string[];
  en: { desc: string; metric: string };
  fr: { desc: string; metric: string };
  link?: string;
};

const GH = "https://github.com/EzzineMentaha";
export const UPWORK = "https://www.upwork.com/freelancers/~01be288743c2f0f1e9";

export const PROJECTS: Project[] = [
  {
    id: "soc",
    cat: "sec",
    title: "Home SOC Lab",
    short: "SOC Lab",
    tags: ["Wazuh", "MITRE ATT&CK", "Suricata", "GLPI", "n8n", "Grafana"],
    en: {
      desc: "A home Security Operations Center that detects simulated attacks, blocks brute-force IPs automatically, and turns alerts into tickets in a real GLPI service desk through n8n. A Grafana dashboard measures detection latency per MITRE technique.",
      metric: "6 ATT&CK techniques",
    },
    fr: {
      desc: "Un centre d'opérations de sécurité à la maison qui détecte des attaques simulées, bloque automatiquement les IP de force brute et transforme les alertes en tickets GLPI via n8n. Un tableau de bord Grafana mesure le temps de détection par technique MITRE.",
      metric: "6 techniques ATT&CK",
    },
    link: `${GH}/home-soc-lab`,
  },
  {
    id: "triage",
    cat: "sec",
    title: "Network Alert Triage",
    short: "Alert Triage",
    tags: ["Python", "scikit-learn", "FastAPI", "Streamlit", "Docker", "Groq"],
    en: {
      desc: "A Random Forest attack detector tested on traffic from my own VirtualBox lab. It caught 1000 of the 1001 flows of a scan it had never seen, without a false alarm on the few dozen normal lab flows I tested. An LLM agent then explains each alert with a severity, a false-positive flag and a next step.",
      metric: "1000 of 1001 attack flows caught",
    },
    fr: {
      desc: "Un détecteur d'attaques (Random Forest) testé sur le trafic de mon propre laboratoire VirtualBox. Il a détecté 1000 des 1001 flux d'un scan jamais vu, sans fausse alerte sur les quelques dizaines de flux normaux testés. Un agent LLM explique chaque alerte : gravité, faux positif probable, action recommandée.",
      metric: "1000 flux d'attaque sur 1001 détectés",
    },
    link: `${GH}/network-alert-triage`,
  },
  {
    id: "vuln",
    cat: "sec",
    title: "Vuln Triage Pipeline",
    short: "Vuln Triage",
    tags: ["Python", "nmap", "NVD API"],
    en: {
      desc: "A Python pipeline: nmap scan, XML parser, NVD CVE lookup, Markdown and JSON report. Tested against Metasploitable 2.",
      metric: "nmap → NVD → report",
    },
    fr: {
      desc: "Un pipeline Python : scan nmap, analyse du XML, recherche des CVE dans la NVD, rapport Markdown et JSON. Testé sur Metasploitable 2.",
      metric: "nmap → NVD → rapport",
    },
    link: `${GH}/vuln-triage-pipeline`,
  },
  {
    id: "linuxsec",
    cat: "sec",
    title: "Linux Security Lab",
    short: "Linux Hardening",
    tags: ["Linux", "SSH", "UFW", "Fail2Ban", "Bash"],
    en: {
      desc: "Ubuntu server hardening: SSH configuration, firewall rules (UFW), Fail2Ban and automated Bash backups.",
      metric: "Hardened server",
    },
    fr: {
      desc: "Durcissement d'un serveur Ubuntu : configuration SSH, règles de pare-feu (UFW), Fail2Ban et sauvegardes Bash automatisées.",
      metric: "Serveur durci",
    },
    link: `${GH}/linux-server-setup-automation`,
  },
  {
    id: "openstack",
    cat: "cloud",
    title: "OpenStack Private Cloud Lab",
    short: "OpenStack",
    tags: ["OpenStack", "DevStack", "Neutron", "Nova", "VirtualBox"],
    en: {
      desc: "A single-node private cloud on DevStack (Keystone, Nova, Neutron, Glance, Horizon) with an isolated network, a router and an instance, plus 11 documented troubleshooting fixes.",
      metric: "11 documented fixes",
    },
    fr: {
      desc: "Un cloud privé mono-nœud sur DevStack (Keystone, Nova, Neutron, Glance, Horizon) avec un réseau isolé, un routeur et une instance, plus 11 résolutions de problèmes documentées.",
      metric: "11 correctifs documentés",
    },
    link: `${GH}/openstack-private-cloud-lab`,
  },
  {
    id: "migration",
    cat: "cloud",
    title: "n8n Cloud Migration",
    short: "n8n on AWS",
    tags: ["AWS EC2", "Nginx", "PM2", "Linux", "DNS"],
    en: {
      desc: "Moved a self-hosted n8n stack from DigitalOcean to Azure to AWS EC2: Nginx with Let's Encrypt SSL, PM2 with restart on reboot, an Elastic IP, swap and disk tuning, and DNS and webhook fixes so the Telegram bots kept working.",
      metric: "DO → Azure → AWS",
    },
    fr: {
      desc: "Migration d'un serveur n8n auto-hébergé de DigitalOcean vers Azure puis AWS EC2 : Nginx avec SSL Let's Encrypt, PM2 avec redémarrage automatique, IP élastique, réglage du swap et du disque, DNS et webhooks pour que les bots Telegram continuent de fonctionner.",
      metric: "DO → Azure → AWS",
    },
  },
  {
    id: "telegram",
    cat: "ai",
    title: "Telegram AI Support Bot",
    short: "Support Bot",
    tags: ["n8n", "Groq", "Telegram", "Tavily MCP"],
    en: {
      desc: "A support bot with conversation memory, FAQ matching, escalation detection and Google Sheets logging. Upgraded to a ReAct agent with live web search. Self-hosted on AWS EC2.",
      metric: "ReAct AI agent",
    },
    fr: {
      desc: "Un bot de support avec mémoire de conversation, réponses FAQ, détection d'escalade et journalisation Google Sheets. Évolué en agent ReAct avec recherche web en direct. Auto-hébergé sur AWS EC2.",
      metric: "Agent IA ReAct",
    },
    link: `${GH}/telegram-ai-support-bot`,
  },
  {
    id: "b2b",
    cat: "ai",
    title: "B2B Email Automation",
    short: "B2B Email",
    tags: ["n8n", "Groq", "Brevo", "Google Sheets"],
    en: {
      desc: "A prospecting system built for a Swiss client: per-contact LLM personalization, Brevo sending, automated follow-ups, AI-classified reply detection and a Google Sheets CRM tracking 104 contacts.",
      metric: "Client work · 104 contacts",
    },
    fr: {
      desc: "Un système de prospection pour un client suisse : personnalisation par LLM pour chaque contact, envoi via Brevo, relances automatiques, détection des réponses par IA et CRM Google Sheets suivant 104 contacts.",
      metric: "Mission client · 104 contacts",
    },
  },
  {
    id: "hubspot",
    cat: "ai",
    title: "HubSpot Lead Automation",
    short: "HubSpot Leads",
    tags: ["n8n", "HubSpot API", "Slack", "Google Sheets"],
    en: {
      desc: "A portfolio project: n8n validates leads coming from a webhook, creates HubSpot contacts and deals, logs to Google Sheets and sends Slack alerts. Tested end to end.",
      metric: "Lead → CRM → Slack",
    },
    fr: {
      desc: "Un projet portfolio : n8n valide les leads reçus par webhook, crée contacts et deals HubSpot, journalise dans Google Sheets et envoie des alertes Slack. Testé de bout en bout.",
      metric: "Lead → CRM → Slack",
    },
    link: `${GH}/hubspot-lead-automation`,
  },
  {
    id: "personalizer",
    cat: "ai",
    title: "Lead Personalizer",
    short: "Personalizer",
    tags: ["Python", "Groq", "CSV"],
    en: {
      desc: "A Python script that reads a CSV of leads, writes a personalized opener for each one with an LLM and exports the enriched file.",
      metric: "CSV in → CSV out",
    },
    fr: {
      desc: "Un script Python qui lit un CSV de leads, rédige une accroche personnalisée pour chacun avec un LLM et exporte le fichier enrichi.",
      metric: "CSV entrant → CSV sortant",
    },
    link: `${GH}/lead-personalizer`,
  },
  {
    id: "assistant",
    cat: "ai",
    title: "Home AI Assistant",
    short: "Home Assistant",
    tags: ["n8n", "Groq", "Telegram"],
    en: {
      desc: "A personal Telegram bot with LLM integration, conversation memory, PDF reading and commands (/study /translate /cook). Multilingual: English, French and Arabic.",
      metric: "3 languages",
    },
    fr: {
      desc: "Un bot Telegram personnel avec LLM, mémoire de conversation, lecture de PDF et commandes (/study /translate /cook). Multilingue : anglais, français et arabe.",
      metric: "3 langues",
    },
    link: `${GH}/home-ai-assistant`,
  },
  {
    id: "exam",
    cat: "build",
    title: "Exam Monitoring System",
    short: "Exam Monitor",
    tags: ["JavaScript", "WebSocket", "JWT", "FastAPI"],
    en: {
      desc: "An academic team project for real-time exam supervision (FastAPI, WebSocket, C# client, PostgreSQL). My part: the instructor dashboard in HTML, CSS and JavaScript with live updates, JWT login and blacklist management.",
      metric: "Team project · front end",
    },
    fr: {
      desc: "Un projet académique d'équipe de supervision d'examens en temps réel (FastAPI, WebSocket, client C#, PostgreSQL). Ma partie : le tableau de bord enseignant en HTML, CSS et JavaScript avec mises à jour en direct, connexion JWT et gestion de la liste noire.",
      metric: "Projet d'équipe · front end",
    },
    link: `${GH}/exam-monitor-system`,
  },
  {
    id: "portfolio",
    cat: "build",
    title: "Portfolio AI",
    short: "This site",
    tags: ["Next.js", "Groq", "Vercel", "Google Sheets"],
    en: {
      desc: "This site: Next.js with an embedded AI assistant that answers questions about my work and logs conversations to Google Sheets.",
      metric: "Live AI chat",
    },
    fr: {
      desc: "Ce site : Next.js avec un assistant IA intégré qui répond aux questions sur mon travail et journalise les conversations dans Google Sheets.",
      metric: "Chat IA en direct",
    },
    link: `${GH}/portfolio-ai`,
  },
  {
    id: "grades",
    cat: "build",
    title: "Student Grade Tracker",
    short: "Grade Tracker",
    tags: ["Spring Boot", "Thymeleaf", "MySQL", "Java"],
    en: {
      desc: "A full-stack CRUD web app with a student dashboard, grade calculations and averages. Spring Boot, Thymeleaf and MySQL.",
      metric: "Full-stack app",
    },
    fr: {
      desc: "Une application web CRUD full-stack avec tableau de bord étudiant, calcul des notes et des moyennes. Spring Boot, Thymeleaf et MySQL.",
      metric: "Application full-stack",
    },
    link: `${GH}/student-grade-tracker`,
  },
];

// extra links between projects, to make the map feel like a mesh
export const CROSS_LINKS: [string, string][] = [
  ["soc", "triage"],
  ["triage", "vuln"],
  ["soc", "migration"],
  ["telegram", "migration"],
  ["b2b", "hubspot"],
  ["hubspot", "personalizer"],
  ["triage", "telegram"],
  ["openstack", "migration"],
];

export const SKILLS: { cat: Cat; en: string; fr: string; items: string[] }[] = [
  {
    cat: "sec",
    en: "Security",
    fr: "Sécurité",
    items: ["Wazuh", "MITRE ATT&CK", "Atomic Red Team", "Suricata", "Nmap", "Kali Linux", "Fail2Ban", "UFW", "VLANs", "SSH hardening"],
  },
  {
    cat: "ai",
    en: "Automation & AI",
    fr: "Automatisation & IA",
    items: ["n8n", "Webhooks & REST APIs", "HubSpot API", "Brevo", "Google Sheets API", "Groq LLM API", "ReAct agents", "scikit-learn", "pandas"],
  },
  {
    cat: "cloud",
    en: "Infrastructure & Cloud",
    fr: "Infrastructure & Cloud",
    items: ["Linux (Ubuntu)", "AWS EC2", "Azure", "OpenStack", "Docker", "Nginx", "PM2", "VirtualBox", "Cisco Packet Tracer", "Git"],
  },
  {
    cat: "build",
    en: "Development",
    fr: "Développement",
    items: ["Python", "JavaScript", "Next.js", "FastAPI", "Java / Spring Boot", "HTML / CSS", "WebSocket", "JWT", "MySQL"],
  },
];

export const T = {
  en: {
    nav: { services: "Services", projects: "Projects", about: "About", contact: "Contact", cv: "My CV" },
    hero: {
      title: "I build AI automations, secure networks and cloud systems.",
      intro: "I'm Mentaha Ezzine, a final-year network and systems engineering student in Tunis.",
      open: "Open to freelance projects, a PFE internship or an alternance.",
      cta1: "Hire me on Upwork",
      mail: "Email me",
      cta2: "See my projects",
    },
    services: {
      title: "What I can do for you",
      cta: "Start a project on Upwork",
      units: [
        ["ai", "AI automation", "n8n workflows, LLM bots, lead generation and outreach, CRM and Google Sheets integrations."],
        ["cloud", "Self-hosted deployment", "Your stack on AWS or a VPS, with SSL, domains, backups and migration between providers."],
        ["sec", "Security and monitoring", "Linux hardening, firewalls, and Wazuh monitoring that turns alerts into tickets."],
        ["build", "Development", "The dashboards, APIs and small web apps around the automation."],
      ],
    },
    demos: {
      title: "Try my work",
      sub: "Two demos you can use right now, with made-up business data.",
      items: [
        ["Support assistant for a clinic", "Ask a fictional dental clinic about prices or appointments. It answers, and hands over to a human when needed.", "Try the assistant", "https://mentaha-ai-demos.vercel.app/chatbot/"],
        ["Lead follow-up generator", "Enter a lead. The AI scores it and writes a four-email sequence. Nothing is sent.", "Generate a sequence", "https://mentaha-ai-demos.vercel.app/lead-followup/"],
      ],
    },
    about: {
      label: "About me",
      title: "I like systems that run quietly",
      p1: "I'm in the final year of my licence at ISI Tunis, University of Tunis El Manar, specializing in networks and systems.",
      p2: "I started with networks and Linux, then added AI automation and security monitoring, because the best systems do their job in silence and speak up when something is wrong.",
      p3: "I learn by building labs: a Wazuh SOC, an OpenStack cloud, a machine learning attack detector, and n8n automations that I host and maintain myself.",
      glance: "At a glance",
      rows: [
        ["Training", "Licence in Computer Systems Engineering, Networks and Systems specialization, ISI Tunis, 2024 to 2027"],
        ["Available for", "Freelance projects, PFE internship, alternance"],
        ["Languages", "Arabic (native), French (fluent), English (C1, EF SET 2025)"],
        ["Based in", "Ariana, Tunis, Tunisia"],
      ],
    },
    projects: {
      title: "Everything I've built, on one network",
      sub: "Pick a node on the map, or a project in the list.",
      all: "All",
      code: "View code",
      soon: "Client or private work, no public code.",
      prev: "Previous project",
      next: "Next project",
    },
    journey: {
      label: "Journey",
      title: "Where I've been",
      items: [
        ["12/2026", "MICMINDS 3.0 Hackathon, 1st place", "Won a 24-hour hackathon in a team of four, solving an 11-hour digital investigation challenge across IoT, data and security. I took the data and IoT side and prepared a Python toolkit for file, network capture and firmware analysis."],
        ["04 – 06/2026", "Freelance AI Automation Specialist, Upwork", "Built a B2B prospecting system for a Swiss client with n8n, Groq and Brevo, delivered with documentation. Both milestones approved and paid. Open to new freelance projects."],
        ["06 – 10/2025", "Technicien Support I, Concentrix (Uber Eats)", "Trilingual live chat and ticket support. Met every KPI and earned performance bonuses."],
        ["2024 – 2027", "Licence in Computer Systems Engineering, Networks and Systems", "ISI, University of Tunis El Manar. Network security, penetration testing, SDN and OpenFlow, cloud deployment (Azure, AWS Academy, OpenStack) and artificial intelligence."],
      ],
    },
    assistant: {
      label: "AI assistant",
      title: "Ask my assistant anything.",
      sub: "It knows my projects, skills and what I'm looking for. Try a question.",
      greet: "Hi! I'm Mentaha's AI assistant. Ask me about her projects, skills or what she's looking for.",
      placeholder: "Type a message...",
      privacy: "Messages are saved so I can improve the assistant.",
      send: "Send",
      chips: ["Can I hire Mentaha for a project?", "What is her strongest project?", "Is she open to a PFE?"],
      error: "Sorry, something went wrong.",
    },
    contact: {
      label: "Contact",
      title: "Got something to automate or secure?",
      sub: "Open to freelance projects, a PFE internship or an alternance. Hire me on Upwork or write to me directly.",
      rows: [
        ["Upwork", "Hire me on Upwork", UPWORK],
        ["Email", "ezzinemontahe@gmail.com", "mailto:ezzinemontahe@gmail.com"],
        ["School email", "mentaha.ezzine@etudiant-isi.utm.tn", "mailto:mentaha.ezzine@etudiant-isi.utm.tn"],
        ["LinkedIn", "mentaha-ezzine", "https://www.linkedin.com/in/mentaha-ezzine-baa6b1297/"],
        ["GitHub", "EzzineMentaha", "https://github.com/EzzineMentaha"],
      ],
    },
    cvModal: { title: "Download my CV", sub: "Choose a language", en: "English version", fr: "French version", close: "Close" },
    footer: "Built with Next.js and Groq",
  },
  fr: {
    nav: { services: "Services", projects: "Projets", about: "À propos", contact: "Contact", cv: "Mon CV" },
    hero: {
      title: "Je crée des automatisations IA, des réseaux sécurisés et des systèmes cloud.",
      intro: "Je suis Mentaha Ezzine, étudiante en dernière année de licence Réseaux et Systèmes à Tunis.",
      open: "Disponible pour des missions freelance, un stage de PFE ou une alternance.",
      cta1: "Me contacter sur Upwork",
      mail: "M'écrire",
      cta2: "Voir mes projets",
    },
    services: {
      title: "Ce que je peux faire pour vous",
      cta: "Démarrer un projet sur Upwork",
      units: [
        ["ai", "Automatisation IA", "Workflows n8n, bots LLM, génération de leads et prospection, intégrations CRM et Google Sheets."],
        ["cloud", "Déploiement auto-hébergé", "Votre stack sur AWS ou un VPS, avec SSL, domaines, sauvegardes et migration entre hébergeurs."],
        ["sec", "Sécurité et supervision", "Durcissement Linux, pare-feu, et supervision Wazuh qui transforme les alertes en tickets."],
        ["build", "Développement", "Les tableaux de bord, API et petites applications web autour de l'automatisation."],
      ],
    },
    demos: {
      title: "Essayez mon travail",
      sub: "Deux démos à utiliser tout de suite, avec des données fictives.",
      items: [
        ["Assistant de support pour une clinique", "Interrogez une clinique dentaire fictive sur ses tarifs ou ses rendez-vous. L'assistant répond et passe la main à un humain si besoin.", "Essayer l'assistant", "https://mentaha-ai-demos.vercel.app/chatbot/"],
        ["Générateur de relances", "Saisissez un prospect. L'IA lui donne un score et rédige une séquence de quatre e-mails. Rien n'est envoyé.", "Générer une séquence", "https://mentaha-ai-demos.vercel.app/lead-followup/"],
      ],
    },
    about: {
      label: "À propos",
      title: "J'aime les systèmes discrets",
      p1: "Je termine ma licence à l'ISI Tunis, Université de Tunis El Manar, en spécialité Ingénierie des Réseaux et Systèmes.",
      p2: "J'ai commencé par les réseaux et Linux, puis j'ai ajouté l'automatisation IA et la supervision de la sécurité, parce que les meilleurs systèmes travaillent en silence et préviennent quand quelque chose ne va pas.",
      p3: "J'apprends en construisant des labs : un SOC Wazuh, un cloud OpenStack, un détecteur d'attaques par machine learning, et des automatisations n8n que j'héberge et maintiens moi-même.",
      glance: "En bref",
      rows: [
        ["Formation", "Licence en Ingénierie des Systèmes Informatiques, spécialité Ingénierie des Réseaux et Systèmes, ISI Tunis, 2024 à 2027"],
        ["Disponible pour", "Missions freelance, stage de PFE, alternance"],
        ["Langues", "Arabe (langue maternelle), français (courant), anglais (C1, EF SET 2025)"],
        ["Basée à", "Ariana, Tunis, Tunisie"],
      ],
    },
    projects: {
      title: "Tout ce que j'ai construit, sur un seul réseau",
      sub: "Choisissez un nœud sur la carte ou un projet dans la liste.",
      all: "Tous",
      code: "Voir le code",
      soon: "Travail client ou privé, sans code public.",
      prev: "Projet précédent",
      next: "Projet suivant",
    },
    journey: {
      label: "Parcours",
      title: "Mon parcours",
      items: [
        ["12/2026", "Hackathon MICMINDS 3.0, 1re place", "Hackathon de 24 h gagné en équipe de quatre, avec un défi d'investigation numérique de 11 h sur l'IoT, les données et la sécurité. J'ai pris le volet données et IoT et préparé une boîte à outils Python pour l'analyse de fichiers, de captures réseau et de firmware."],
        ["04 – 06/2026", "Freelance, spécialiste automatisation IA", "Création d'un système de prospection B2B pour un client suisse avec n8n, Groq et Brevo, livré avec sa documentation. Les deux jalons ont été validés et payés. Ouverte à de nouvelles missions."],
        ["06 – 10/2025", "Technicien Support I, Concentrix (Uber Eats)", "Support trilingue par chat et tickets. Tous les KPI atteints et primes de performance obtenues."],
        ["2024 – 2027", "Licence en Ingénierie des Systèmes Informatiques, spécialité Ingénierie des Réseaux et Systèmes", "ISI, Université de Tunis El Manar. Sécurité des réseaux, tests d'intrusion, SDN et OpenFlow, déploiement cloud (Azure, AWS Academy, OpenStack) et intelligence artificielle."],
      ],
    },
    assistant: {
      label: "Assistant IA",
      title: "Posez-moi toutes vos questions.",
      sub: "Il connaît mes projets, mes compétences et ce que je recherche. Essayez une question.",
      greet: "Bonjour ! Je suis l'assistant IA de Mentaha. Posez-moi vos questions sur ses projets, ses compétences ou ce qu'elle recherche.",
      placeholder: "Écrivez un message...",
      privacy: "Les messages sont enregistrés pour améliorer l'assistant.",
      send: "Envoyer",
      chips: ["Mentaha est-elle disponible en freelance ?", "Quel est son meilleur projet ?", "Cherche-t-elle un PFE ?"],
      error: "Désolé, une erreur est survenue.",
    },
    contact: {
      label: "Contact",
      title: "Quelque chose à automatiser ou à sécuriser ?",
      sub: "Disponible pour des missions freelance, un stage de PFE ou une alternance. Contactez-moi sur Upwork ou écrivez-moi directement.",
      rows: [
        ["Upwork", "Me contacter sur Upwork", UPWORK],
        ["E-mail", "ezzinemontahe@gmail.com", "mailto:ezzinemontahe@gmail.com"],
        ["E-mail ISI", "mentaha.ezzine@etudiant-isi.utm.tn", "mailto:mentaha.ezzine@etudiant-isi.utm.tn"],
        ["LinkedIn", "mentaha-ezzine", "https://www.linkedin.com/in/mentaha-ezzine-baa6b1297/"],
        ["GitHub", "EzzineMentaha", "https://github.com/EzzineMentaha"],
      ],
    },
    cvModal: { title: "Télécharger mon CV", sub: "Choisissez la langue", en: "Version anglaise", fr: "Version française", close: "Fermer" },
    footer: "Réalisé avec Next.js et Groq",
  },
} as const;
