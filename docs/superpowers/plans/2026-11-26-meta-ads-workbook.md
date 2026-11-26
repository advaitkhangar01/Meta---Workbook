# Meta Ads 7-Day Learner Workbook Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

---

### Plan Summary
- **Goal:** Build a complete, comprehensive, 7-day Meta Ads training workbook static web platform adhering strictly to the 7-part lesson structure, responsive editorial UI (#101D35 Navy, #1769E0 Blue, #DFE5ED borders), client-side `localStorage` data persistence with JSON export/import and text download, custom SVG educational diagrams for every lesson topic, and seamless GitHub Pages deployment without root domain assumptions.
- **Architecture:** Zero-framework vanilla stack (HTML5, Vanilla CSS, Vanilla JavaScript, inline/embedded SVGs and SVG files in `assets/day-0X/`).
- **Data Persistence:** Versioned schema (`MetaAdsWorkbook_v1`) tracking `student`, `progress`, `notes`, `assignments`, and `assessment`.

---

## Detailed Architecture

### 1. File Structure
```
Workbook/
├── index.html                   # Dashboard & Overview portal
├── notes.html                   # Centralized My Notes workspace
├── assignments.html             # Centralized Assignments hub
├── final-assessment.html        # Comprehensive Final Project & Strategy builder
├── css/
│   └── styles.css               # Editorial CSS, responsive layout, dark navy header, typography, forms
├── js/
│   ├── storage.js               # Storage engine (v1 schema, auto-save debounce, JSON/TXT export/import)
│   ├── progress.js              # Progress computation, completion checkboxes, status sync
│   └── app.js                   # Navigation active states, mobile sidebar toggle, DOM field binder
├── lessons/
│   ├── day-01.html              # Digital Marketing Fundamentals & Meta Ecosystem
│   ├── day-02.html              # Meta Business Setup & Account Infrastructure
│   ├── day-03.html              # Campaign Architecture & Audience Targeting
│   ├── day-04.html              # Ad Creative Strategy & Copywriting
│   ├── day-05.html              # Pixel, Conversion Tracking & Campaign Launch
│   ├── day-06.html              # Campaign Analysis, Optimisation & Scaling
│   └── day-07.html              # Advanced Strategy, Client Management & Final Assessment
├── assets/
│   ├── day-01/                  # SVG diagrams for Day 1 topics
│   ├── day-02/                  # SVG diagrams for Day 2 topics
│   ├── day-03/                  # SVG diagrams for Day 3 topics
│   ├── day-04/                  # SVG diagrams for Day 4 topics
│   ├── day-05/                  # SVG diagrams for Day 5 topics
│   ├── day-06/                  # SVG diagrams for Day 6 topics
│   └── day-07/                  # SVG diagrams for Day 7 topics
└── README.md                    # Setup, GitHub Pages deployment guide, offline use
```

### 2. Storage Architecture
- **Schema (`v1`):**
  ```json
  {
    "version": 1,
    "lastUpdated": "2026-11-26T19:00:00Z",
    "student": {
      "name": "Alex Morgan",
      "batch": "Cohort 12",
      "goal": "Scale E-commerce Store to $50k/mo"
    },
    "progress": {
      "day01_completed": true,
      "day02_completed": false,
      "lastAccessed": "day-01.html"
    },
    "notes": {
      "day01_mktg_fundamentals": "...",
      "day01_freeform_notes": "..."
    },
    "assignments": {
      "day01_assignment": "...",
      "day02_assignment": "..."
    },
    "assessment": {
      "final_strategy": "..."
    }
  }
  ```
- **Engine Rules:**
  - Debounced auto-save (400ms) on `input` and `change` events.
  - Floating status pill: "Saving...", "All changes saved locally", "Exported successfully".
  - Schema migration fallback for future versions.
  - JSON export/import validation with safe file reading and data sanitization.
  - Plaintext/Markdown notes export formatted by Day and Lesson Heading.

### 3. Page Navigation & Relative Path Strategy
- All paths are relative:
  - From root (`index.html`, `notes.html`, etc.): `lessons/day-01.html`, `css/styles.css`, `js/app.js`.
  - From `lessons/day-XX.html`: `../index.html`, `../notes.html`, `../css/styles.css`, `../js/app.js`, `../assets/day-XX/`.
- No root `/` paths so GitHub Pages can be hosted at `https://username.github.io/reponame/` without broken assets.

### 4. Image & SVG Strategy
- Every topic across all 7 days receives an SVG educational diagram or authentic Meta interface reproduction (e.g., Campaign Hierarchy, Business Portfolio vs Ad Account structure, ABO vs CBO split, Pixel CAPI Deduplication Flow, ROAS Escalation Matrix).
- SVGs are clean, lightweight, vector-sharp on retina screens, zero external web requests, and perfectly responsive with `viewBox`.

### 5. Mandatory Lesson Format (Strict 7-Part Structure)
For every topic in Day 1 through Day 7:
1. `Topic Heading`
2. `Detailed Theory` (comprehensive paragraphs, principles, industry context)
3. `Relevant Image / Educational Diagram` (SVG graphic)
4. `Visual Explanation` (breakdown of what the diagram conveys)
5. `Short Description in Simple Language` (concise TL;DR plain English)
6. `Real-World Example` (concrete campaign scenario with real metrics/business context)
7. `Practical Takeaway` (actionable rule of thumb or execution step)

Plus:
- Integrated auto-saving Note Pad per topic or section.
- End-of-day Practical Assignment with editable prompt and submission box.
- Day Completion Toggle updating global progress.

---

## Tasks & Steps

- [ ] **Task 1: Core CSS and Storage Engine (`css/styles.css`, `js/storage.js`, `js/progress.js`, `js/app.js`)**
  - [ ] Write `css/styles.css` with exact color palette (#101D35 Navy, #1769E0 Blue, #FFFFFF White, #F5F7FA BG, #202B3C Text, #64748B Secondary, #DFE5ED Border), sidebar grid layout, responsive typography, form elements, status indicators, badges, callouts, and print styles.
  - [ ] Implement `js/storage.js` with versioned schema, debounced save, save status pill, JSON export/import with validation, and Markdown/TXT export.
  - [ ] Implement `js/progress.js` with day completion tracking, progress bar calculation, last-accessed page tracking, and dashboard metrics.
  - [ ] Implement `js/app.js` with mobile menu toggle, active navigation highlighting, auto-binding of `data-storage-key` elements, and page load initialization.

- [ ] **Task 2: Dashboard Portal (`index.html`), Notes Workspace (`notes.html`), Assignments Hub (`assignments.html`), and Final Assessment (`final-assessment.html`)**
  - [ ] Build `index.html` with student profile card, 7-day progress overview, quick navigation cards, last accessed jump link, storage management (backup/restore buttons), and course syllabus outline.
  - [ ] Build `notes.html` providing a centralized view of all student notes with filtering by Day, search capability, and instant TXT download.
  - [ ] Build `assignments.html` showing all 7 practical assignment prompts, status pills, editable submission areas, and self-evaluation rubrics.
  - [ ] Build `final-assessment.html` featuring a capstone client brief simulation, comprehensive campaign strategy blueprint builder, and grading criteria.

- [ ] **Task 3: Day 1 & Day 2 Curriculum & Diagrams (`lessons/day-01.html`, `lessons/day-02.html`, `assets/day-01/`, `assets/day-02/`)**
  - [ ] Create Day 1 SVG diagrams: Marketing Funnel, Meta Ecosystem, Customer Psychology / Persona Grid, Competitor Ad Anatomy.
  - [ ] Write `lessons/day-01.html` covering all 10 topics in the strict 7-part format, practical assignment, note-taking fields, and completion checkbox.
  - [ ] Create Day 2 SVG diagrams: Business Portfolio Architecture, Assets & Permissions Matrix, Ads Manager Navigation Breakdown, Billing & Thresholds.
  - [ ] Write `lessons/day-02.html` covering all 8 topics in the strict 7-part format, practical setup assignment, and completion checkbox.

- [ ] **Task 4: Day 3 & Day 4 Curriculum & Diagrams (`lessons/day-03.html`, `lessons/day-04.html`, `assets/day-03/`, `assets/day-04/`)**
  - [ ] Create Day 3 SVG diagrams: 3-Tier Campaign Hierarchy (Campaign-AdSet-Ad), ABO vs CBO Budget Allocation, Audience Overlap & Lookalike Funnel, Advantage+ Placements.
  - [ ] Write `lessons/day-03.html` covering all 9 topics in the strict 7-part format, campaign architecture assignment, and completion checkbox.
  - [ ] Create Day 4 SVG diagrams: Ad Creative Formats & Ratios (1:1, 4:5, 9:16), AIDA vs PAS Copy Framework, Hook Rate vs Hold Rate curve, UGC Creative Testing Grid.
  - [ ] Write `lessons/day-04.html` covering all 9 topics in the strict 7-part format, creative copywriting assignment, and completion checkbox.

- [ ] **Task 5: Day 5, Day 6 & Day 7 Curriculum & Diagrams (`lessons/day-05.html`, `day-06.html`, `day-07.html`, `assets/day-05/`, `assets/day-06/`, `assets/day-07/`)**
  - [ ] Create Day 5 SVG diagrams: Meta Pixel & Conversions API (CAPI) deduplication architecture, Standard Events tracking flow, UTM parameter builder schema.
  - [ ] Write `lessons/day-05.html` covering all 11 topics in the strict 7-part format, pixel setup assignment, and completion checkbox.
  - [ ] Create Day 6 SVG diagrams: Metrics Hierarchy (CPM, CPC, CTR, CPL, CPA, ROAS), Learning Phase breakdown, Creative Fatigue Decay Curve, Horizontal vs Vertical Scaling Matrix.
  - [ ] Write `lessons/day-06.html` covering all 13 topics in the strict 7-part format, campaign optimization assignment, and completion checkbox.
  - [ ] Create Day 7 SVG diagrams: Full-Funnel Omnichannel Architecture, Budget Forecasting & Media Plan Model, Client Onboarding & Reporting Pipeline.
  - [ ] Write `lessons/day-07.html` covering all 11 topics in the strict 7-part format, final project prep, and completion checkbox.

- [ ] **Task 6: Verification, Testing, and Documentation (`README.md`)**
  - [ ] Validate complete storage persistence, export/import JSON parsing, and text generation via automated browser / node testing scripts.
  - [ ] Verify relative links, image/SVG loading across all pages, mobile responsiveness, and zero horizontal scroll.
  - [ ] Write `README.md` containing detailed GitHub Pages deployment instructions, local running guidelines, and privacy/backup notice.
