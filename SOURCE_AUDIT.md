# SOURCE_AUDIT.md — Link Inspection, Verification & Discrepancies

**Audit Date:** 2026-12-14  

## 1. Accessible & Verified Sources
| Source | Status | Verification Notes |
|---|---|---|
| `https://api.github.com/users/ranjeet22` | Verified (200) | 36 public repos, 13 followers, 3 following, created 2020-07-10. |
| `https://api.github.com/users/ranjeet22/repos` | Verified (200) | Inspected all 36 repositories, file trees, READMEs, `package.json`, `requirements.txt`. |
| `https://leetcode.com/u/ranjeet8810/` (via GraphQL) | Verified (200) | 486 solved (143E / 258M / 85H), 467 C++, 15 Pandas, 4 MySQL, 249 streak, 333 active days, 16 badges (Knight, Annual 2026, 200 Days 2026, etc.). |
| `https://portfolio-ranjeet42.vercel.app/` | Live (200) | React + Vite SPA; source inspected in `ranjeet22/portfolio`. |
| `https://agenthub-n86m.onrender.com/` | Live (200) | Next.js SSR app live; preloads 6 agent avatars (`orby`, `biblio`, `cosmo`, `atlas`, `breeze`, `palette`). |
| `https://visionx-cuqo.onrender.com/` | Live (200) | React + Vite SPA live ("VisionX — See it. Understand it. Dispose of it right."). |
| `https://diagnosis-frontend-fvg5.onrender.com/` | Live (200) | React + Vite SPA live ("Diagnōsis • Secure Clinical Dataset Analytics"). |
| `https://proximity-protect.netlify.app/` | Live (200) | Static web app live. |

## 2. Inaccessible, Timed-Out, or Missing Sources
| Source | Status | Impact & Action Needed |
|---|---|---|
| **Attached Resume** | Missing from workspace | `c:\My Portfolio` was empty. Need user to provide/paste resume for exact dates, coursework, and credential verification. |
| **Attached Background Reference Image** | Missing from workspace | Referenced in Section 9 ("The attached background image is the primary visual reference"). Need user to upload/attach it or confirm pure CSS dotted-grid canvas direction. |
| `https://www.linkedin.com/in/ranjeet-singh-a08961305/` | Blocked (HTTP 999) | LinkedIn blocks automated HTTP requests. Cannot verify LinkedIn posts, certifications, or experience dates without user input/export. |
| `https://github-city.onrender.com/` | Error / Timeout | Listed as homepage in `github-city` repo, but failed to respond within timeout. Treat as potentially sleeping/unavailable. |

## 3. Discrepancies & Nuances Discovered
1. **LeetCode Count:** Prompt noted ~467 C++ problems solved; live GraphQL shows **467 C++**, **15 Pandas**, **4 MySQL** = **486 total solved** (with 16 badges).
2. **`FUTURE_DS_01` URL:** `https://github.com/ranjeet22/FUTURE_DS_01` redirects (200) to `Supplement-Sales-Data-Analysis-Dashboard`.
3. **Portfolio Homepage URL:** `ranjeet22/portfolio` lists `https://portfolio-gules-delta-98.vercel.app` as its homepage, while the prompt lists `https://portfolio-ranjeet42.vercel.app/`.
4. **Forks vs. Original Work:** `AI-BASED-CARBON-CAPTURE` (fork of `AI-Based-Carbon-Capture/AI-BASED-CARBON-CAPTURE`), `learnharness`, and `Andrew6rant` are forks and must be clearly labeled or excluded from solo flagship claims.
5. **Unverified Claims:** CGPA (9.4/10), hackathon finalist placements (IBM National Hackathon 2026, Delhi AI Grind, Techpreneur 1.0, etc.), Google Student Ambassador details, and club roles (URJA, Enactus BPIBS, Open Source Connect India) are user-reported and cannot be verified from GitHub/LeetCode alone.
