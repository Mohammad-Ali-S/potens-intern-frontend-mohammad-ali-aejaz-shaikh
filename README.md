# AetherOps: Operations Cockpit Dashboard

### Submission for Frontend Take-Home Assignment (Q2) ⋅ Potens Internship 2026
**Candidate:** Mohammad Ali Aejaz Shaikh  
**GitHub Profile:** [Mohammad-Ali-S](https://github.com/Mohammad-Ali-S)  
**Role:** Frontend Developer  
**Status:** Completed, Integrated, and Verified

---

## Project Overview

AetherOps is a premium, high-density operations cockpit dashboard designed for senior systems managers to monitor infrastructure and take critical, high-stakes actions with minimal latency. 

This project integrates the visual layout generated from the **Stitch project** (`projects/10591801441186412803`) and compiles it into a fully responsive React app.

Built using **React (v19)**, **Vite**, and **Tailwind CSS (v4)**.

---

## Key Features

1. **AetherOps Theme & Palette**: Deep slate canvases (`#13131b`, `#0d0d15`) combined with glassmorphic overlay cards (`backdrop-blur-2xl` and `border-white/10`) to provide high visual hierarchy without distraction.
2. **Top 5 Action Queue (System Directives)**: Group of the most critical operational actions needing review today. Includes category labels, metadata, and status badges (Critical, Warning, Staged, Resolved).
3. **Automated Anomalies Panel**: Log stream (ANM-001 to ANM-003) displaying live exception timestamps with corresponding critical, warning, and info border highlight bounds.
4. **Live Ticking Metrics**: Dynamic ticking meter tracking "Active Transactions / Sec" (updated every 1.5 seconds) along with session metrics and workload charts.
5. **Instant Bilingual Toggle**: Toggle between **English** and **Hindi (हिंदी)** for all widgets, logs, labels, action buttons, and instructions.
6. **Quick Access Keyboard Hotkeys**: 
   - `J` - Next Instruction (अगला निर्देश)
   - `K` - Previous Instruction (पिछला निर्देश)
   - `A` - Approve Focused (सक्रिय स्वीकृत करें)
   - `H` - Hold Focused (सक्रिय रोकें)
   - Visual keycap highlights react dynamically to user keypresses.
7. **Low-Bandwidth Toggle**: Disables decorative graphics, transitions, and SVG charts, switching to a plain, high-speed layout suitable for slow mobile networks.
8. **Refined Dark/Light Themes**: A complete dark slate theme designed for long monitoring sessions, and a crisp light mode for high-contrast environments.

---

## Design & Architecture Decisions

- **Local Branding Iconography**: Swapped out temporary external logo URLs with a vector Material Symbol `hub` icon in an indigo container to eliminate broken remote images.
- **Glassmorphism UI**: Using blurred translucent layers (`glass-surface`) creates a sense of depth and priority without adding heavy background graphics.
- **Active Selection Glow**: Focused action cards feature a pulsing ring highlight to signify which item is currently bound to the keyboard listener.
- **Bilingual Mapping**: A centralized dictionary mapping key-value translation strings prevents rendering lag when swapping languages.

---

## Setup & Running Locally

### Prerequisites
- Node.js (v18+)
- npm

### 1. Install Dependencies
Run the installation command from the project root:
```bash
npm install
```

### 2. Launch Development Server
Start Vite's local dev server:
```bash
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.

### 3. Build for Production
To bundle and compile assets:
```bash
npm run build
```

---

## What is Unfinished / Next Steps

1. **Functional Navigation Tabs**: The Clusters, Network, and Logs tabs currently serve as design-oriented visual anchors. Next steps include adding mock grids of database nodes, SVG network charts, and scrolling terminals.
2. **Persistent Actions**: Action buttons currently update local React state. In a real system, these would trigger optimistic UI updates and fire `fetch()` operations to update DB records.
3. **WebSockets Integration**: Connect the live metric counters directly to a real network stream socket instead of a random interval generator.

---

## AI Use Log

| Assistant / Tool | Message Count | Purpose |
| :--- | :--- | :--- |
| **Antigravity (Gemini 3.5 Flash)** | ~25 | Scaffolding Vite workspace, resolving Tailwind CSS v4 PostCSS compilation errors, integrating Stitch UI styling variables, formatting translations dictionary, setting up React states, and generating README. |
| **Stitch (MCP)** | 2 iterations | Generated design guidelines, custom colors, layout spacing, and premium glassmorphic mock dashboard assets. |
