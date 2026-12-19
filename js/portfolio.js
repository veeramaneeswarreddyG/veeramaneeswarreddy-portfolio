/* ==========================================================================
   Veera Portfolio — Continuous Scroll-Driven Choreography Engine
   6 Seamless Beats: Hero → Who's Here → Menu → Skills → Projects → Say Hello
   GPU-composited translate3d + opacity | Zero-idle-cost rAF damping loop
   ========================================================================== */

(() => {
  'use strict';

  const SCREEN_ORDER = ['hero', 'about', 'menu', 'skills', 'projects', 'contact'];

  /* ------------------------------------------------------------------------
     9 Organic Skill Capsules (Actual Skills — NOT just tool logos)
     Positions are in responsive % of viewport offset from CENTER portrait:
     carefully placed in left / right / upper negative space (never over face).
     Every entry reflects real work & dates from Veera's resume.
     ------------------------------------------------------------------------ */
  const SKILL_CAPSULES = [
    {
      id: 'branding',
      label: 'Branding & Identity',
      year: 'Freelance & Intern',
      category: 'Identity',
      color: '#f59e0b',
      glow: 'rgba(245, 158, 11, 0.38)',
      desc: 'End-to-end visual identity systems, scalable logo marks, and brand guidelines tailored for digital and print.',
      where: 'Freelance Project & Basic Internship',
      vx: -33, vy: -22, delay: 0.00, pop: 'right', dur: 4.5
    },
    {
      id: 'uiux',
      label: 'UI/UX Design',
      year: 'Personal',
      category: 'Product',
      color: '#60a5fa',
      glow: 'rgba(96, 165, 250, 0.38)',
      desc: 'Human-centered web interfaces, responsive layouts, and intuitive interaction patterns built for clarity.',
      where: 'Personal UI/UX Projects',
      vx: 32, vy: -24, delay: 0.06, pop: 'left', dur: 4.9
    },
    {
      id: 'typography',
      label: 'Typography Theory',
      year: 'Freelance & Personal',
      category: 'Craft',
      color: '#38bdf8',
      glow: 'rgba(56, 189, 248, 0.38)',
      desc: 'Expressive font pairings, modular scale rhythm, optical kerning, and crisp editorial hierarchy.',
      where: 'Freelance & Personal Poster Designing',
      vx: -36, vy: -5, delay: 0.12, pop: 'right', dur: 5.2
    },
    {
      id: 'event-branding',
      label: 'Event Branding',
      year: '2026',
      category: 'Visuals',
      color: '#fb923c',
      glow: 'rgba(251, 146, 60, 0.38)',
      desc: 'Cohesive hackathon identities, keynote stage banners, posters, and speaker spotlights.',
      where: 'AWS Student Builder Group 2026 (KARE)',
      vx: 36, vy: -6, delay: 0.09, pop: 'left', dur: 4.7
    },
    {
      id: 'color-theory',
      label: 'Color Theory',
      year: 'Freelance & Personal',
      category: 'Craft',
      color: '#facc15',
      glow: 'rgba(250, 204, 21, 0.36)',
      desc: 'Dark-mode color harmonies, psychological pairing, and high-contrast palettes for expressive visuals.',
      where: 'Freelance & Personal Poster Designing',
      vx: -32, vy: 12, delay: 0.16, pop: 'right', dur: 4.4
    },
    {
      id: 'motion',
      label: 'Motion Graphics',
      year: '2025',
      category: 'Kinetic',
      color: '#c084fc',
      glow: 'rgba(192, 132, 252, 0.38)',
      desc: 'Kinetic typography, event motion teasers, and fluid promotional visuals with expressive timing.',
      where: 'DevFest Madurai 2025',
      vx: 33, vy: 11, delay: 0.14, pop: 'left', dur: 5.1
    },
    {
      id: 'design-systems',
      label: 'Design Systems',
      year: 'Internship',
      category: 'Systems',
      color: '#ff7262',
      glow: 'rgba(255, 114, 98, 0.38)',
      desc: 'Reusable tokens, auto-layout component variants, and consistent UI documentation in Figma.',
      where: 'Basic Internship',
      vx: -28, vy: 28, delay: 0.20, pop: 'right', dur: 4.8
    },
    {
      id: 'social',
      label: 'Social Media Creatives',
      year: 'Events & Launch',
      category: 'Campaigns',
      color: '#f472b6',
      glow: 'rgba(244, 114, 182, 0.38)',
      desc: 'Scroll-stopping campaign visuals, announcement posters, and event promotional launch kits.',
      where: 'AWS Inauguration & Events',
      vx: 29, vy: 27, delay: 0.18, pop: 'left', dur: 4.6
    },
    {
      id: 'wireframing',
      label: 'Wireframing & Flows',
      year: 'Freelance & Personal',
      category: 'UX Flow',
      color: '#34d399',
      glow: 'rgba(52, 211, 153, 0.36)',
      desc: 'User journeys, information architecture, and interactive low-to-hi-fi click-through prototypes.',
      where: 'Freelance & Personal Projects',
      vx: -23, vy: -33, delay: 0.22, pop: 'bottom', dur: 5.3
    }
  ];

  /* ------------------------------------------------------------------------
     Project Data (Veera's real uploaded project visuals & verified details)
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: 'gdg-kare',
      heading: 'GDG On Campus',
      role: 'UI/UX Designer',
      period: '2025 – 2026',
      org: 'Google Developer Groups · KARE',
      scope: 'UI/UX & Event Identity',
      image: 'assets/projects/gdg-kare.jpg',
      imageBg: '#f6f7f9',
      alt: 'GDG On Campus KARE 2025–2026 Signing Off Banner',
      desc: 'Spearheaded UI/UX design and creative identity for GDG On Campus KARE. Crafted clean user flows, event portals, and expressive visual banners across the 2025–2026 community tenure.',
      highlights: [
        'Designed end-to-end event portal interfaces and responsive user journeys',
        'Created the 2025–2026 GDG On Campus KARE visual identity & farewell graphics',
        'Built cohesive workshop and hackathon creatives across campus channels'
      ],
      tags: ['UI/UX Design', 'Figma', 'Event Identity', 'GDG KARE']
    },
    {
      id: 'aws-builders',
      heading: 'AWS Builders',
      role: 'Graphic Designer',
      period: '2026 – Present',
      org: 'AWS Student Builder Group (KARE)',
      scope: 'Event Branding & Inauguration',
      image: 'assets/projects/aws-kare.jpg',
      imageBg: '#3e1275',
      alt: 'AWS KARE Cloud Clubs Inauguration Banner — 14th March 2026',
      desc: 'Led event branding and inauguration visuals for KARE Cloud Clubs (Powered by AWS). Designed high-impact stage banners, social media launch kits, and campus visual communications.',
      highlights: [
        'Designed the official KARE Cloud Clubs Inauguration banner (March 2026)',
        'Produced social media creatives and event launch promos for AWS initiatives',
        'Blended campus heritage motifs with crisp cloud-themed visual direction'
      ],
      tags: ['Event Branding', 'Social Creatives', 'Photoshop', 'AWS KARE']
    },
    {
      id: 'motion-graphics',
      heading: 'Motion Graphics',
      role: 'Motion & Visual Designer',
      period: '2025',
      org: 'DevFest Madurai 2025',
      scope: 'Motion Graphics & Event Poster',
      image: 'assets/projects/devfest-madurai.jpg',
      imageBg: '#f7f8f6',
      alt: 'DevFest Madurai 2025 Event Visual — Dec 13, 2025',
      desc: 'Crafted motion graphics and expressive event identity visuals for DevFest Madurai 2025 — fusing iconic local Madurai architecture with clean developer typography and energetic motion timing.',
      highlights: [
        'Delivered event motion graphics and promotional visuals for DevFest Madurai 2025',
        'Paired bold display typography with textured temple-inspired visual framing',
        'Coordinated multi-partner branding across GDG KARE, GDG Madurai, and StartupTN'
      ],
      tags: ['Motion Graphics', 'DevFest 2025', 'Typography', 'Event Poster']
    },
    {
      id: 'freelance-work',
      heading: 'Freelance Work',
      role: 'Freelance Creative Designer',
      period: 'Present',
      org: 'ABC Creative Studio',
      scope: 'Branding & Client Collateral',
      image: 'assets/projects/freelance-work.jpg',
      imageBg: '#f4f4f6',
      alt: 'Freelance Client Identity & Print Banner Design',
      desc: 'Partnered with clients across industries to deliver clean brand identities, business profile banners, print collateral, and promotional digital creatives built for immediate clarity and trust.',
      highlights: [
        'Designed custom client profile cards, print banners, and digital collateral',
        'Delivered branding & promotional identity kits across 50+ freelance clients',
        'Balanced crisp portrait compositing, clear hierarchy, and bilingual typography'
      ],
      tags: ['Freelance', 'Brand Identity', 'Print & Digital', '50+ Clients']
    }
  ];

  /* ------------------------------------------------------------------------
     DEVELOPER MODE DATA (Grounded strictly in Veera's Developer Resume PDF)
     ------------------------------------------------------------------------ */
  const DEV_SKILL_CAPSULES = [
    {
      id: 'python',
      label: 'Python',
      year: 'Core',
      category: 'Language',
      color: '#38bdf8',
      glow: 'rgba(56, 189, 248, 0.40)',
      desc: 'Backend scripting, AI pipelines, data workflows, and research automation systems.',
      where: 'AI Apps & Automation Systems · B.Tech CSE',
      vx: -33, vy: -22, delay: 0.00, pop: 'right', dur: 4.5
    },
    {
      id: 'react',
      label: 'React.js',
      year: 'Frontend',
      category: 'Web Dev',
      color: '#61dafb',
      glow: 'rgba(97, 218, 251, 0.40)',
      desc: 'Interactive component-driven web applications built for clarity, responsiveness, and speed.',
      where: 'StartupiQ & Modern Web Platforms',
      vx: 32, vy: -24, delay: 0.06, pop: 'left', dur: 4.9
    },
    {
      id: 'genai',
      label: 'Generative AI',
      year: 'AI / LLM',
      category: 'AI Engineering',
      color: '#818cf8',
      glow: 'rgba(129, 140, 248, 0.40)',
      desc: 'Integrating LLMs into real-world applications for idea discovery, search, and automated insights.',
      where: 'Aap Ki Bhari & StartupiQ',
      vx: -36, vy: -5, delay: 0.12, pop: 'right', dur: 5.2
    },
    {
      id: 'rag',
      label: 'RAG Systems',
      year: 'AI / LLM',
      category: 'Retrieval',
      color: '#34d399',
      glow: 'rgba(52, 211, 153, 0.40)',
      desc: 'Retrieval-Augmented Generation pipelines powering personalized search and grounded recommendations.',
      where: 'Aap Ki Bhari (RAG · Supabase · GenAI)',
      vx: 36, vy: -6, delay: 0.09, pop: 'left', dur: 4.7
    },
    {
      id: 'prompting',
      label: 'Prompt Engineering',
      year: 'AI / LLM',
      category: 'LLMs',
      color: '#a78bfa',
      glow: 'rgba(167, 139, 250, 0.40)',
      desc: 'Designing structured prompts, evaluation criteria, and reliable multi-step AI workflows.',
      where: 'AI-Powered Apps & Research Automation',
      vx: -32, vy: 12, delay: 0.16, pop: 'right', dur: 4.4
    },
    {
      id: 'sql-supabase',
      label: 'SQL & Supabase',
      year: 'Database',
      category: 'Backend',
      color: '#3ecf8e',
      glow: 'rgba(62, 207, 142, 0.40)',
      desc: 'Relational database schemas, secure user authentication, and real-time data synchronization.',
      where: 'Aap Ki Bhari & StartupiQ',
      vx: 33, vy: 11, delay: 0.14, pop: 'left', dur: 5.1
    },
    {
      id: 'html-css',
      label: 'HTML & CSS',
      year: 'Web',
      category: 'Frontend',
      color: '#60a5fa',
      glow: 'rgba(96, 165, 250, 0.40)',
      desc: 'Semantic structure, GPU-smooth animations, glassmorphism, and responsive layout engineering.',
      where: 'Portfolio & Full-Stack Web Apps',
      vx: -28, vy: 28, delay: 0.20, pop: 'right', dur: 4.8
    },
    {
      id: 'system-design',
      label: 'System Design',
      year: 'Concepts',
      category: 'Architecture',
      color: '#f472b6',
      glow: 'rgba(244, 114, 182, 0.38)',
      desc: 'Translating user problems into clean data flows, scalable architectures, and intuitive UI/UX.',
      where: 'Full-Stack Products & MLSC Hackathon',
      vx: 29, vy: 27, delay: 0.18, pop: 'left', dur: 4.6
    },
    {
      id: 'git-github',
      label: 'Git & GitHub',
      year: 'Tools',
      category: 'Workflow',
      color: '#fb923c',
      glow: 'rgba(251, 146, 60, 0.38)',
      desc: 'Version control, branch collaboration, automated Vercel CI/CD deployments, and clean history.',
      where: 'All Engineering & Team Projects',
      vx: -23, vy: -33, delay: 0.22, pop: 'bottom', dur: 5.3
    }
  ];

  const DEV_PROJECTS = [
    {
      id: 'aap-ki-bhari',
      heading: 'Aap Ki Bhari',
      role: 'AI / Full-Stack Developer',
      period: 'RAG · Supabase',
      org: 'Generative AI Platform',
      scope: 'AI / RAG Application',
      imageBg: '#091526',
      previewSvg: `
        <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aap Ki Bhari RAG Platform Architecture Preview">
          <defs>
            <linearGradient id="akbBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#071324"/><stop offset="100%" stop-color="#0e223d"/></linearGradient>
            <radialGradient id="akbGlow" cx="76%" cy="24%" r="60%"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.30"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/></radialGradient>
          </defs>
          <rect width="640" height="360" fill="url(#akbBg)"/><rect width="640" height="360" fill="url(#akbGlow)"/>
          <rect x="44" y="42" width="552" height="276" rx="16" fill="rgba(255,255,255,0.035)" stroke="rgba(56,189,248,0.28)"/>
          <rect x="74" y="72" width="160" height="12" rx="6" fill="#38bdf8" fill-opacity="0.9"/>
          <text x="74" y="126" fill="#ffffff" font-family="sans-serif" font-weight="800" font-size="34">Aap Ki Bhari</text>
          <text x="74" y="152" fill="rgba(125,211,252,0.78)" font-family="monospace" font-size="13">RAG · Supabase · Generative AI</text>
          <!-- Search Bar -->
          <rect x="74" y="178" width="492" height="44" rx="22" fill="rgba(7,16,32,0.8)" stroke="rgba(56,189,248,0.45)"/>
          <circle cx="104" cy="200" r="8" fill="none" stroke="#38bdf8" stroke-width="2"/>
          <line x1="110" y1="206" x2="116" y2="212" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
          <rect x="130" y="196" width="210" height="8" rx="4" fill="rgba(255,255,255,0.34)"/>
          <rect x="468" y="187" width="88" height="26" rx="13" fill="#38bdf8"/>
          <text x="512" y="204" text-anchor="middle" fill="#06101c" font-family="sans-serif" font-weight="700" font-size="11">SEARCH</text>
          <!-- Result Pipeline Nodes -->
          <rect x="74" y="242" width="152" height="52" rx="10" fill="rgba(62,207,142,0.12)" stroke="rgba(62,207,142,0.38)"/>
          <text x="92" y="264" fill="#6ee7b7" font-family="monospace" font-size="11">AUTH + REALTIME</text>
          <text x="92" y="281" fill="rgba(255,255,255,0.6)" font-family="sans-serif" font-size="11">Supabase DB</text>
          <rect x="244" y="242" width="152" height="52" rx="10" fill="rgba(56,189,248,0.12)" stroke="rgba(56,189,248,0.38)"/>
          <text x="262" y="264" fill="#7dd3fc" font-family="monospace" font-size="11">RAG PIPELINE</text>
          <text x="262" y="281" fill="rgba(255,255,255,0.6)" font-family="sans-serif" font-size="11">Smart Retrieval</text>
          <rect x="414" y="242" width="152" height="52" rx="10" fill="rgba(129,140,248,0.12)" stroke="rgba(129,140,248,0.38)"/>
          <text x="432" y="264" fill="#c4b5fd" font-family="monospace" font-size="11">RECOMMEND</text>
          <text x="432" y="281" fill="rgba(255,255,255,0.6)" font-family="sans-serif" font-size="11">Personalized Match</text>
        </svg>`,
      desc: 'Built an AI-driven search and recommendation platform that matches users with personalized support resources using Retrieval-Augmented Generation, real-time data, and fast frontend rendering.',
      highlights: [
        'Engineered an AI-driven search & recommendation flow powered by RAG',
        'Implemented secure user authentication and real-time Supabase database updates',
        'Optimized frontend performance for seamless accessibility and engagement'
      ],
      tags: ['RAG', 'Supabase', 'Generative AI', 'Auth']
    },
    {
      id: 'startup-iq',
      heading: 'StartupiQ',
      role: 'Full-Stack Developer',
      period: 'React.js · Supabase',
      org: 'AI Market Research App',
      scope: 'Full-Stack Web App (React + Supabase)',
      imageBg: '#0c1124',
      previewSvg: `
        <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="StartupiQ AI Insights Dashboard Preview">
          <defs>
            <linearGradient id="siqBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0b1022"/><stop offset="100%" stop-color="#141936"/></linearGradient>
            <radialGradient id="siqGlow" cx="25%" cy="28%" r="60%"><stop offset="0%" stop-color="#818cf8" stop-opacity="0.32"/><stop offset="100%" stop-color="#818cf8" stop-opacity="0"/></radialGradient>
          </defs>
          <rect width="640" height="360" fill="url(#siqBg)"/><rect width="640" height="360" fill="url(#siqGlow)"/>
          <rect x="44" y="42" width="552" height="276" rx="16" fill="rgba(255,255,255,0.035)" stroke="rgba(129,140,248,0.32)"/>
          <text x="74" y="96" fill="#ffffff" font-family="sans-serif" font-weight="800" font-size="34">StartupiQ</text>
          <text x="74" y="122" fill="rgba(165,180,252,0.85)" font-family="monospace" font-size="13">React.js · Supabase · Generative AI</text>
          <!-- Signal Chart Card -->
          <rect x="74" y="148" width="290" height="142" rx="12" fill="rgba(10,14,28,0.7)" stroke="rgba(255,255,255,0.12)"/>
          <text x="96" y="176" fill="rgba(255,255,255,0.6)" font-family="monospace" font-size="11">MARKET SIGNALS</text>
          <path d="M96 260 L142 238 L188 248 L234 210 L282 222 L338 182" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="234" cy="210" r="4.5" fill="#818cf8"/>
          <circle cx="338" cy="182" r="5" fill="#38bdf8"/>
          <!-- Evaluation Cards -->
          <rect x="386" y="148" width="180" height="64" rx="12" fill="rgba(62,207,142,0.12)" stroke="rgba(62,207,142,0.36)"/>
          <text x="408" y="174" fill="#6ee7b7" font-family="monospace" font-size="11">IDEA DISCOVERY</text>
          <text x="408" y="196" fill="#fff" font-family="sans-serif" font-weight="700" font-size="16">AI Evaluation</text>
          <rect x="386" y="226" width="180" height="64" rx="12" fill="rgba(56,189,248,0.12)" stroke="rgba(56,189,248,0.36)"/>
          <text x="408" y="252" fill="#7dd3fc" font-family="monospace" font-size="11">AUTOMATED</text>
          <text x="408" y="274" fill="#fff" font-family="sans-serif" font-weight="700" font-size="16">Market Insights</text>
        </svg>`,
      desc: 'Developed a web application that leverages Generative AI to provide startup idea discovery and automated market insights, turning complex AI evaluation data into clean, actionable interfaces.',
      highlights: [
        'Built responsive AI idea discovery and market research workflows in React.js',
        'Designed integrated Supabase database schemas and recommendation logic',
        'Crafted intuitive UI views to present complex AI-generated evaluations clearly'
      ],
      tags: ['React.js', 'Supabase', 'Generative AI', 'SQL']
    },
    {
      id: 'mlsc-hackathon',
      heading: 'MLSC Hackathon',
      role: 'Top 5 Finalist',
      period: 'Hackathon',
      org: 'Team Engineering Build',
      scope: 'Data-Driven Solution',
      imageBg: '#091926',
      previewSvg: `
        <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MLSC Hackathon Top 5 Achievement Preview">
          <defs>
            <linearGradient id="mlscBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#071522"/><stop offset="100%" stop-color="#0f2538"/></linearGradient>
            <radialGradient id="mlscGlow" cx="50%" cy="46%" r="55%"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.28"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/></radialGradient>
          </defs>
          <rect width="640" height="360" fill="url(#mlscBg)"/><rect width="640" height="360" fill="url(#mlscGlow)"/>
          <circle cx="320" cy="158" r="88" fill="rgba(56,189,248,0.08)" stroke="rgba(56,189,248,0.38)" stroke-width="1.5"/>
          <text x="320" y="148" text-anchor="middle" fill="#38bdf8" font-family="monospace" font-size="14" letter-spacing="4">ACHIEVEMENT</text>
          <text x="320" y="190" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="800" font-size="48">TOP 5</text>
          <text x="320" y="286" text-anchor="middle" fill="#e2e8f0" font-family="sans-serif" font-weight="700" font-size="22" letter-spacing="1.2">MLSC Hackathon</text>
          <text x="320" y="312" text-anchor="middle" fill="rgba(125,211,252,0.75)" font-family="monospace" font-size="12">DATA-DRIVEN TECHNOLOGY SOLUTION</text>
        </svg>`,
      desc: 'Secured a Top 5 position at the MLSC Hackathon, collaborating closely with a team under strict time constraints to architect, build, and pitch an innovative data-driven technology solution.',
      highlights: [
        'Placed Top 5 overall competing in a fast-paced team hackathon environment',
        'Combined rapid prototyping, system design, and clean frontend execution',
        'Delivered a working data-driven solution under tight time constraints'
      ],
      tags: ['Top 5', 'Hackathon', 'Teamwork', 'System Design']
    },
    {
      id: 'devfest-gdg-dev',
      heading: 'GDG & DevFest',
      role: 'Designer & Volunteer',
      period: '2025 – 2026',
      org: 'GDG KARE · Google DevFest',
      scope: 'Developer Community',
      imageBg: '#0a1426',
      previewSvg: `
        <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GDG On Campus KARE and Google DevFest Community Preview">
          <defs>
            <linearGradient id="gdgdBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#091224"/><stop offset="100%" stop-color="#111d36"/></linearGradient>
          </defs>
          <rect width="640" height="360" fill="url(#gdgdBg)"/>
          <rect x="64" y="64" width="244" height="232" rx="16" fill="rgba(56,189,248,0.08)" stroke="rgba(56,189,248,0.32)"/>
          <text x="92" y="122" fill="#38bdf8" font-family="monospace" font-size="12" letter-spacing="2">2025 – 2026</text>
          <text x="92" y="164" fill="#fff" font-family="sans-serif" font-weight="800" font-size="26">GDG KARE</text>
          <text x="92" y="194" fill="rgba(255,255,255,0.68)" font-family="sans-serif" font-size="13">UI/UX for technical events</text>
          <text x="92" y="214" fill="rgba(255,255,255,0.68)" font-family="sans-serif" font-size="13">&amp; digital platforms</text>
          <rect x="332" y="64" width="244" height="232" rx="16" fill="rgba(62,207,142,0.08)" stroke="rgba(62,207,142,0.32)"/>
          <text x="360" y="122" fill="#6ee7b7" font-family="monospace" font-size="12" letter-spacing="2">VOLUNTEER</text>
          <text x="360" y="164" fill="#fff" font-family="sans-serif" font-weight="800" font-size="26">DevFest</text>
          <text x="360" y="194" fill="rgba(255,255,255,0.68)" font-family="sans-serif" font-size="13">Event coordination &amp;</text>
          <text x="360" y="214" fill="rgba(255,255,255,0.68)" font-family="sans-serif" font-size="13">technical session support</text>
        </svg>`,
      desc: 'Active contributor in the developer community — bridging UI/UX design for technical platforms at GDG On Campus KARE and supporting live sessions and participants at Google DevFest.',
      highlights: [
        'UI/UX Designer at GDG On Campus KARE (2025–2026) for digital platforms & events',
        'Volunteered at Google DevFest supporting coordination & technical sessions',
        'Connected design craft with full-stack engineering and community leadership'
      ],
      tags: ['GDG KARE', 'Google DevFest', 'UI/UX', 'Community']
    }
  ];

  let activeMode = 'designer';
  try {
    const savedMode = localStorage.getItem('veera_portfolio_mode');
    if (savedMode === 'developer' || savedMode === 'designer') activeMode = savedMode;
  } catch (_) {}

  const getSkillsList = () => activeMode === 'developer' ? DEV_SKILL_CAPSULES : SKILL_CAPSULES;
  const getProjectsList = () => activeMode === 'developer' ? DEV_PROJECTS : PROJECTS;

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const stage = document.getElementById('portfolio-stage');
  const stageCanvas = document.getElementById('stage-canvas');
  const CANVAS_W = 1440;
  const CANVAS_H = 900;
  let stageScale = 1;
  let canvasW = CANVAS_W;
  let canvasH = CANVAS_H;

  function updateStageScale() {
    const iw = window.innerWidth;
    const ih = window.innerHeight;
    stageScale = Math.min(iw / CANVAS_W, ih / CANVAS_H);
    // On wide/landscape screens, stretch canvas width to fill 100% edge-to-edge (zero side gaps!).
    // On narrow portrait phones/tablets, preserve the exact 1440×900 layout cleanly.
    const isLandscape = iw / ih >= 1.45;
    canvasW = isLandscape ? Math.max(CANVAS_W, iw / stageScale) : CANVAS_W;
    canvasH = CANVAS_H;
    if (stageCanvas) {
      stageCanvas.style.width = `${canvasW.toFixed(1)}px`;
      stageCanvas.style.height = `${canvasH.toFixed(1)}px`;
      stageCanvas.style.setProperty('--stage-scale', stageScale.toFixed(5));
    }
  }

  const aura = document.querySelector('.stage-aura');
  const watermark = document.getElementById('stage-watermark');
  const portrait = document.getElementById('portrait-stage');
  const header = document.getElementById('site-header');
  const rail = document.getElementById('screen-rail');
  const railDots = Array.from(document.querySelectorAll('.rail-dot'));
  const heroLeft = document.getElementById('hero-left-block');
  const heroRight = document.getElementById('hero-right-block');
  const heroDock = document.getElementById('hero-dock');
  const scrollCue = document.getElementById('scroll-cue');
  const skillsHint = document.getElementById('skills-hint-pill');
  const brandLogo = document.getElementById('brand-logo-morph');
  const heroLogoAnchor = document.getElementById('hero-logo-anchor');

  // Cached FLIP coordinates for the single morphing "Veera." logo
  let logoMetrics = { startX: 48, startY: 540, endX: 48, endY: 26, endScale: 0.48 };
  let lastMeasuredW = 0;
  let lastMeasuredH = 0;

  function measureLogoMorph() {
    if (!brandLogo || !heroLogoAnchor || !header || !stageCanvas) return;
    lastMeasuredW = window.innerWidth;
    lastMeasuredH = window.innerHeight;
    updateStageScale();
    const canvasRect = stageCanvas.getBoundingClientRect();
    const s = stageScale || 1;

    // Measure un-transformed natural position of anchor inside 1440×900 canvas
    const prevTransform = heroLeft ? heroLeft.style.transform : '';
    if (heroLeft) heroLeft.style.transform = 'none';
    const anchorRect = heroLogoAnchor.getBoundingClientRect();
    if (heroLeft) heroLeft.style.transform = prevTransform;

    const headerRect = header.getBoundingClientRect();
    const padLeft = parseFloat(getComputedStyle(header).paddingLeft) || 55;
    const baseFontSize = parseFloat(getComputedStyle(brandLogo).fontSize) || 63;
    const targetFontSize = 31;
    const endScale = targetFontSize / baseFontSize;
    const anchorH = (anchorRect.height / s) || baseFontSize;
    const headerH = (headerRect.height / s) || 90;

    logoMetrics = {
      startX: (anchorRect.left - canvasRect.left) / s,
      startY: (anchorRect.top - canvasRect.top) / s,
      endX: padLeft,
      endY: Math.max(16, (headerH - anchorH * endScale) / 2),
      endScale
    };
  }

  const sectionEls = {
    hero: document.getElementById('screen-hero'),
    about: document.getElementById('screen-about'),
    menu: document.getElementById('screen-menu'),
    skills: document.getElementById('screen-skills'),
    projects: document.getElementById('screen-projects'),
    contact: document.getElementById('screen-contact')
  };

  let capsuleNodes = [];
  let currentProjectIdx = 0;
  let activeBeat = 0;

  /* ------------------------------------------------------------------------
     Continuous Scroll Math Helpers
     ------------------------------------------------------------------------ */
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (t) => t * t * (3 - 2 * t);
  const easeOutBack = (t) => {
    const c1 = 1.45;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };

  // Identical desktop portrait keyframes across every device size (canvas scaled uniformly)
  const PORTRAIT_KEYS = [
    { x: 0,   y: 0, scale: 1.00 }, // 0: Hero (center)
    { x: 20,  y: 0, scale: 1.02 }, // 1: Who's Here (right — zero hard edge)
    { x: -13, y: 0, scale: 1.02 }, // 2: Menu (left — zero hard edge)
    { x: 0,   y: 0, scale: 0.99 }, // 3: Skills (DEAD CENTER)
    { x: 20,  y: 0, scale: 1.02 }, // 4: Projects (right — zero hard edge)
    { x: 0,   y: 0, scale: 1.03 }  // 5: Say Hello (center behind glass)
  ];

  function samplePortrait(p) {
    const clamped = clamp(p, 0, PORTRAIT_KEYS.length - 1);
    const i = Math.floor(clamped);
    const j = Math.min(PORTRAIT_KEYS.length - 1, i + 1);
    const t = smoothstep(clamped - i);
    const a = PORTRAIT_KEYS[i];
    const b = PORTRAIT_KEYS[j];
    return {
      x: lerp(a.x, b.x, t),
      y: lerp(a.y, b.y, t),
      scale: lerp(a.scale, b.scale, t)
    };
  }

  // Smooth bell visibility centered at `center`, fully visible near center, 0 outside `halfSpan`
  function sectionPresence(p, center, halfSpan = 0.62) {
    const d = Math.abs(p - center);
    if (d >= halfSpan) return 0;
    const norm = 1 - d / halfSpan;
    return smoothstep(clamp(norm * 1.45, 0, 1));
  }

  function playClick() {
    if (window.soundEngine) window.soundEngine.playClick();
  }

  /* ------------------------------------------------------------------------
     Build Organic Skill Capsules (Beat 3)
     ------------------------------------------------------------------------ */
  function buildSkillCapsules() {
    const host = document.getElementById('skills-orbit-stage');
    if (!host) return;
    host.innerHTML = '';
    capsuleNodes = [];

    const isMobile = () => window.innerWidth <= 820;

    getSkillsList().forEach((skill, i) => {
      const wrap = document.createElement('div');
      wrap.className = 'skill-capsule-wrap';
      wrap.setAttribute('data-pop', skill.pop);
      wrap.style.setProperty('--cap-accent', `${skill.color}88`);
      wrap.style.setProperty('--cap-color', skill.color);
      wrap.style.setProperty('--cap-glow', skill.glow);
      wrap.style.setProperty('--float-dur', `${skill.dur}s`);
      wrap.style.setProperty('--float-delay', `${(i * 0.37) % 2.4}s`);

      wrap.innerHTML = `
        <div class="skill-capsule-float">
          <button class="skill-capsule" type="button" aria-label="${skill.label} — ${skill.year}">
            <span class="cap-dot" aria-hidden="true"></span>
            <span class="cap-label">${skill.label}</span>
            <span class="cap-year">${skill.year}</span>
          </button>
          <div class="skill-popover" role="tooltip">
            <div class="pop-meta">
              <span class="pop-when">${skill.year}</span>
              <span class="pop-cat">${skill.category}</span>
            </div>
            <div class="pop-title">${skill.label}</div>
            <p class="pop-desc">${skill.desc}</p>
            <div class="pop-where">${skill.where}</div>
          </div>
        </div>
      `;

      // Click/tap pins popover nicely for touch devices
      const btn = wrap.querySelector('.skill-capsule');
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const wasPinned = wrap.classList.contains('is-pinned');
        capsuleNodes.forEach(n => n.el.classList.remove('is-pinned'));
        if (!wasPinned) {
          wrap.classList.add('is-pinned');
          playClick();
        }
      });

      host.appendChild(wrap);
      capsuleNodes.push({ el: wrap, skill, isMobile });
    });

    document.addEventListener('click', () => {
      capsuleNodes.forEach(n => n.el.classList.remove('is-pinned'));
    });
  }

  /* ------------------------------------------------------------------------
     Continuous rAF Damped Render Loop (60/120fps, sleeps when idle)
     ------------------------------------------------------------------------ */
  let currentP = 0;
  let targetP = 0;
  let rafId = null;

  function getMaxScroll() {
    return Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  }

  function updateTargetFromScroll() {
    const max = getMaxScroll();
    targetP = clamp((window.scrollY / max) * (SCREEN_ORDER.length - 1), 0, SCREEN_ORDER.length - 1);
    startLoop();
  }

  function setSectionState(el, opacity, offsetX, offsetY, scale = 1, interactiveThreshold = 0.65) {
    if (!el) return;
    const inView = opacity > 0.015;
    el.classList.toggle('is-in-view', inView);
    el.classList.toggle('is-interactive', opacity > interactiveThreshold);
    if (opacity >= 0.995 && Math.abs(offsetX) < 0.5 && Math.abs(offsetY) < 0.5 && Math.abs(scale - 1) < 0.002) {
      // Clear transform/opacity stacking lock when settled so child backdrop-filter samples the portrait cleanly!
      el.style.opacity = '1';
      el.style.transform = 'none';
    } else {
      el.style.opacity = opacity.toFixed(3);
      el.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
    }
  }

  function renderFrame(p) {
    // 1. Update active beat marker for header / rail / URL
    const nearestBeat = Math.round(clamp(p, 0, SCREEN_ORDER.length - 1));
    if (nearestBeat !== activeBeat) {
      activeBeat = nearestBeat;
      const name = SCREEN_ORDER[activeBeat];
      stage?.setAttribute('data-screen', name);
      railDots.forEach((dot, idx) => dot.classList.toggle('is-active', idx === activeBeat));
      if (activeBeat !== 3) {
        capsuleNodes.forEach(n => n.el.classList.remove('is-pinned'));
      }
      if (history.replaceState) {
        history.replaceState(null, '', name === 'hero' ? '#home' : `#${name}`);
      }
    }

    // 2. Choreographed Portrait & Aura (uses actual fluid canvas width!)
    const port = samplePortrait(p);
    if (portrait) {
      const px = (port.x / 100) * canvasW;
      portrait.style.transform = `translate3d(calc(-50% + ${px.toFixed(1)}px), ${port.y.toFixed(2)}%, 0) scale(${port.scale.toFixed(3)})`;
      portrait.style.opacity = '1';
    }
    if (aura) {
      const ax = (port.x * 0.85 / 100) * canvasW;
      aura.style.transform = `translate3d(calc(-50% + ${ax.toFixed(1)}px), -50%, 0)`;
    }

    // 3. Watermark (Hero only) & Persistent Header (Beats 1–5)
    if (watermark) {
      const wmOp = clamp(1 - p * 1.9, 0, 1);
      const wmY = -clamp(p, 0, 1) * 28;
      watermark.style.opacity = wmOp.toFixed(3);
      watermark.style.transform = `translate3d(-50%, ${wmY.toFixed(1)}px, 0)`;
    }
    if (header) {
      const hOp = smoothstep(clamp((p - 0.25) / 0.48, 0, 1));
      const hY = (1 - hOp) * -12;
      header.style.opacity = hOp.toFixed(3);
      header.style.transform = `translate3d(0, ${hY.toFixed(1)}px, 0)`;
      header.classList.toggle('is-interactive', hOp > 0.55);
    }
    if (brandLogo) {
      if (window.innerWidth !== lastMeasuredW || window.innerHeight !== lastMeasuredH) {
        measureLogoMorph();
      }
      // Smoothly glide "Veera." from mid-left Hero directly into top-left Header corner
      const morphT = smoothstep(clamp(p / 0.82, 0, 1));
      const lx = lerp(logoMetrics.startX, logoMetrics.endX, morphT);
      const ly = lerp(logoMetrics.startY, logoMetrics.endY, morphT);
      const ls = lerp(1, logoMetrics.endScale, morphT);
      brandLogo.style.transform = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0) scale(${ls.toFixed(4)})`;
    }
    if (rail) {
      rail.classList.toggle('is-visible', p > 0.3);
    }

    // 4. Beat 0 — Hero Elements
    const heroOp = sectionPresence(p, 0, 0.68);
    if (sectionEls.hero) {
      sectionEls.hero.classList.toggle('is-in-view', heroOp > 0.015);
      sectionEls.hero.classList.toggle('is-interactive', heroOp > 0.55);
      sectionEls.hero.style.opacity = heroOp.toFixed(3);
    }
    const heroShift = clamp(p, 0, 1);
    if (heroLeft)  heroLeft.style.transform  = `translate3d(${(-heroShift * 42).toFixed(1)}px, 0, 0)`;
    if (heroRight) heroRight.style.transform = `translate3d(${(heroShift * 42).toFixed(1)}px, 0, 0)`;
    if (heroDock)  heroDock.style.transform  = `translate3d(-50%, ${(heroShift * 34).toFixed(1)}px, 0)`;
    if (scrollCue) scrollCue.style.opacity   = clamp(1 - p * 4, 0, 1).toFixed(3);

    // 5. Beat 1 — Who's Here (Slides in cleanly from left)
    const aboutOp = sectionPresence(p, 1, 0.64);
    const aboutOffset = (1 - p) * 48; // enters from below/left as you scroll
    setSectionState(sectionEls.about, aboutOp, -Math.abs(1 - p) * 32, aboutOffset * 0.28, 1);

    // 6. Beat 2 — Explore Menu Pills (Slides in from right)
    const menuOp = sectionPresence(p, 2, 0.64);
    setSectionState(sectionEls.menu, menuOp, Math.abs(2 - p) * 44, (2 - p) * 14, 1);

    // 7. Beat 3 — Skills Capsules Popping From Behind Centered Portrait!
    const skillsOp = sectionPresence(p, 3, 0.72);
    if (sectionEls.skills) {
      sectionEls.skills.classList.toggle('is-in-view', skillsOp > 0.015);
      sectionEls.skills.classList.toggle('is-interactive', skillsOp > 0.55);
      sectionEls.skills.style.opacity = '1'; // individual capsules carry smooth opacity!
    }
    if (skillsHint) {
      skillsHint.style.opacity = skillsOp.toFixed(3);
      skillsHint.style.transform = `translate3d(-50%, ${((1 - skillsOp) * 18).toFixed(1)}px, 0)`;
    }

    const vw = CANVAS_W;
    const vh = CANVAS_H;

    capsuleNodes.forEach(({ el, skill }) => {
      const rawDist = Math.abs(p - 3);
      const localProgress = clamp(1 - (rawDist - skill.delay * 0.35) / 0.58, 0, 1);
      const easedPop = localProgress > 0 ? easeOutBack(localProgress) : 0;

      const targetX = (skill.vx / 100) * vw;
      const targetY = (skill.vy / 100) * vh;

      // Emerge organically from behind Veera's center torso (0, 6vh) outward!
      const originY = vh * 0.06;
      const curX = targetX * easedPop;
      const curY = lerp(originY, targetY, easedPop);
      const curScale = lerp(0.18, 1, clamp(localProgress * 1.15, 0, 1));
      const curOp = smoothstep(clamp(localProgress * 1.5, 0, 1));

      el.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) scale(${curScale.toFixed(3)})`;
      el.style.opacity = curOp.toFixed(3);
      el.classList.toggle('is-live', localProgress > 0.6);
    });

    // 8. Beat 4 — Projects (Slides in cleanly on left)
    const projOp = sectionPresence(p, 4, 0.64);
    setSectionState(sectionEls.projects, projOp, -Math.abs(4 - p) * 32, (4 - p) * 12, 1);

    // 9. Beat 5 — Say Hello (Zero-delay clean fade + slight scale lift)
    const contactOp = sectionPresence(p, 5, 0.68);
    const cScale = lerp(0.955, 1, contactOp);
    const cY = (1 - contactOp) * 26;
    setSectionState(sectionEls.contact, contactOp, 0, cY, cScale, 0.55);
  }

  function tick() {
    const diff = targetP - currentP;
    if (Math.abs(diff) < 0.0008) {
      currentP = targetP;
      renderFrame(currentP);
      rafId = null;
      return;
    }
    // Crisp, buttery damping factor (responsive without feeling floaty or delayed!)
    currentP += diff * 0.14;
    renderFrame(currentP);
    rafId = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (rafId === null) {
      rafId = requestAnimationFrame(tick);
    }
  }

  /* ------------------------------------------------------------------------
     Smooth Programmatic Navigation (Glides straight through portrait choreography)
     ------------------------------------------------------------------------ */
  function goToScreen(screenId, opts = {}) {
    const idx = SCREEN_ORDER.indexOf(screenId);
    if (idx === -1) return;
    const max = getMaxScroll();
    const top = (idx / (SCREEN_ORDER.length - 1)) * max;

    if (!opts.silent) playClick();

    if (opts.instant) {
      window.scrollTo(0, top);
      currentP = idx;
      targetP = idx;
      renderFrame(idx);
    } else {
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }

  window.portfolioNav = {
    goToScreen,
    openSkills: () => goToScreen('skills'),
    openResume,
    selectProject
  };

  /* ------------------------------------------------------------------------
     Wire Navigation, Keyboard & Scroll Events
     ------------------------------------------------------------------------ */
  function initNav() {
    document.querySelectorAll('[data-go-screen]').forEach(btn => {
      btn.addEventListener('click', () => {
        goToScreen(btn.getAttribute('data-go-screen'));
      });
    });

    const soundBtn = document.getElementById('sound-toggle-btn');
    if (soundBtn && window.soundEngine) {
      soundBtn.classList.toggle('is-muted', !window.soundEngine.enabled);
      soundBtn.addEventListener('click', () => {
        const enabled = window.soundEngine.toggle();
        soundBtn.classList.toggle('is-muted', !enabled);
        if (enabled) window.soundEngine.playClick();
      });
    }

    const openSearch = () => window.spotlightEngine?.open();
    document.getElementById('header-search-btn')?.addEventListener('click', openSearch);
    document.getElementById('dock-search-btn')?.addEventListener('click', openSearch);

    // Authentic macOS Dock Gaussian magnification & bounce on BOTH Designer & Developer trays
    const wireDockTray = (trayId) => {
      const dockTray = document.getElementById(trayId);
      if (!dockTray) return;
      const appBtns = Array.from(dockTray.querySelectorAll('.mac-app-btn'));
      dockTray.addEventListener('mousemove', (e) => {
        const s = stageScale || 1;
        const mouseX = e.clientX;
        appBtns.forEach(btn => {
          const rect = btn.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const dist = Math.abs(mouseX - cx) / s;
          const intensity = Math.exp(-(dist * dist) / (2 * 64 * 64));
          const scale = 1 + 0.34 * intensity;
          const rise = -11 * intensity;
          btn.style.transform = `translate3d(0, ${rise.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        });
      });

      dockTray.addEventListener('mouseleave', () => {
        appBtns.forEach(btn => {
          btn.style.transform = '';
        });
      });

      appBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          btn.classList.remove('is-bouncing');
          void btn.offsetWidth;
          btn.classList.add('is-bouncing');
          window.soundEngine?.playBounce?.();
          setTimeout(() => btn.classList.remove('is-bouncing'), 580);
        });
      });
    };
    wireDockTray('macos-dock-tray');
    wireDockTray('macos-dock-tray-dev');

    window.addEventListener('scroll', updateTargetFromScroll, { passive: true });
    const handleResize = () => {
      requestAnimationFrame(() => {
        measureLogoMorph();
        renderFrame(currentP);
      });
    };
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('orientationchange', handleResize, { passive: true });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (resumeModal?.classList.contains('is-open')) {
          closeResume();
          return;
        }
        capsuleNodes.forEach(n => n.el.classList.remove('is-pinned'));
      }

      if (resumeModal?.classList.contains('is-open')) return;
      if (document.getElementById('spotlight-backdrop')?.classList.contains('show')) return;
      const tag = e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        if (activeBeat < SCREEN_ORDER.length - 1) {
          e.preventDefault();
          goToScreen(SCREEN_ORDER[activeBeat + 1]);
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        if (activeBeat > 0) {
          e.preventDefault();
          goToScreen(SCREEN_ORDER[activeBeat - 1]);
        }
      } else if (activeBeat === 4 && e.key === 'ArrowRight') {
        selectProject((currentProjectIdx + 1) % getProjectsList().length);
      } else if (activeBeat === 4 && e.key === 'ArrowLeft') {
        selectProject((currentProjectIdx - 1 + getProjectsList().length) % getProjectsList().length);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Who's Here Tabs
     ------------------------------------------------------------------------ */
  function initAboutTabs() {
    const tabs = document.querySelectorAll('[data-about-tab]');
    const panes = document.querySelectorAll('.about-pane');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const key = tab.getAttribute('data-about-tab');
        tabs.forEach(t => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        panes.forEach(p => p.classList.toggle('is-active', p.id === `about-pane-${key}`));
        playClick();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Projects Switcher
     ------------------------------------------------------------------------ */
  function selectProject(index) {
    const list = getProjectsList();
    currentProjectIdx = (index + list.length) % list.length;
    const p = list[currentProjectIdx];
    const headingEl = document.getElementById('project-heading-text');
    const slot = document.getElementById('project-content-slot');
    const pills = document.querySelectorAll('.project-idx-btn');

    if (headingEl) headingEl.textContent = p.heading;
    pills.forEach((pill, i) => pill.classList.toggle('is-active', i === currentProjectIdx));

    if (slot) {
      const mediaHtml = p.image
        ? `<img src="${p.image}" alt="${p.alt}" class="project-preview-img" loading="eager">`
        : p.previewSvg;
      slot.innerHTML = `
        <div class="project-body">
          <div class="project-preview" style="background: ${p.imageBg || '#0d1224'};">
            ${mediaHtml}
          </div>
          <div class="project-meta-line">
            <span>${p.role}</span>
            <span style="opacity:0.4;">·</span>
            <span>${p.period}</span>
            <span style="opacity:0.4;">·</span>
            <span class="meta-org">${p.org}</span>
          </div>
          <p class="project-desc">${p.desc}</p>
          <ul class="project-highlights">
            ${p.highlights.map(h => `<li>${h}</li>`).join('')}
          </ul>
          <div class="chip-cloud">
            ${p.tags.map(t => `<span class="meta-chip">${t}</span>`).join('')}
          </div>
        </div>
      `;
      slot.scrollTop = 0;
    }
  }

  function initProjects() {
    selectProject(0);

    document.querySelectorAll('.project-idx-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectProject(Number(btn.getAttribute('data-project-idx')));
        playClick();
      });
    });

    document.getElementById('project-prev-btn')?.addEventListener('click', () => {
      selectProject(currentProjectIdx - 1);
      playClick();
    });

    const goNext = () => {
      selectProject(currentProjectIdx + 1);
      playClick();
    };
    document.getElementById('project-next-btn')?.addEventListener('click', goNext);
    document.getElementById('project-next-text-btn')?.addEventListener('click', goNext);

    document.getElementById('project-inquire-btn')?.addEventListener('click', () => {
      const p = PROJECTS[currentProjectIdx];
      const msgBox = document.getElementById('hello-message');
      if (msgBox && !msgBox.value.trim()) {
        msgBox.value = `Hi Veera, I loved your ${p.heading} work (${p.scope}) and would love to discuss a similar project.`;
      }
      goToScreen('contact');
    });
  }

  /* ------------------------------------------------------------------------
     Resume Modal
     ------------------------------------------------------------------------ */
  const resumeModal = document.getElementById('resume-modal');
  const docImg = document.getElementById('resume-doc-img');
  const zoomLabel = document.getElementById('resume-zoom-reset');
  let resumeZoom = 1;

  function openResume() {
    resumeModal?.classList.add('is-open');
    document.body.classList.add('modal-locked');
    playClick();
  }

  function closeResume() {
    resumeModal?.classList.remove('is-open');
    document.body.classList.remove('modal-locked');
  }

  function initResumeModal() {
    document.querySelectorAll('[data-open-resume]').forEach(btn => {
      btn.addEventListener('click', openResume);
    });
    document.getElementById('resume-close-btn')?.addEventListener('click', closeResume);
    resumeModal?.addEventListener('click', (e) => {
      if (e.target === resumeModal) closeResume();
    });

    const modeBtns = document.querySelectorAll('[data-resume-mode]');
    const docView = document.getElementById('resume-view-document');
    const structView = document.getElementById('resume-view-structured');
    const zoomControls = document.getElementById('resume-zoom-controls');

    modeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-resume-mode');
        modeBtns.forEach(b => b.classList.toggle('is-active', b === btn));
        if (docView) docView.style.display = mode === 'document' ? 'flex' : 'none';
        if (structView) structView.style.display = mode === 'structured' ? 'block' : 'none';
        if (zoomControls) zoomControls.style.display = mode === 'document' ? 'inline-flex' : 'none';
        playClick();
      });
    });

    const applyZoom = () => {
      if (docImg) docImg.style.transform = `scale(${resumeZoom})`;
      if (zoomLabel) zoomLabel.textContent = `${Math.round(resumeZoom * 100)}%`;
    };
    document.getElementById('resume-zoom-in')?.addEventListener('click', () => {
      resumeZoom = Math.min(2, resumeZoom + 0.15);
      applyZoom();
    });
    document.getElementById('resume-zoom-out')?.addEventListener('click', () => {
      resumeZoom = Math.max(0.6, resumeZoom - 0.15);
      applyZoom();
    });
    zoomLabel?.addEventListener('click', () => {
      resumeZoom = 1;
      applyZoom();
    });
    document.getElementById('resume-print-btn')?.addEventListener('click', () => window.print());
  }

  /* ------------------------------------------------------------------------
     Say Hello Form & Copy Email
     ------------------------------------------------------------------------ */
  function initContact() {
    document.querySelectorAll('[data-copy]').forEach(btn => {
      btn.addEventListener('click', () => {
        const value = btn.getAttribute('data-copy');
        if (!value) return;
        navigator.clipboard.writeText(value).then(() => {
          const orig = btn.textContent;
          btn.textContent = 'Copied';
          btn.classList.add('is-copied');
          window.soundEngine?.playNotification();
          setTimeout(() => {
            btn.textContent = orig;
            btn.classList.remove('is-copied');
          }, 2000);
        });
      });
    });

    // Custom frosted dropdown for Project Scope (replaces native OS select)
    const scopeSelect = document.getElementById('project-scope-select');
    if (scopeSelect) {
      const trigger = scopeSelect.querySelector('.custom-select-trigger');
      const valueEl = scopeSelect.querySelector('.custom-select-value');
      const hiddenInput = document.getElementById('hello-type');
      const options = Array.from(scopeSelect.querySelectorAll('.custom-select-option'));

      const setOpen = (open) => {
        scopeSelect.classList.toggle('is-open', open);
        trigger?.setAttribute('aria-expanded', String(open));
      };

      const chooseOption = (opt) => {
        const val = opt.getAttribute('data-value') || '';
        if (hiddenInput) hiddenInput.value = val;
        if (valueEl) valueEl.textContent = val;
        scopeSelect.querySelectorAll('.custom-select-option').forEach(o => {
          const sel = o === opt;
          o.classList.toggle('is-selected', sel);
          o.setAttribute('aria-selected', String(sel));
        });
        setOpen(false);
        playClick();
      };
      scopeChooseFn = chooseOption;

      trigger?.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !scopeSelect.classList.contains('is-open');
        setOpen(willOpen);
        playClick();
      });

      options.forEach((opt, i) => {
        opt.addEventListener('click', (e) => {
          e.stopPropagation();
          chooseOption(opt);
        });
        opt.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            chooseOption(opt);
            trigger?.focus();
          } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            options[(i + 1) % options.length].focus();
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            options[(i - 1 + options.length) % options.length].focus();
          } else if (e.key === 'Escape') {
            setOpen(false);
            trigger?.focus();
          }
        });
      });

      trigger?.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setOpen(true);
          const sel = scopeSelect.querySelector('.custom-select-option.is-selected') || scopeSelect.querySelector('.custom-select-option');
          setTimeout(() => sel?.focus(), 20);
        } else if (e.key === 'Escape') {
          setOpen(false);
        }
      });

      document.addEventListener('click', (e) => {
        if (!scopeSelect.contains(e.target)) setOpen(false);
      });
    }

    const form = document.getElementById('hello-form');
    const status = document.getElementById('hello-status');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('hello-name').value.trim();
      const email = document.getElementById('hello-email').value.trim();
      const type = document.getElementById('hello-type').value;
      const message = document.getElementById('hello-message').value.trim();

      const subject = `Project Inquiry: ${type} — ${name}`;
      const body = `Hi Veera,\n\n${message}\n\nBest,\n${name}\n${email}`;
      window.location.href = `mailto:veeramaneeswarreddygadikota@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      window.soundEngine?.playNotification();
      if (status) {
        status.textContent = `Thanks ${name}! Opening your mail client...`;
        setTimeout(() => { status.textContent = ''; }, 5000);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Dual-Mode Switcher (Designer ⇄ Developer)
     ------------------------------------------------------------------------ */
  let designerSnapshots = null;
  let scopeChooseFn = null;

  const DEV_COPY = {
    title: 'Veera. — Full-Stack & AI Developer',
    heroRole: '// Full-Stack & AI Developer',
    heroTagline: 'Building AI-Powered Apps, Research Automation<br>&amp; Scalable Web Platforms.',
    dockCaption: 'I Build With',
    contactIntro: 'Looking to build an AI-powered app, RAG workflow, or full-stack web product? Drop a note and let&rsquo;s engineer something impactful.',
    scopeOptions: [
      'AI / RAG Application',
      'Full-Stack Web App (React + Supabase)',
      'Research Automation System',
      'UI/UX & Product Design',
      'Full-Time / Internship Role'
    ],
    expTabLabel: 'Highlights',
    storyHtml: `
      <p class="bio-lead">
        I&rsquo;m <strong>Veeramaneeswarreddy Gadikota</strong> &mdash; a Computer Science student and aspiring <strong>Full-Stack &amp; AI Developer</strong> passionate about software engineering, generative AI, and product development.
      </p>
      <blockquote class="bio-quote">
        &ldquo;Skilled in building AI-powered applications, research automation systems, and scalable web platforms with a designer&rsquo;s eye for clarity.&rdquo;
      </blockquote>
      <div class="stat-strip">
        <div class="stat-tile">
          <div class="stat-value">Top 5</div>
          <div class="stat-label">MLSC Hackathon</div>
        </div>
        <div class="stat-tile">
          <div class="stat-value">100%</div>
          <div class="stat-label">Class X SSC</div>
        </div>
        <div class="stat-tile">
          <div class="stat-value">&rsquo;27</div>
          <div class="stat-label">CSE B.Tech</div>
        </div>
      </div>
      <div class="chip-cloud">
        <span class="meta-chip">Python</span>
        <span class="meta-chip">React.js</span>
        <span class="meta-chip">Generative AI</span>
        <span class="meta-chip">RAG</span>
        <span class="meta-chip">SQL &amp; Supabase</span>
        <span class="meta-chip">System Design</span>
      </div>
    `,
    expHtml: `
      <div class="editorial-timeline">
        <div class="tl-item">
          <div class="tl-top">
            <span class="tl-role">Top 5 &mdash; MLSC Hackathon</span>
            <span class="tl-period">Achievement</span>
          </div>
          <div class="tl-company">Data-Driven Team Build</div>
          <p class="tl-desc">Secured a Top 5 position collaborating with a team to develop innovative data-driven technology solutions under strict time constraints.</p>
        </div>
        <div class="tl-item">
          <div class="tl-top">
            <span class="tl-role">UI/UX Designer</span>
            <span class="tl-period">2025 &ndash; 2026</span>
          </div>
          <div class="tl-company">GDG On Campus KARE</div>
          <p class="tl-desc">Designed user interfaces and improved user experience for technical events, digital platforms, and developer community initiatives.</p>
        </div>
        <div class="tl-item">
          <div class="tl-top">
            <span class="tl-role">Event Volunteer</span>
            <span class="tl-period">Community</span>
          </div>
          <div class="tl-company">Google DevFest</div>
          <p class="tl-desc">Assisted in event coordination, participant management, and technical session support to ensure a successful developer community event.</p>
        </div>
      </div>
    `,
    eduHtml: `
      <div class="edu-stack">
        <div class="edu-card">
          <div class="edu-years">2023 &ndash; 2027</div>
          <div class="edu-degree">B.Tech in Computer Science &amp; Engineering</div>
          <div class="edu-school" style="margin-bottom: 0;">Kalasalingam Academy of Research &amp; Education (KARE)</div>
        </div>
        <div class="edu-card">
          <div class="edu-years">2021 &ndash; 2023</div>
          <div class="edu-degree">Intermediate &mdash; MPC</div>
          <div class="edu-school" style="margin-bottom: 4px;">Sri Chaitanya Junior College, Vijayawada &middot; BIEAP</div>
          <span class="edu-score">86.0% (860 / 1000)</span>
        </div>
        <div class="edu-card">
          <div class="edu-years">2020 &ndash; 2021</div>
          <div class="edu-degree">Class X / SSC</div>
          <div class="edu-school" style="margin-bottom: 4px;">Sri Chaitanya School, Kadapa &middot; BSEAP</div>
          <span class="edu-score">100.0% (600 / 600)</span>
        </div>
      </div>
    `,
    structuredResumeHtml: `
      <div class="res-struct-head">
        <div>
          <div class="logo-wordmark" style="font-size: 34px; margin-bottom: 4px;">Veera<span class="logo-dot" style="color:#38bdf8;">.</span></div>
          <div style="font-size: 14px; color: rgba(255,255,255,0.82);">Veeramaneeswar Reddy Gadikota</div>
          <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.14em; color: #38bdf8; margin-top: 6px; text-transform: uppercase;">Full-Stack &amp; AI Developer</div>
        </div>
        <div style="text-align: right; font-size: 12.5px; color: rgba(255,255,255,0.72); line-height: 1.8;">
          <div>+91 8639449224</div>
          <div>veeramaneeswarreddygadikota@gmail.com</div>
          <div>github.com/veeramaneeswarreddyG</div>
          <div>linkedin.com/in/veeramaneeswarreddygadikota</div>
        </div>
      </div>
      <div class="res-struct-grid">
        <div>
          <h4 class="res-struct-h4" style="color:#38bdf8;">Summary</h4>
          <p style="font-size: 13px; line-height: 1.62; color: rgba(255,255,255,0.78); margin-bottom: 20px;">
            Computer Science student and aspiring Full-Stack Developer passionate about AI, software engineering, and product development. Skilled in AI-powered apps, research automation, and scalable web platforms.
          </p>
          <h4 class="res-struct-h4" style="color:#38bdf8;">Technical Skills</h4>
          <ul style="padding-left: 16px; font-size: 12.5px; line-height: 1.85; color: rgba(255,255,255,0.78); margin-bottom: 20px;">
            <li><strong>Languages:</strong> Python, HTML, CSS, React.js</li>
            <li><strong>AI &amp; LLM:</strong> Generative AI, Prompt Engineering, RAG</li>
            <li><strong>Database:</strong> SQL, Supabase</li>
            <li><strong>Concepts:</strong> System Design, UI/UX Design</li>
            <li><strong>Tools:</strong> Git, GitHub, Figma</li>
          </ul>
          <h4 class="res-struct-h4" style="color:#38bdf8;">Achievements</h4>
          <div style="font-size: 12.5px; color: rgba(255,255,255,0.78); line-height: 1.6;">
            <strong>Top 5</strong> &mdash; MLSC Hackathon (Data-driven team solution under strict time constraints)
          </div>
        </div>
        <div>
          <h4 class="res-struct-h4" style="color:#38bdf8;">Projects</h4>
          <div style="margin-bottom: 14px;">
            <div style="font-weight: 700; font-size: 13.5px;">Aap Ki Bhari <span style="color:#7dd3fc;font-weight:400;font-size:11.5px;">| RAG, Supabase, GenAI</span></div>
            <div style="font-size: 12px; color: rgba(255,255,255,0.72); margin-top: 3px; line-height: 1.55;">AI-driven search &amp; recommendation platform with secure auth, real-time database updates, and optimized frontend performance.</div>
          </div>
          <div style="margin-bottom: 18px;">
            <div style="font-weight: 700; font-size: 13.5px;">StartupiQ <span style="color:#7dd3fc;font-weight:400;font-size:11.5px;">| React.js, Supabase, GenAI</span></div>
            <div style="font-size: 12px; color: rgba(255,255,255,0.72); margin-top: 3px; line-height: 1.55;">AI web app for startup idea discovery, automated market insights, integrated database schemas, and clear evaluation UIs.</div>
          </div>
          <h4 class="res-struct-h4" style="color:#38bdf8;">Education</h4>
          <div style="font-size: 12.5px; line-height: 1.65; color: rgba(255,255,255,0.78); margin-bottom: 16px;">
            <div><strong>B.Tech CSE</strong> &mdash; KARE (2023 &ndash; 2027)</div>
            <div><strong>Intermediate (MPC)</strong> &mdash; Sri Chaitanya, Vijayawada (86.0%)</div>
            <div><strong>Class X / SSC</strong> &mdash; Sri Chaitanya, Kadapa (100.0%)</div>
          </div>
          <h4 class="res-struct-h4" style="color:#38bdf8;">Activities</h4>
          <div style="font-size: 12px; color: rgba(255,255,255,0.72); line-height: 1.6;">
            UI/UX Designer, GDG On Campus KARE (2025&ndash;2026) &middot; Volunteer, Google DevFest
          </div>
        </div>
      </div>
    `
  };

  function captureDesignerSnapshots() {
    if (designerSnapshots) return;
    const scopeMenu = document.querySelector('#project-scope-select .custom-select-menu');
    designerSnapshots = {
      title: document.title,
      heroRole: document.getElementById('hero-role')?.innerHTML || '',
      heroTagline: document.getElementById('hero-tagline')?.innerHTML || '',
      dockCaption: document.getElementById('dock-caption')?.textContent || 'I Work With',
      contactIntro: document.querySelector('.contact-intro')?.innerHTML || '',
      expTabLabel: document.querySelector('[data-about-tab="experience"]')?.textContent || 'Experience',
      storyHtml: document.getElementById('about-pane-story')?.innerHTML || '',
      expHtml: document.getElementById('about-pane-experience')?.innerHTML || '',
      eduHtml: document.getElementById('about-pane-education')?.innerHTML || '',
      structuredResumeHtml: document.getElementById('resume-view-structured')?.innerHTML || '',
      scopeOptions: Array.from(scopeMenu?.querySelectorAll('.custom-select-option') || []).map(el => el.getAttribute('data-value') || '')
    };
  }

  function rebuildScopeOptions(labels) {
    const scopeSelect = document.getElementById('project-scope-select');
    const menu = scopeSelect?.querySelector('.custom-select-menu');
    const hiddenInput = document.getElementById('hello-type');
    const valueEl = scopeSelect?.querySelector('.custom-select-value');
    if (!scopeSelect || !menu || !labels.length) return;

    menu.innerHTML = labels.map((label, idx) => `
      <li class="custom-select-option ${idx === 0 ? 'is-selected' : ''}" role="option" aria-selected="${idx === 0}" tabindex="-1" data-value="${label.replace(/"/g, '&quot;')}">${label}</li>
    `).join('');

    if (hiddenInput) hiddenInput.value = labels[0];
    if (valueEl) valueEl.textContent = labels[0];

    const opts = Array.from(menu.querySelectorAll('.custom-select-option'));
    opts.forEach((opt, i) => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        if (scopeChooseFn) scopeChooseFn(opt);
      });
      opt.addEventListener('keydown', (e) => {
        const trigger = scopeSelect.querySelector('.custom-select-trigger');
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (scopeChooseFn) scopeChooseFn(opt);
          trigger?.focus();
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          opts[(i + 1) % opts.length].focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          opts[(i - 1 + opts.length) % opts.length].focus();
        } else if (e.key === 'Escape') {
          scopeSelect.classList.remove('is-open');
          trigger?.setAttribute('aria-expanded', 'false');
          trigger?.focus();
        }
      });
    });
  }

  function pulseModeSwap(el) {
    if (!el) return;
    el.classList.remove('mode-swap-anim');
    void el.offsetWidth;
    el.classList.add('mode-swap-anim');
  }

  function applyMode(mode, { animate = true, silent = false } = {}) {
    captureDesignerSnapshots();
    activeMode = mode === 'developer' ? 'developer' : 'designer';
    try { localStorage.setItem('veera_portfolio_mode', activeMode); } catch (_) {}

    const isDev = activeMode === 'developer';
    stage?.setAttribute('data-mode', activeMode);
    document.body.setAttribute('data-mode', activeMode);
    document.querySelectorAll('[data-set-mode]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-set-mode') === activeMode));
    });

    const c = isDev ? DEV_COPY : designerSnapshots;
    document.title = c.title;

    const roleEl = document.getElementById('hero-role');
    const tagEl = document.getElementById('hero-tagline');
    const dockCap = document.getElementById('dock-caption');
    const introEl = document.querySelector('.contact-intro');
    const expTab = document.querySelector('[data-about-tab="experience"]');
    const storyPane = document.getElementById('about-pane-story');
    const expPane = document.getElementById('about-pane-experience');
    const eduPane = document.getElementById('about-pane-education');
    const structRes = document.getElementById('resume-view-structured');
    const docRes = document.getElementById('resume-view-document');
    const docTabBtn = document.querySelector('[data-resume-mode="document"]');
    const structTabBtn = document.querySelector('[data-resume-mode="structured"]');
    const zoomControls = document.getElementById('resume-zoom-controls');

    if (roleEl) roleEl.innerHTML = c.heroRole;
    if (tagEl) tagEl.innerHTML = c.heroTagline;
    if (dockCap) dockCap.textContent = c.dockCaption;
    if (introEl) introEl.innerHTML = c.contactIntro;
    if (expTab) expTab.textContent = c.expTabLabel;
    if (storyPane) storyPane.innerHTML = c.storyHtml;
    if (expPane) expPane.innerHTML = c.expHtml;
    if (eduPane) eduPane.innerHTML = c.eduHtml;
    if (structRes) structRes.innerHTML = c.structuredResumeHtml;

    // Resume modal defaults cleanly to Structured view in Developer Mode (since JPG is Designer resume)
    const downloadLink = document.querySelector('#resume-modal a[download]');
    if (isDev) {
      if (docTabBtn) docTabBtn.style.display = 'none';
      if (downloadLink) downloadLink.style.display = 'none';
      docTabBtn?.classList.remove('is-active');
      structTabBtn?.classList.add('is-active');
      if (docRes) docRes.style.display = 'none';
      if (structRes) structRes.style.display = 'block';
      if (zoomControls) zoomControls.style.display = 'none';
    } else {
      if (docTabBtn) docTabBtn.style.display = '';
      if (downloadLink) downloadLink.style.display = '';
      docTabBtn?.classList.add('is-active');
      structTabBtn?.classList.remove('is-active');
      if (docRes) docRes.style.display = 'flex';
      if (structRes) structRes.style.display = 'none';
      if (zoomControls) zoomControls.style.display = 'inline-flex';
    }

    rebuildScopeOptions(c.scopeOptions);
    buildSkillCapsules();
    selectProject(0);
    renderFrame(currentP);

    if (animate) {
      pulseModeSwap(document.getElementById('hero-right-block'));
      // Pulse INNER tray only so #hero-dock keeps its translate3d(-50%, 0, 0) centering intact!
      pulseModeSwap(document.getElementById(isDev ? 'macos-dock-tray-dev' : 'macos-dock-tray'));
    }
    if (!silent) playClick();
  }

  function initModeToggle() {
    document.querySelectorAll('[data-set-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-set-mode');
        if (target && target !== activeMode) {
          applyMode(target);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function init() {
    captureDesignerSnapshots();
    stage?.setAttribute('data-mode', activeMode);
    document.body.setAttribute('data-mode', activeMode);
    buildSkillCapsules();
    initNav();
    initModeToggle();
    initAboutTabs();
    initProjects();
    initResumeModal();
    initContact();
    if (activeMode === 'developer') {
      applyMode('developer', { animate: false, silent: true });
    }
    measureLogoMorph();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        measureLogoMorph();
        renderFrame(currentP);
      });
    }

    const hash = (window.location.hash || '').replace('#', '').toLowerCase();
    const mappedHash = hash === 'home' ? 'hero' : hash;
    if (SCREEN_ORDER.includes(mappedHash)) {
      goToScreen(mappedHash, { instant: true, silent: true });
    } else {
      updateTargetFromScroll();
      renderFrame(0);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
