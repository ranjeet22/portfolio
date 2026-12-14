# DESIGN_DECISIONS.md — Collaborative Decision Log

| ID | Topic | Decision | Status | Date |
|---|---|---|---|---|
| DD-001 | Scope & Process | Iterative section-by-section build with live preview on localhost:5173. | Approved | 2026-12-14 |
| DD-002 | UI Copy & Chrome | No eyebrow badges, status pills, or uppercase monospace fake system headers/version tags; standard pill switch for Dark/Light theme. | Approved | 2026-12-14 |
| DD-003 | Hero Section | Large display name, verified subtitle/metadata, Resume & Contact modals, and hover-reactive rounded portrait. | Approved | 2026-12-14 |
| DD-004 | Education Section | 3 rounded-square nodes (School, JEE, University) with popping-out PNG assets, split name/year row, short description, dual bottom metric pills, and animated sequence lines. | Approved | 2026-12-14 |
| DD-005 | Featured Projects | Vertical stack of 4 non-alternating 2-column rows (40% info / 60% 16:9 macOS preview window) on transparent dotted canvas. Static WebP screenshots by default, hover-to-discover launch overlay, and single-active-iframe state (`activeProjectId`). | Approved | 2026-12-14 |
| DD-006 | Project Lab | Compact 12-project exhibition below Featured Projects with CSS-only infinite marquee (pauses on hover, focus, offscreen, hidden tab, or manual toggle; touch-swipe on mobile), genuine WebP thumbnails + 4 minimal SVG schematics, and a View All modal (4/3/2/1 col responsive grid). | Approved | 2026-12-14 |
| DD-007 | Experience Section | Vertical timeline on transparent dotted canvas with 3 entries (Google Student Ambassador #4285F4, Data Analytics Intern #4ADE80, Editorial Head #F59E0B), consistent 42x42 org logos, unboxed Future Interns metrics + clickable project rows, downward-curved floating photo fan galleries with independent hover lift, and fullscreen PhotoViewer. | Approved | 2026-12-14 |
| DD-008 | Coding Activity | 3-part layout: symmetrical 5-badge LeetCode showcase (0.6:0.8:1:0.8:0.6 ratio, Knight centerpiece, transparent background with compact hover glow), 2x2 Coding Statistics grid (inline icon+number), and chronological GitHub Contribution Heatmap with year selector, shared tooltip, and 12h localStorage + static JSON snapshot cache. | Approved | 2026-12-14 |
| DD-009 | Events Section | "Events" title + 1-line subtitle, Prev/Pause/Next controls, 4:3 pure photography filmstrip marquee (7 shuffled WebP photos across AWS, Paytm, AI Grind, Techpreneur with no consecutive repeats), hover/tap overlay revealing event name & location, and reused PhotoViewer lightbox. | Approved | 2026-12-14 |
