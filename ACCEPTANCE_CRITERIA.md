# ACCEPTANCE_CRITERIA.md — Baseline Requirements

## 1. Content & Accuracy
- Zero fabricated metrics, employers, certifications, or clinical/research claims.
- Clear distinction between flagship projects, internship work, experiments, learning exercises, and forks.
- Verified LeetCode (486 solved, 16 badges) and GitHub (36 repos) data with graceful fallback if live fetch fails.

## 2. Responsive & Mobile
- Dedicated mobile layout/interaction model (no shrunk desktop canvas).
- Readable text without pinch-to-zoom, zero unwanted horizontal overflow, >= 44px touch targets, no hover-only critical info.

## 3. Accessibility & Usability
- Full keyboard navigation, visible focus states, semantic landmarks.
- Recruiter can access Resume, Projects, Experience, and Contact in <= 2 clicks.
- `prefers-reduced-motion` respected.

## 4. Performance & Themes
- Dark mode default + independently designed Light mode persisted in `localStorage`.
- Lightweight CSS dotted-grid canvas, lazy-loaded heavy media/project details, 60 FPS target interactions.
- Audited with Lighthouse (Performance, Accessibility, SEO, Best Practices) after implementation.
