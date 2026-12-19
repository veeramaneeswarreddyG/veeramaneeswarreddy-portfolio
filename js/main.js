/* ==========================================================================
   Main Application Controller
   Veera's Portfolio — macOS UI
   ========================================================================== */

function initApp() {
  initAboutTabs();
  initSkillFilters();
  initResumeControls();
  initReachOutForm();
  initTerminal();
  initSkillsOrbit();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

/* --------------------------------------------------------------------------
   1. Live Menu Bar Clock
   -------------------------------------------------------------------------- */
function initClock() {
  const el = document.getElementById('menubar-clock');
  if (!el) return;
  const days   = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  function update() {
    const now = new Date();
    let h = now.getHours();
    const m   = String(now.getMinutes()).padStart(2,'0');
    const ap  = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    el.textContent = `${days[now.getDay()]} ${months[now.getMonth()]} ${now.getDate()}  ${h}:${m} ${ap}`;
  }
  update();
  setInterval(update, 1000);
}

/* --------------------------------------------------------------------------
   2. Menu Bar Dropdowns
   -------------------------------------------------------------------------- */
function initDropdowns() {
  let current = null;

  document.querySelectorAll('.has-dropdown').forEach(item => {
    item.addEventListener('click', e => {
      e.stopPropagation();
      const dd = item.querySelector('.mac-dropdown');
      if (!dd) return;
      if (current && current !== dd) {
        current.classList.remove('show');
        current.parentElement.classList.remove('active');
      }
      const isOpen = dd.classList.contains('show');
      dd.classList.toggle('show', !isOpen);
      item.classList.toggle('active', !isOpen);
      current = isOpen ? null : dd;
      if (!isOpen && window.soundEngine) window.soundEngine.playClick();
    });
  });

  document.addEventListener('click', () => {
    if (current) {
      current.classList.remove('show');
      current.parentElement.classList.remove('active');
      current = null;
    }
  });
}

/* --------------------------------------------------------------------------
   3. Control Center
   -------------------------------------------------------------------------- */
function initControlCenter() {
  const toggleBtn = document.getElementById('status-control-center-btn');
  const panel     = document.getElementById('mac-control-center');
  const brightSlider = document.getElementById('brightness-slider');
  const soundBtn  = document.getElementById('cc-sound-toggle');

  if (!toggleBtn || !panel) return;

  toggleBtn.addEventListener('click', e => {
    e.stopPropagation();
    panel.classList.toggle('show');
    toggleBtn.classList.toggle('active');
    if (window.soundEngine) window.soundEngine.playClick();
  });

  document.addEventListener('click', e => {
    if (!panel.contains(e.target) && e.target !== toggleBtn) {
      panel.classList.remove('show');
      toggleBtn.classList.remove('active');
    }
  });

  if (brightSlider) {
    brightSlider.addEventListener('input', e => {
      const opacity = 1 - e.target.value / 100;
      let overlay = document.getElementById('brightness-overlay');
      if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'brightness-overlay';
        Object.assign(overlay.style, { position:'fixed', inset:'0', pointerEvents:'none', zIndex:'99999', backgroundColor:'black' });
        document.body.appendChild(overlay);
      }
      overlay.style.opacity = Math.max(0, Math.min(0.65, opacity * 0.72));
    });
  }

  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      if (window.soundEngine) {
        const on = window.soundEngine.toggle();
        soundBtn.classList.toggle('active', on);
        const lbl = soundBtn.querySelector('.cc-tile-status');
        if (lbl) lbl.textContent = on ? 'Enabled' : 'Muted';
      }
    });
  }
}

/* --------------------------------------------------------------------------
   4. About Window Tabs
   -------------------------------------------------------------------------- */
function initAboutTabs() {
  const tabs     = document.querySelectorAll('.about-tab-btn');
  const sections = document.querySelectorAll('.about-pane-section');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-target');
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      sections.forEach(sec => { sec.style.display = sec.id === target ? 'block' : 'none'; });
      if (window.soundEngine) window.soundEngine.playClick();
    });
  });
}

/* --------------------------------------------------------------------------
   5. Skills Filter
   -------------------------------------------------------------------------- */
