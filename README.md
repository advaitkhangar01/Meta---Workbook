# Meta Ads 7-Day Learner Workbook
### Lightweight HTML Learning Platform | GitHub Pages Deployment

A complete, self-contained educational workbook platform for learning Meta Advertising from core marketing fundamentals to enterprise-scale programmatic media buying.

Built strictly with **HTML5, Vanilla CSS, Vanilla JavaScript, and SVG vector illustrations**. Zero build tools, zero external runtime dependencies, zero frameworks, and zero backend servers.

---

## 🚀 Live Demo & GitHub Pages Deployment

The platform is designed with 100% relative file paths, making it deployable to **any GitHub Pages subdirectory** (e.g. `https://<username>.github.io/<repository-name>/`) without broken links or missing assets.

### 3-Step Deployment Guide:

1. **Push Repository to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Meta Ads 7-Day Learner Workbook"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```

2. **Enable GitHub Pages:**
   - Go to your repository on GitHub.
   - Click **Settings** (top right gear icon).
   - In the left sidebar, click **Pages**.
   - Under **Build and deployment > Source**, select **Deploy from a branch**.
   - Under **Branch**, select `main` and folder `/ (root)`, then click **Save**.

3. **Access Your Live Workbook:**
   - GitHub Pages will build and deploy the site in ~60 seconds.
   - Your workbook will be live at:
     `https://<your-username>.github.io/<your-repo-name>/`

---

## 💻 Local Offline Usage

No web server or Node.js installation is required.

To run locally:
1. Clone or download this repository.
2. Double-click `index.html` to open it in Google Chrome, Mozilla Firefox, Apple Safari, or Microsoft Edge.
3. All student notes, assignment answers, and progress checklists will persist reliably in your browser's `localStorage`.

---

## 📂 Project Architecture & Directory Structure

```
Workbook/
├── index.html                   # Central Dashboard & Student Profile Portal
├── notes.html                   # Global "My Notes" Study Repository (Filter & Search)
├── assignments.html             # Hands-On Practical Assignments Hub (Days 1–7)
├── final-assessment.html        # Capstone Client Project Blueprint & Grading Rubric
│
├── css/
│   └── styles.css               # Strict lightweight editorial stylesheet (Navy/Blue theme)
│
├── js/
│   ├── storage.js               # Versioned LocalStorage engine (Debounced auto-save & JSON/MD export)
│   ├── progress.js              # Completion percentage, day tracking, and metric calculation
│   └── app.js                   # UI navigation, active link highlighter, and field binder
│
├── lessons/
│   ├── day-01.html              # Day 1: Digital Marketing Fundamentals & Meta Ecosystem
│   ├── day-02.html              # Day 2: Meta Business Setup & Account Infrastructure
│   ├── day-03.html              # Day 3: Campaign Architecture & Audience Targeting
│   ├── day-04.html              # Day 4: Ad Creative Strategy & High-Conversion Copywriting
│   ├── day-05.html              # Day 5: Pixel, Conversion Tracking & Campaign Launch
│   ├── day-06.html              # Day 6: Campaign Analysis, Optimisation & Scaling
│   └── day-07.html              # Day 7: Advanced Strategy, Client Management & Agency Operations
│
├── assets/
│   ├── day-01/                  # Funnel, Meta Ecosystem, Customer Psychology, Ad Anatomy SVGs
│   ├── day-02/                  # Business Portfolio, Security RBAC, Ads Manager Workspace SVGs
│   ├── day-03/                  # ODAX Objectives, ABO vs CBO, Audience Stack Topology SVGs
│   ├── day-04/                  # Mobile Aspect Ratios, AIDA vs PAS, 3:2:2 DCT Matrix SVGs
│   ├── day-05/                  # CAPI Deduplication, Standard Events Funnel Pipeline SVGs
│   ├── day-06/                  # Metrics Troubleshooting Hierarchy, Vertical/Horizontal Scaling SVGs
│   └── day-07/                  # 70/20/10 Media Budget Architecture, Client Reporting Pipeline SVGs
│
├── docs/                        # Superpowers Implementation Plans
└── README.md                    # Platform documentation
```

