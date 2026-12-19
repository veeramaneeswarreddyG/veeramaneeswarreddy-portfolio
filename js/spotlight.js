/* ==========================================================================
   Quick Jump Spotlight (Ctrl+K / Cmd+K)
   Wired to Veera's 5-Screen Portfolio Experience
   ========================================================================== */

class SpotlightEngine {
  constructor() {
    this.backdrop = document.getElementById('spotlight-backdrop');
    this.input = document.querySelector('.spotlight-input');
    this.resultsContainer = document.querySelector('.spotlight-results');
    this.isOpen = false;
    this.selectedIndex = 0;

    this.searchItems = [
      { title: 'Home', category: 'Screen 01', desc: 'Hero portrait, Veera. wordmark & glass dock', icon: 'H', action: () => window.portfolioNav?.goToScreen('hero') },
      { title: "Who's Here", category: 'Screen 02', desc: 'Bio, design philosophy, experience, education & languages', icon: 'W', action: () => window.portfolioNav?.goToScreen('about') },
      { title: 'Explore Menu', category: 'Screen 03', desc: 'Staggered glass pill navigation', icon: 'M', action: () => window.portfolioNav?.goToScreen('menu') },
      { title: 'Skills & Tools', category: 'Skills', desc: 'Branding, UI/UX, Motion, Figma, Photoshop, Illustrator, After Effects', icon: 'S', action: () => window.portfolioNav?.openSkills() },
      { title: 'GDG On Campus KARE', category: 'Project 01', desc: 'UI/UX design & 2025–2026 event identity', icon: '01', action: () => { window.portfolioNav?.selectProject(0); window.portfolioNav?.goToScreen('projects'); } },
      { title: 'AWS Builders (KARE)', category: 'Project 02', desc: 'KARE Cloud Clubs inauguration & AWS event branding', icon: '02', action: () => { window.portfolioNav?.selectProject(1); window.portfolioNav?.goToScreen('projects'); } },
      { title: 'Motion Graphics — DevFest', category: 'Project 03', desc: 'DevFest Madurai 2025 motion graphics & event poster', icon: '03', action: () => { window.portfolioNav?.selectProject(2); window.portfolioNav?.goToScreen('projects'); } },
      { title: 'Freelance Work', category: 'Project 04', desc: 'Client branding & print collateral (50+ clients)', icon: '04', action: () => { window.portfolioNav?.selectProject(3); window.portfolioNav?.goToScreen('projects'); } },
      { title: 'Say Hello', category: 'Screen 05', desc: 'Email, WhatsApp (+91 8639449224), LinkedIn & contact form', icon: '@', action: () => window.portfolioNav?.goToScreen('contact') },
      { title: 'Resume', category: 'Document', desc: 'View, zoom, print or download original resume', icon: 'R', action: () => window.portfolioNav?.openResume() }
    ];

    this.init();
  }

  init() {
    if (!this.backdrop || !this.input) return;

    window.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        this.toggle();
      } else if (e.key === 'Escape' && this.isOpen) {
        this.close();
      }
    });

    this.backdrop.addEventListener('click', (e) => {
      if (e.target === this.backdrop) this.close();
    });

    this.input.addEventListener('input', () => this.handleSearch());

    this.input.addEventListener('keydown', (e) => {
      const items = this.resultsContainer.querySelectorAll('.spotlight-result-item');
      if (items.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        this.selectedIndex = (this.selectedIndex + 1) % items.length;
        this.updateSelection(items);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        this.selectedIndex = (this.selectedIndex - 1 + items.length) % items.length;
        this.updateSelection(items);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        items[this.selectedIndex]?.click();
      }
    });
  }

  toggle() {
    this.isOpen ? this.close() : this.open();
  }

  open() {
    this.backdrop.classList.add('show');
    document.body.classList.add('modal-locked');
    this.isOpen = true;
    this.input.value = '';
    this.selectedIndex = 0;
    this.handleSearch();
    setTimeout(() => this.input.focus(), 40);
    window.soundEngine?.playClick();
  }

  close() {
    this.backdrop.classList.remove('show');
    document.body.classList.remove('modal-locked');
    this.isOpen = false;
    this.input.blur();
  }

  handleSearch() {
    const query = this.input.value.trim().toLowerCase();
    const matches = !query
      ? this.searchItems.slice(0, 6)
      : this.searchItems.filter(item =>
          item.title.toLowerCase().includes(query) ||
          item.desc.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query)
        );
    this.renderResults(matches);
  }

  renderResults(matches) {
    this.resultsContainer.innerHTML = '';
    this.selectedIndex = 0;

    if (matches.length === 0) {
      this.resultsContainer.innerHTML = `<div style="padding: 20px; text-align: center; color: rgba(255,255,255,0.5); font-size: 13px;">No matching sections found.</div>`;
      return;
    }

    matches.forEach((item, index) => {
      const el = document.createElement('div');
      el.className = `spotlight-result-item ${index === 0 ? 'selected' : ''}`;
      el.innerHTML = `
        <div class="spotlight-result-icon" style="font-size: 12px; font-weight: 700; color: #fcd34d;">${item.icon}</div>
        <div style="flex: 1; min-width: 0;">
          <div style="font-weight: 700; font-size: 13.5px; color: #fff;">${item.title}</div>
          <div style="font-size: 11.5px; color: rgba(255,255,255,0.58); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${item.desc}</div>
        </div>
        <div style="font-size: 10px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255,255,255,0.5); padding: 3px 8px; border-radius: 999px; background: rgba(255,255,255,0.08); white-space: nowrap;">${item.category}</div>
      `;
      el.addEventListener('click', () => {
        this.close();
        item.action();
      });
      this.resultsContainer.appendChild(el);
    });
  }

  updateSelection(items) {
    items.forEach((item, idx) => {
      const isSel = idx === this.selectedIndex;
      item.classList.toggle('selected', isSel);
      if (isSel) item.scrollIntoView({ block: 'nearest' });
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.spotlightEngine = new SpotlightEngine();
});