function initSkillFilters() {
  const btns  = document.querySelectorAll('.skill-filter-btn');
  const cards = document.querySelectorAll('.skill-card');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-category');
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      cards.forEach(card => {
        const cc = card.getAttribute('data-category') || '';
        card.style.display = (cat === 'all' || cc.includes(cat)) ? 'flex' : 'none';
      });
      if (window.soundEngine) window.soundEngine.playClick();
    });
  });
}

/* --------------------------------------------------------------------------
   6. Resume Controls
   -------------------------------------------------------------------------- */
function initResumeControls() {
  const toggleBtns = document.querySelectorAll('.resume-toggle-btn');
  const imgView    = document.getElementById('resume-img-view');
  const intView    = document.getElementById('resume-interactive-view');
  const docImg     = document.querySelector('.resume-doc-img');
  let zoom = 1;

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const v = btn.getAttribute('data-view');
      toggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (imgView) imgView.style.display = v === 'image' ? 'flex' : 'none';
      if (intView) intView.style.display = v === 'interactive' ? 'block' : 'none';
      if (window.soundEngine) window.soundEngine.playClick();
    });
  });

  const zoomLabel = document.getElementById('resume-zoom-reset');

  document.getElementById('resume-zoom-in')?.addEventListener('click', () => {
    zoom = Math.min(2.0, zoom + 0.15);
    if (docImg) docImg.style.transform = `scale(${zoom})`;
    if (zoomLabel) zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
  });
  document.getElementById('resume-zoom-out')?.addEventListener('click', () => {
    zoom = Math.max(0.6, zoom - 0.15);
    if (docImg) docImg.style.transform = `scale(${zoom})`;
    if (zoomLabel) zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
  });
  document.getElementById('resume-zoom-reset')?.addEventListener('click', () => {
    zoom = 1;
    if (docImg) docImg.style.transform = 'scale(1)';
    if (zoomLabel) zoomLabel.textContent = '100%';
  });
  document.getElementById('resume-print-btn')?.addEventListener('click', () => window.print());
}

/* --------------------------------------------------------------------------
   7. Reach Out Form & Copy
   -------------------------------------------------------------------------- */
function initReachOutForm() {
  document.querySelectorAll('.copy-trigger-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.getAttribute('data-copy');
      if (text) {
        navigator.clipboard.writeText(text).then(() => {
          const orig = btn.textContent;
          btn.textContent = 'Copied!';
          setTimeout(() => btn.textContent = orig, 2000);
          if (window.soundEngine) window.soundEngine.playNotification();
        });
      }
    });
  });

  const form = document.getElementById('reachout-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name    = document.getElementById('form-name').value.trim();
      const email   = document.getElementById('form-email').value.trim();
      const subject = document.getElementById('form-subject').value.trim() || 'Creative Design Collaboration';
      const type    = document.getElementById('form-type').value;
      const message = document.getElementById('form-message').value.trim();

      window.location.href = `mailto:veeramaneeswarreddygadikota@gmail.com?subject=${encodeURIComponent(subject + ' [' + type + ']')}&body=${encodeURIComponent('Hi Veera,\n\n' + message + '\n\nBest regards,\n' + name + '\n' + email)}`;

      if (window.soundEngine) window.soundEngine.playNotification();
      const status = document.getElementById('form-status-msg');
      if (status) {
        status.style.display = 'block';
        status.textContent = `Thanks ${name}! Launching mail client…`;
        setTimeout(() => status.style.display = 'none', 5000);
      }
    });
  }
}

/* --------------------------------------------------------------------------
   8. Interactive Terminal
   -------------------------------------------------------------------------- */
