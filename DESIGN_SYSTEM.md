# DESIGN_SYSTEM.md — Draft (To Be Finalized Collaboratively)

*Status: Initial Baseline — Pending User Approval*

## Visual Direction
- **Aesthetic:** Dark-first, minimalist, developer-tool / node-editor inspired (n8n, Google Stitch, Figma).
- **Canvas Background:** Near-black surface in dark mode with subtle, evenly spaced CSS radial-gradient dotted grid (`1px` dots, low contrast). Independently designed warm/cool neutral light mode.
- **Surfaces & Borders:** Crisp `1px` hairline borders, subtle elevation, no heavy glassmorphism, no neon glow spam, no excessive gradients.
- **Typography:** Strong geometric sans for UI/headings + monospace for technical metadata, timestamps, coordinates, and stack tags.
- **Motion:** GPU-composited transforms (`translate3d`, `scale`, `opacity`), strict `prefers-reduced-motion` support, target 60 FPS.
