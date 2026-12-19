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

    const isMobile = () => window.innerWidth <= 820;

    SKILL_CAPSULES.forEach((skill, i) => {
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

    // Authentic macOS Dock Gaussian magnification & bounce on software icons
    const dockTray = document.getElementById('macos-dock-tray');
    const appBtns = Array.from(document.querySelectorAll('.mac-app-btn'));
    if (dockTray && appBtns.length) {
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
    }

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
        selectProject((currentProjectIdx + 1) % PROJECTS.length);
      } else if (activeBeat === 4 && e.key === 'ArrowLeft') {
        selectProject((currentProjectIdx - 1 + PROJECTS.length) % PROJECTS.length);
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
    currentProjectIdx = (index + PROJECTS.length) % PROJECTS.length;
    const p = PROJECTS[currentProjectIdx];
    const headingEl = document.getElementById('project-heading-text');
    const slot = document.getElementById('project-content-slot');
    const pills = document.querySelectorAll('.project-idx-btn');

    if (headingEl) headingEl.textContent = p.heading;
    pills.forEach((pill, i) => pill.classList.toggle('is-active', i === currentProjectIdx));

    if (slot) {
      slot.innerHTML = `
        <div class="project-body">
          <div class="project-preview" style="background: ${p.imageBg || '#0d1224'};">
            <img src="${p.image}" alt="${p.alt}" class="project-preview-img" loading="eager">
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
        options.forEach(o => {
          const sel = o === opt;
          o.classList.toggle('is-selected', sel);
          o.setAttribute('aria-selected', String(sel));
        });
        setOpen(false);
        playClick();
      };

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
          const sel = scopeSelect.querySelector('.custom-select-option.is-selected') || options[0];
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
     Boot
     ------------------------------------------------------------------------ */
  function init() {
    buildSkillCapsules();
    initNav();
    initAboutTabs();
    initProjects();
    initResumeModal();
    initContact();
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
