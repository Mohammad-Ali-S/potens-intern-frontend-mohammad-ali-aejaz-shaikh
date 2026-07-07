# Potens Operations Cockpit Dashboard

### Submission for Frontend Take-Home Assignment (Q2) ⋅ Potens Internship 2026
**Candidate:** Shaik Mohammed  
**Role:** Frontend Developer  
**Status:** Completed and Verified

---

## Project Overview

A high-performance operations cockpit dashboard designed for senior operations managers to make rapid, high-stakes decisions. The interface balances high information density with visual hierarchy, featuring custom localization, keyboard hotkeys, a ticking live metric, and a low-bandwidth operation fallback.

Built using **React (v19)**, **Vite**, and **Tailwind CSS (v4)**.

---

## Key Features

1. **Top 5 Action Queue**: Group of the most critical operational actions needing review today. Includes metadata context, severity grouping, and click/hotkey actions to **Approve** or **Hold**.
2. **Flagged Anomalies Panel**: List of automated metric exceptions, network spikes, and geo-location drifts, styled with distinct severity status highlights (Critical, Warning, Info).
3. **Live Ticking Metrics**: Dynamic ticking meter tracking "Active Transactions / Sec" (updated every 1.5 seconds) along with session metrics and workload charts.
4. **Instant Bilingual Toggle**: Toggle between **English** and **Hindi (हिंदी)** for all widgets, logs, labels, action buttons, and instructions.
5. **Keyboard Hotkeys**: Focus elements using `J`/`K` navigation, `A` to Approve, and `H` to Hold. Perfect for power-users who prefer avoiding mouse latency.
6. **Low-Bandwidth Toggle**: Disables decorative graphics, transitions, and SVG charts, switching to a plain, high-speed layout suitable for slow mobile networks.
7. **Refined Dark/Light Themes**: A complete dark slate theme (`bg-slate-900`/`slate-950`) designed for long sessions, and a crisp light mode for high-contrast environments.

---

## Design Decisions

- **Dark Mode by Default**: Senior operations professionals spend long hours staring at monitoring terminals. A refined dark theme reduces eye fatigue and highlights color-coded warning indicators better.
- **Glassmorphism UI**: Using blurred translucent layers creates a sense of depth and priority without adding heavy background graphics.
- **Micro-Interactions**: Focused action cards feature a pulsing ring highlight to signify which item is currently bound to the keyboard listener.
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

1. **Persistent Actions**: Action buttons currently update local React state. In a real system, these would trigger optimistic UI updates and fire `fetch()` operations to update DB records.
2. **Lighthouse Audit**: Optimize asset caching for PWA packaging to achieve a perfect 100 on WCAG 2.2 AA.
3. **WebSockets Integration**: Connect the live metric counters directly to a real network stream socket instead of a random interval generator.

---

## AI Use Log

| Assistant / Tool | Message Count | Purpose |
| :--- | :--- | :--- |
| **Antigravity (Gemini 3.5 Flash)** | ~20 | Scaffolding Vite workspace, resolving Tailwind CSS v4 PostCSS compilation errors, formatting translations dictionary, setting up React states, and generating README. |
