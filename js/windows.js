/* ==========================================================================
   LIQUID GENIE EFFECT ENGINE — rAF + Transform & Funnel S-Bend Interpolation
   Authentic macOS S-bend liquid warp animation at 60fps / 120fps
   Veera's Portfolio
   ========================================================================== */

class GenieEngine {
  static easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }
  static easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }
  static lerp(a, b, t) {
    return a + (b - a) * t;
  }

  /**
   * Generates a multi-segment liquid polygon that pinches the bottom into a funnel
   * and curves sideways along an organic S-bend wave.
   */
  static buildLiquidPolygon(W, H, t, dx, SLICES = 18) {
    const leftPts = [];
    const rightPts = [];

    // Direction factor for the lateral S-curve
    const dirSign = dx >= 0 ? 1 : -1;
    // Magnitude of the S-bend curve (peaks at mid-animation)
    const curveWave = Math.sin(t * Math.PI);
    const maxBend = Math.min(55, Math.abs(dx) * 0.25) * dirSign;

    for (let i = 0; i <= SLICES; i++) {
      const fy = i / SLICES; // 0 = top edge, 1 = bottom edge

      // Bottom rows collapse first, top rows follow with a curve
      const rowProgress = Math.min(1, Math.max(0, (t * 1.55) - ((1 - fy) * 0.65)));
      
      // Funnel pinch: narrows the waist and bottom edge inward
      const pinchFactor = Math.pow(rowProgress, 1.9) * (0.12 + 0.35 * fy);
      const pinchX = pinchFactor * W;

      // S-bend sideways displacement: sinusoidal harmonic curve
      const sBend = Math.sin(fy * Math.PI) * curveWave * maxBend;

      const xL = Math.max(0, pinchX + sBend);
      const xR = Math.min(W, (W - pinchX) + sBend);
      const y  = fy * H;

      leftPts.push([xL, y]);
      rightPts.push([xR, y]);
    }

    const polygonPts = [
      ...leftPts,
      ...rightPts.slice().reverse()
    ];

    return `polygon(${polygonPts.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(', ')})`;
  }

  /**
   * Execute the 60fps Genie animation.
   *
   * @param {HTMLElement} el         - target window element
   * @param {DOMRect}     dockRect   - target dock icon bounding rectangle
   * @param {'open'|'close'} mode    - 'close' (minimize into dock) or 'open' (expand from dock)
   * @param {Function}    onComplete - callback executed upon completion
   */
  static run(el, dockRect, mode, onComplete) {
    const { lerp, easeInOutCubic, buildLiquidPolygon } = GenieEngine;

    // Measure element geometry
    const winRect = el.getBoundingClientRect();
    const W = winRect.width || 800;
    const H = winRect.height || 540;

    // Compute relative delta vector from window center to dock icon center
    const winCenterX  = winRect.left + W / 2;
    const winCenterY  = winRect.top  + H / 2;
    const dockCenterX = dockRect.left + dockRect.width  / 2;
    const dockCenterY = dockRect.top  + dockRect.height / 2;

    const dx = dockCenterX - winCenterX;
    const dy = dockCenterY - winCenterY;

    // Target scale: how small the window becomes at the dock icon
    const targetScaleX = Math.max(0.04, (dockRect.width  * 0.75) / W);
    const targetScaleY = Math.max(0.03, (dockRect.height * 0.75) / H);

    // Snappy, silky-smooth 400ms duration
    const DURATION = mode === 'open' ? 420 : 380;

    el.style.willChange = 'transform, clip-path, opacity';
    el.style.transformOrigin = 'center center';

    let startTime = null;
    let rafId = null;
    let cancelled = false;

    const animate = (timestamp) => {
      if (cancelled) return;
      if (!startTime) startTime = timestamp;

      const elapsed = timestamp - startTime;
      const rawProgress = Math.min(1, elapsed / DURATION);

      // t represents progress towards the minimized dock state (0 = open, 1 = in dock)
      let t;
      if (mode === 'close') {
        t = rawProgress;
      } else {
        // Reverse for open: goes from 1 (in dock) down to 0 (open)
        t = 1 - rawProgress;
      }

      // Non-linear trajectory easing
      const easePos   = easeInOutCubic(t);
      const easeScale = Math.pow(t, 1.7);

      // S-curve sideways wave (liquid sway along the flight path)
      const sway = Math.sin(t * Math.PI) * Math.min(50, Math.abs(dx) * 0.25) * (dx >= 0 ? 1 : -1);
      const curX = dx * easePos + sway;
      const curY = dy * easePos;

      // Dimensional funnel scale
      const curScaleX = lerp(1, targetScaleX, easeScale);
      const curScaleY = lerp(1, targetScaleY, easeScale);

      // Slight 3D skew angle matching the liquid travel direction
      const skewAngle = Math.sin(t * Math.PI) * (dx >= 0 ? 8 : -8) * (1 - t * 0.5);

      // Opacity: crisp during flight, fades out/in near dock
      let opacity = 1;
      if (t > 0.85) {
        opacity = Math.max(0, (1 - t) / 0.15);
      }

      // Apply dynamic liquid polygon and hardware-accelerated 3D transform
      if (t > 0.03) {
        el.style.clipPath = buildLiquidPolygon(W, H, t, dx, 18);
      } else {
        el.style.clipPath = '';
      }

      el.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) scale(${curScaleX.toFixed(3)}, ${curScaleY.toFixed(3)}) skewX(${skewAngle.toFixed(2)}deg)`;
      el.style.opacity = Math.max(0, Math.min(1, opacity)).toFixed(3);

      if (rawProgress < 1) {
        rafId = requestAnimationFrame(animate);
      } else {
        // Animation finished — restore neutral states
        el.style.willChange = '';
        el.style.clipPath   = '';
        el.style.transform  = '';
        el.style.opacity    = '';

        if (onComplete) onComplete();
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      el.style.willChange = '';
      el.style.clipPath   = '';
      el.style.transform  = '';
      el.style.opacity    = '';
    };
  }
}

/* ==========================================================================
   WINDOW MANAGER — Responsive Drag, Genie Minimize & Restore
   ========================================================================== */

class WindowManager {
  constructor() {
    this.windows   = {};
    this.topZIndex = 200;
    this.activeId  = null;

    this._init();
  }

  _init() {
    document.querySelectorAll('.mac-window').forEach(win => {
      const id = win.id;
      this.windows[id] = {
        element:     win,
        isOpen:      false,
        isMinimized: false,
        isMaximized: false,
        isAnimating: false,
        origPos:     null,
        cancelAnim:  null
      };

      // Click window to focus & bring to top
      win.addEventListener('mousedown', () => this.focus(id));

      // Titlebar drag
      const titlebar = win.querySelector('.window-titlebar');
      if (titlebar) this._makeDraggable(win, titlebar);

      // Traffic light button controls
      win.querySelector('.traffic-close')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.close(id);
      });
      win.querySelector('.traffic-minimize')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.minimize(id);
      });
      win.querySelector('.traffic-maximize')?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleMaximize(id);
      });
    });

    // Desktop icons & CTA triggers
    document.querySelectorAll('[data-open-window]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const winId = btn.getAttribute('data-open-window');
        if (winId) this.open(winId);
      });
    });
  }

  _getDockRect(id) {
    const wrapper = document.querySelector(`.dock-item-wrapper[data-window="${id}"]`);
    const iconBtn = wrapper?.querySelector('.dock-pill-btn, .dock-btn') || wrapper || document.querySelector('.mac-dock');
    return iconBtn ? iconBtn.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight - 40, width: 60, height: 60 };
  }

  _cancelAnim(id) {
    const winData = this.windows[id];
    if (winData && winData.cancelAnim) {
      winData.cancelAnim();
      winData.cancelAnim = null;
      winData.isAnimating = false;
    }
  }

  focus(id) {
    const winData = this.windows[id];
    if (!winData) return;

    this.topZIndex += 2;
    winData.element.style.zIndex = this.topZIndex;

    document.querySelectorAll('.mac-window').forEach(w => w.classList.remove('active-focus'));
    winData.element.classList.add('active-focus');

    this.activeId = id;
    window.dockEngine?.updateIndicator(id, 'active');
  }

  toggle(id, triggerElement = null) {
    const winData = this.windows[id];
    if (!winData || winData.isAnimating) return;

    if (winData.isOpen && !winData.isMinimized) {
      if (this.activeId === id) {
        this.minimize(id);
      } else {
        this.focus(id);
      }
    } else {
      this.open(id, triggerElement);
    }
  }

  // Aliases for compatibility
  toggleWindow(id, triggerElement = null) {
    return this.toggle(id, triggerElement);
  }
  openWindow(id, triggerElement = null) {
    return this.open(id, triggerElement);
  }
  closeWindow(id) {
    return this.close(id);
  }
  minimizeWindow(id) {
    return this.minimize(id);
  }

  open(id, triggerElement = null) {
    const winData = this.windows[id];
    if (!winData || winData.isAnimating) return;

    this._cancelAnim(id);

    const win = winData.element;
    const dockRect = triggerElement ? triggerElement.getBoundingClientRect() : this._getDockRect(id);

    // Make window visible for animation measurement
    win.classList.remove('genie-closing');
    win.classList.add('is-open');

    // Restore dragged position if present
    if (winData.origPos) {
      win.style.left = `${winData.origPos.left}px`;
      win.style.top  = `${winData.origPos.top}px`;
      win.style.transform = 'none';
    }

    window.soundEngine?.playGenieOpen();

    win.classList.add('genie-opening');
    winData.isAnimating = true;

    winData.cancelAnim = GenieEngine.run(win, dockRect, 'open', () => {
      winData.cancelAnim  = null;
      winData.isAnimating = false;
      win.classList.remove('genie-opening');
    });

    winData.isOpen      = true;
    winData.isMinimized = false;

    this.focus(id);
    window.dockEngine?.updateIndicator(id, 'active');
  }

  close(id) {
    const winData = this.windows[id];
    if (!winData || !winData.isOpen || winData.isAnimating) return;

    this._cancelAnim(id);

    const win = winData.element;
    const dockRect = this._getDockRect(id);

    window.soundEngine?.playGenieClose();

    win.classList.add('genie-closing');
    winData.isAnimating = true;

    winData.cancelAnim = GenieEngine.run(win, dockRect, 'close', () => {
      win.classList.remove('is-open', 'genie-closing', 'active-focus');

      winData.isOpen      = false;
      winData.isMinimized = false;
      winData.isAnimating = false;
      winData.cancelAnim  = null;

      window.dockEngine?.updateIndicator(id, 'closed');

      if (this.activeId === id) {
        this.activeId = null;
      }
    });
  }

  minimize(id) {
    const winData = this.windows[id];
    if (!winData || !winData.isOpen || winData.isAnimating) return;

    this._cancelAnim(id);

    const win = winData.element;
    const dockRect = this._getDockRect(id);

    window.soundEngine?.playGenieClose();

    win.classList.add('genie-closing');
    winData.isAnimating = true;

    winData.cancelAnim = GenieEngine.run(win, dockRect, 'close', () => {
      win.classList.remove('is-open', 'genie-closing', 'active-focus');

      winData.isMinimized = true;
      winData.isAnimating = false;
      winData.cancelAnim  = null;

      // Keep running dot in dock so user knows window is open/minimized
      window.dockEngine?.updateIndicator(id, 'open');

      if (this.activeId === id) {
        this.activeId = null;
      }
    });
  }

  toggleMaximize(id) {
    const winData = this.windows[id];
    if (!winData) return;

    const win = winData.element;
    winData.isMaximized = !winData.isMaximized;

    if (winData.isMaximized) {
      const rect = win.getBoundingClientRect();
      winData.origPos = { left: rect.left, top: rect.top };
      win.classList.add('is-maximized');
    } else {
      win.classList.remove('is-maximized');
      if (winData.origPos) {
        win.style.left      = `${winData.origPos.left}px`;
        win.style.top       = `${winData.origPos.top}px`;
        win.style.transform = 'none';
      } else {
        win.style.left      = '';
        win.style.top       = '';
        win.style.transform = '';
      }
    }

    window.soundEngine?.playClick();
  }

  _makeDraggable(win, handle) {
    let isDragging = false;
    let startX = 0, startY = 0;
    let initialLeft = 0, initialTop = 0;

    handle.addEventListener('mousedown', (e) => {
      if (e.target.closest('.traffic-lights') || e.target.closest('.window-action-btn')) {
        return;
      }

      const winData = this.windows[win.id];
      if (winData?.isMaximized || winData?.isAnimating) return;

      this._cancelAnim(win.id);

      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;

      const rect = win.getBoundingClientRect();
      initialLeft = rect.left;
      initialTop  = rect.top;

      win.style.transform = 'none';
      win.style.left = `${initialLeft}px`;
      win.style.top  = `${initialTop}px`;

      const onMouseMove = (moveEvent) => {
        if (!isDragging) return;

        const dx = moveEvent.clientX - startX;
        const dy = moveEvent.clientY - startY;

        let newLeft = initialLeft + dx;
        let newTop  = initialTop  + dy;

        newTop  = Math.max(10, Math.min(window.innerHeight - 90, newTop));
        newLeft = Math.max(-(rect.width - 120), Math.min(window.innerWidth - 120, newLeft));

        win.style.left = `${newLeft}px`;
        win.style.top  = `${newTop}px`;

        if (winData) {
          winData.origPos = { left: newLeft, top: newTop };
        }
      };

      const onMouseUp = () => {
        isDragging = false;
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
      };

      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
    });
  }
}

// Initialize WindowManager on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  window.windowManager = new WindowManager();
});
