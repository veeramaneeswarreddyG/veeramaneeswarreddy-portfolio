# Veera's macOS Portfolio 🚀
**Veeramaneeswarreddy Gadikota — Creative Designer & UI/UX Specialist**

A portfolio website crafted as an authentic **macOS Screen UI** infused with the **Google AI & Gemini Cosmic Color Palette**.

---

## 🌟 Key Highlights & Design Architecture

### 1. 🖥️ macOS Desktop & Hero Centerpiece
- **Hero-First Experience**: On initial load, only the stunning **Hero Section** is visible as the desktop workspace.
- **Cropped & Enhanced Hero Portrait**: Highlights Veera's charismatic photo featuring his Google Developer Groups (GDG) UI/UX hoodie, glasses, and signature gesture, framed in a glassmorphic 3D interactive tilt card.
- **Google AI Color Palette**: Deep cosmic canvas with animated ambient glowing nebulae and fluid Gemini particle currents (Google Blue `#1A73E8`, Gemini Cyan `#00E5FF`, Gemini Purple `#8B5CF6`, Magenta `#EC4899`, and Gold `#FBBC04`).

### 2. 🪄 Authentic macOS Genie Effect
- When opening or closing any section window, the window organically stretches and swoops directly from the exact screen coordinates of its respective Dock icon (`cubic-bezier(0.16, 1, 0.3, 1)`).
- Complete with realistic macOS acoustic feedback (synthesized natively via the **Web Audio API** — zero external MP3 dependencies).

### 3. 🛸 macOS Dock & Micro-Interactions
- **Gaussian Magnification & Rise Pop**: Smooth parabolic scaling (`1.45x`) and rise (`-18px`) that tracks your cursor across the dock.
- **Double Bounce**: Clicking an icon triggers the authentic macOS double-jump spring animation.
- **Active Indicator Dots**: Glowing cyan running dots indicate open or minimized windows.
- **Pill Tooltips**: Apple-style dark glass badges centered directly above hovered apps.
- **Sections in Dock**:
  1. `Finder` (Show Desktop / Minimize All)
  2. `About Me` (Bio, Design Philosophy, Education, Languages)
  3. `Skills & Tools` (Categorized interactive skill matrix & software arsenal)
  4. `Work Experience` (ABC Creative Studio, AWS Builder Groups, GDG KARE timeline)
  5. `Resume` (Dual-mode viewer: Original Document image + Interactive structured layout, with Zoom, Print, and Download)
  6. `Terminal` (Interactive zsh console with custom CLI commands like `whoami`, `skills`, `sudo hire veera`)
  7. **`Reach Out` (At the far right corner of the Dock)**: Mail composer with direct links to Email, Phone (`+91 8639449224`), WhatsApp, and LinkedIn.

### 4.  macOS Menu Bar, Spotlight & Control Center
- **Menu Bar**: Live clock, functional Apple dropdown, File, Edit, View, Window, Help menus, and battery status.
- **Spotlight Search (⌘ + Space / ⌘ + K)**: Fuzzy search across all sections, skills, and tools with keyboard navigation.
- **Control Center**: Adjust display brightness, toggle Web Audio FX, and toggle the Google AI ambient aura.

---

## 🚀 How to Run Locally

You can open `index.html` directly in any web browser, or serve it using Python or any static web server:

```bash
# Using Python
python -m http.server 8000

# Or with Node
npx serve .
```

Then visit: `http://localhost:8000`

---

## 📁 File Structure

```
├── index.html                  # Main application structure
├── assets/
│   ├── veera-hero.jpg          # Cropped, color-graded hero portrait
│   ├── veera-avatar.png        # 256x256 circular face avatar
│   └── veera-resume.jpg        # Official resume document
├── css/
│   ├── google-ai-theme.css     # Gemini glows, nebulae & palette
│   ├── macbook.css             # Menu bar, Dock physics, Window chrome & Genie Effect
│   └── styles.css              # Hero layout, inner window views, control center & spotlight
├── js/
│   ├── audio.js                # Web Audio API sound synthesizer
│   ├── dock.js                 # Dock magnification physics & bounce engine
│   ├── windows.js              # Window management, dragging & Genie effect
│   ├── spotlight.js            # macOS Spotlight fuzzy search modal
│   └── main.js                 # Clock, Control Center, canvas aurora, forms & terminal
```

---

Designed & Built with ❤️ for **Veera (Veeramaneeswarreddy Gadikota)**