---

## 📖 Curriculum Breakdown (7-Day Mastery)

Every lesson adheres to the strict **7-Part Educational Format**:
1. **Topic Heading:** Concise concept identification.
2. **Detailed Theory:** In-depth technical explanations (no superficial bullet points).
3. **Relevant Image / Diagram:** Custom SVG graphic or interface diagram.
4. **Visual Explanation:** Deconstruction of diagram mechanics and data flow.
5. **Short Description in Simple Language:** Plain-English TL;DR summary.
6. **Real-World Example:** Tangible business case study with metrics and ROAS outcomes.
7. **Practical Takeaway:** Actionable rule of thumb or execution directive.

### Summary of Days:
- **Day 1: Fundamentals & Meta Ecosystem** — Demand creation vs capture, attribution funnels, 5 Stages of Prospect Awareness (Schwartz model), Meta family architecture, and Meta Ad Library competitor intelligence.
- **Day 2: Business Setup & Account Infrastructure** — Business Portfolio governance, personal profile isolation, Instagram Pro integration, 2FA security, billing thresholds, and custom Ads Manager reporting columns.
- **Day 3: Campaign Architecture & Targeting** — The 6 ODAX campaign objectives, ABO vs CBO budget mechanics, Custom Audiences, Lookalikes (1%-10%), and Advantage+ Broad AI targeting.
- **Day 4: Creative Strategy & Copywriting** — Visual pattern breaks, 4:5 portrait and 9:16 vertical aspect ratios, 3-second hook rates, AIDA and PAS copy formulas, and 3:2:2 Dynamic Creative Testing (DCT).
- **Day 5: Pixel, Tracking & Launch** — Browser Pixel vs Server-Side Conversions API (CAPI), event deduplication (`event_id`), standard event parameters, UTM taxonomy, and 10-point Pre-Publish QA.
- **Day 6: Analysis, Optimization & Scaling** — CPM, CTR, CPC, CPA, ROAS diagnostic hierarchy, surviving the 50-event Learning Phase, creative fatigue decay, 20% vertical scaling, and horizontal expansion.
- **Day 7: Advanced Strategy & Agency Operations** — Vertical playbooks (E-com, Local Services, Real Estate), 70/20/10 media planning, client onboarding SOPs, weekly executive scorecards, and Capstone Project.

---

## 🔒 Student Data Persistence & Privacy

- **100% Client-Side:** No student notes or personal information are ever transmitted to any external server.
- **Real-Time Auto-Save:** Changes to notes and assignment fields are automatically committed to browser LocalStorage with a 400ms debounce.
- **Versioned Schema (`v1`):** Ensures future workbook updates do not overwrite or corrupt existing student data.
- **Data Portability:**
  - **Export JSON:** Generates a full machine-readable backup file (`meta-ads-workbook-backup-YYYY-MM-DD.json`).
  - **Restore JSON:** Imports and validates a previous backup file with schema integrity checks.
  - **Export Markdown (.md):** Downloads a clean, readable text document containing all your topic notes and completed practical assignments.

---

## 🎨 Design System & Accessibility

- **Navy:** `#101D35` (Primary structural surfaces, headers, and sidebar)
- **Blue:** `#1769E0` (Interactive actions, links, and focus highlights)
- **Background:** `#F5F7FA` (Neutral, glare-free editorial reading surface)
- **Text:** `#202B3C` (High-contrast typography meeting WCAG AA standards)
- **Secondary Text:** `#64748B` (Subtitles, metadata, and diagram annotations)
- **Borders:** `#DFE5ED` (Sharp, clean geometric separators)
- **Zero Heavy Animations:** Native browser interactions, instantaneous page loads, fully responsive from 320px mobile screens to 4K desktop displays.
