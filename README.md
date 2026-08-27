# AURA ATELIER // Cinematic Product Scrub Jersey Brand Prototype

A modern, animated prototype homepage for **AURA ATELIER**, an artisanal football/sports jersey brand. Built around the emotional weight of putting on a jersey — **belief, hope, passion, and excitement**.

## Key Architectural Highlights

### 1. "Cinematic Product Scrub" Hero Engine
- **Scroll-Driven 3D Turntable**: Uses a 60-frame pre-rendered WebP image sequence scrubbed by scroll position over a pinned `260vh` track, drawn onto an HTML `<canvas>` via `requestAnimationFrame` with lerp smoothing.
- **No Heavy WebGL Overhead**: Recreates the visual appeal of real-time 3D garments (e.g. adidaschile20 / Apple product showcases) with minimal compute cost.
- **Dual-Resolution Asset Sets**:
  - **Mobile Set (`/public/frames/mobile/`)**: ~800px wide, ~10KB–13KB per frame (well under 40KB budget).
  - **Desktop Set (`/public/frames/desktop/`)**: ~1600px wide, ~32KB–38KB per frame.
  - Viewport-responsive preloader prevents mobile devices from downloading desktop frames.
- **Progressive Preloader (`useFramePreloader`)**: Immediate paint on frame 1, milestone loading, and non-blocking background streaming with loading indicators.

### 2. First-Class Low-End & Reduced-Motion Fallback
- Checks:
  - `navigator.connection.saveData`
  - `navigator.connection.effectiveType` (2G, 3G, slow-2g)
  - `navigator.deviceMemory < 4GB` & `navigator.hardwareConcurrency < 4 cores`
  - `prefers-reduced-motion` media query
- When constrained, the multi-frame scrub is completely bypassed to serve a single static WebP hero asset (~35KB total payload) with fluid CSS-only animations and telemetry transparency notices.
- Live fallback simulator toggle included in the header telemetry drawer.

### 3. Sections & Features
- **01. Hero Scrub Sequence**: 3-phase narrative typography overlay synced to scroll progress.
- **02. The Locker Room Drop**: Dark/spotlight kit collection (*Obsidian Noir*, *Aurora Alabaster*, *Volt Cyber*, *Solar Flare*) with interactive view angle switcher, size picker, and kit customizer launcher.
- **03. The Emotional Manifesto**: *"The 90-Minute Armor"* storytelling section on matchday rituals and collective memory.
- **04. Technical Anatomy**: Interactive bento grid highlighting HydroWeave 240g fabric, 3D silicone relief crests, ultrasonic bonded seams, and circular ocean polymers.
- **05. Living Culture Gallery**: Editorial street and matchday culture moments.
- **Atmospheric Sound Synthesizer**: Web Audio API ambient stadium drone with zero external sound files.
- **Slide-out Locker Bag Drawer**: Cart quantity modifiers, promo discount codes (`AURA2026`), currency selector (BDT, USD, EUR, GBP), and simulated checkout modal stub.

---

## Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Audio**: Web Audio API (Synthesized in-browser)
- **Asset Pipeline**: Node.js + Sharp for 3D turntable frame generation

---

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. (Optional) Re-generate Turntable Frame Sequence
```bash
node scripts/generate-frames.mjs
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser.

### 4. Build for Production
```bash
npm run build
```
