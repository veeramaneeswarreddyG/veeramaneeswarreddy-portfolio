/* ==========================================================================
   macOS Dock Magnification Physics & Micro-Interactions Engine
   Veera's Portfolio - MacBook UI
   ========================================================================== */

class DockEngine {
  constructor() {
    this.dockContainer = document.querySelector('.mac-dock');
    this.dockItems = document.querySelectorAll('.dock-btn, .dock-pill-btn');
    this.wrappers = document.querySelectorAll('.dock-item-wrapper');
    this.isHovering = false;

    this.maxScale = 0.12;      // Elegant scale up to 1.12x for text capsule pills
    this.maxTranslate = 8;     // Target rises up to -8px
    this.sigma = 80;           // Influence spread in px

    this.init();
  }

  init() {
    if (!this.dockContainer) return;

    // Mouse Move Magnification
    this.dockContainer.addEventListener('mousemove', (e) => this.handleMouseMove(e));
    this.dockContainer.addEventListener('mouseleave', () => this.handleMouseLeave());

    // Click Handling
    this.wrappers.forEach(wrapper => {
      wrapper.addEventListener('click', (e) => this.handleItemClick(wrapper, e));
    });
  }

  handleMouseMove(e) {
    this.isHovering = true;
    const mouseX = e.clientX;

    this.dockItems.forEach(item => {
      const rect = item.getBoundingClientRect();
      const itemCenterX = rect.left + rect.width / 2;
      const distance = Math.abs(mouseX - itemCenterX);

      // Gaussian magnification curve (authentic macOS algorithm)
      const intensity = Math.exp(-(distance * distance) / (2 * this.sigma * this.sigma));

      const scale = 1 + (this.maxScale * intensity);
      const translateY = -(this.maxTranslate * intensity);

      item.style.transform = `scale(${scale.toFixed(3)}) translateY(${translateY.toFixed(1)}px)`;
    });
  }

  handleMouseLeave() {
    this.isHovering = false;
    this.dockItems.forEach(item => {
      item.style.transform = 'scale(1) translateY(0px)';
    });
  }

  handleItemClick(wrapper, e) {
    const action = wrapper.getAttribute('data-action');
    const windowId = wrapper.getAttribute('data-window');
    const dockBtn = wrapper.querySelector('.dock-btn, .dock-pill-btn');

    if (window.soundEngine) {
      window.soundEngine.playBounce();
    }

    // Trigger authentic double bounce
    if (dockBtn) {
      dockBtn.classList.remove('dock-bounce');
      // Trigger reflow to restart animation
      void dockBtn.offsetWidth;
      dockBtn.classList.add('dock-bounce');

      setTimeout(() => {
        dockBtn.classList.remove('dock-bounce');
      }, 950);
    }

    // Special Case: Skills & Tools Pop-out from behind Hero Portrait
    if (action === 'toggle-skills') {
      if (typeof window.toggleSkillsOrbit === 'function') {
        window.toggleSkillsOrbit(wrapper);
      }
      return;
    }

    // Toggle window through window manager
    if (windowId && window.windowManager) {
      window.windowManager.toggleWindow(windowId, wrapper);
    }
  }

  // Update running dot indicators
  updateIndicator(windowId, state) {
    const wrapper = document.querySelector(`.dock-item-wrapper[data-window="${windowId}"]`);
    if (!wrapper) return;

    if (state === 'open' || state === 'active') {
      wrapper.classList.add('has-window');
      if (state === 'active') {
        wrapper.classList.add('active-window');
      } else {
        wrapper.classList.remove('active-window');
      }
    } else if (state === 'closed') {
      wrapper.classList.remove('has-window', 'active-window');
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.dockEngine = new DockEngine();
});