function initTerminal() {
  const input  = document.getElementById('terminal-input');
  const output = document.getElementById('terminal-output');
  if (!input || !output) return;

  const cmds = {
    help:          () => `Available commands:\n  whoami       — Profile summary\n  about        — Design background & ethos\n  skills       — Creative arsenal\n  experience   — Work history\n  contact      — Reach out details\n  clear        — Clear terminal\n  sudo hire    — Best decision of your life!`,
    whoami:        () => `VEERA (Veeramaneeswarreddy Gadikota)\nCreative Designer & UI/UX Specialist\nGDG On Campus KARE Lead | AWS Student Builder Designer\n50+ Happy Clients & Brands Scaled`,
    about:         () => `"Creative Designer with a graphic design foundation, crafting intuitive\nweb interfaces and compelling digital experiences. I transform ideas\ninto user-centered designs with clean visual hierarchy."`,
    skills:        () => `🎨 Branding & Identity (100%) | Social Media Creatives (95%)\n⚡ Motion Graphics (90%) | Color Theory (98%) | Typography (96%)\n🛠  Figma | Adobe Illustrator | Photoshop | After Effects`,
    experience:    () => `• Freelancer @ ABC Creative Studio  [Present]  — 50+ Clients\n• Graphic Designer @ AWS Student Builder Groups  [2026–Now]\n• UI/UX Designer @ GDG On Campus KARE  [2025–2026]`,
    contact:       () => `📞 Phone:    +91 8639449224\n✉️  Email:    veeramaneeswarreddygadikota@gmail.com\n🔗 LinkedIn: linkedin.com/in/veeramaneeswarreddygadikota`,
    'sudo hire':   () => `🎉 CONGRATULATIONS!\nYou've initiated the onboarding of Veera!\nSending draft offer to veeramaneeswarreddygadikota@gmail.com…\nPrepare for breathtaking design execution! 🚀`,
    clear:         () => { output.textContent = ''; return ''; }
  };

  input.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    const raw = input.value.trim();
    const cmd = raw.toLowerCase();

    output.textContent += `\nveera@macbook-pro ~ % ${raw}\n`;

    if (cmds[cmd]) {
      const res = cmds[cmd]();
      if (res) output.textContent += `${res}\n`;
    } else if (raw) {
      output.textContent += `zsh: command not found: ${raw}. Type 'help'.\n`;
    }

    input.value = '';
    output.parentElement.scrollTop = output.parentElement.scrollHeight;
    if (window.soundEngine) window.soundEngine.playClick();
  });
}

/* --------------------------------------------------------------------------
   9. Skills Constellation Orbit (Pop-out from Behind Hero Portrait)
   -------------------------------------------------------------------------- */
function initSkillsOrbit() {
  const orbitLayer = document.getElementById('skills-orbit-layer');
  const trigger = document.getElementById('dock-skills-trigger');
  const nodes = document.querySelectorAll('.skill-node');

  if (!orbitLayer) return;

  window.toggleSkillsOrbit = function(wrapperEl) {
    const isActive = orbitLayer.classList.contains('active');
    if (isActive) {
      window.closeSkillsOrbit();
    } else {
      window.openSkillsOrbit();
    }
  };

  window.openSkillsOrbit = function() {
    // If any windows are open, we can keep them or focus the orbit
    orbitLayer.classList.add('active');
    orbitLayer.setAttribute('aria-hidden', 'false');
    if (trigger) {
      trigger.classList.add('active-window', 'has-window');
    }
    if (window.soundEngine) {
      window.soundEngine.playNotification();
    }
  };

  window.closeSkillsOrbit = function() {
    orbitLayer.classList.remove('active');
    orbitLayer.setAttribute('aria-hidden', 'true');
    if (trigger) {
      trigger.classList.remove('active-window', 'has-window');
    }
    nodes.forEach(n => n.classList.remove('is-open'));
  };

  // Click on individual skill node: toggle/pin the explanation box
  nodes.forEach(node => {
    node.addEventListener('click', (e) => {
      e.stopPropagation();
      const wasOpen = node.classList.contains('is-open');
      nodes.forEach(n => n.classList.remove('is-open'));
      if (!wasOpen) {
        node.classList.add('is-open');
        if (window.soundEngine) window.soundEngine.playClick();
      }
    });

    // Play subtle click sound on hover enter
    node.addEventListener('mouseenter', () => {
      if (window.soundEngine && orbitLayer.classList.contains('active')) {
        // optional subtle micro sound
      }
    });
  });

  // Click outside to dismiss orbit
  document.addEventListener('click', (e) => {
    if (!orbitLayer.classList.contains('active')) return;
    if (trigger && trigger.contains(e.target)) return;
    
    let clickedInsideNode = false;
    nodes.forEach(n => {
      if (n.contains(e.target)) clickedInsideNode = true;
    });

    if (!clickedInsideNode) {
      window.closeSkillsOrbit();
    }
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && orbitLayer.classList.contains('active')) {
      window.closeSkillsOrbit();
    }
  });
}
