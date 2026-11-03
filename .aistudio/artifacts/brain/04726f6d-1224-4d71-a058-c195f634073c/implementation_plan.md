# THE BRAND ENGINE — BLAQ WATER EXPERIENCE

Build a dedicated, agency-grade editorial experience titled **THE BRAND ENGINE — BLAQ Water | Brand Growth & Content Operations** inside **03. THE OPERATOR**, showcasing actual creative work, vertical video execution, and content operations without generic dashboard clutter or fabricated metrics.

## User Review & Critical Decisions

> [!IMPORTANT]
> All seven of your final refinements have been locked into this plan. **THE BLACK BOX** and **THE FLIGHT RECORDER** will remain completely untouched. Click **Proceed** to implement **THE BRAND ENGINE**.

- **1. Dynamic 3–5 Instagram Creative Gallery (Zero Empty Slots)**: Dynamically probes and renders the actual files present in `/assets/blaq-water/instagram-creatives/` (supporting 3 to 5 files such as `ig-01.jpg` through `ig-05.jpg`) without requiring a fixed count of four or rendering empty slots when fewer files are present.
- **2. Dynamic LinkedIn Gallery (Auto-Hidden When None Available)**: Dynamically renders only the genuine samples present in `/assets/blaq-water/linkedin/` and automatically hides the LinkedIn gallery if no samples are available in production.
- **3. Uninvented Creative Decision (Hidden in Production Until Supplied)**: Uses the exact 4-part structure (`CONTEXT`, `THE DECISION`, `THE REASON`, `INTENDED RESPONSE`) with zero invented marketing decisions. Marked `isSupplied: false` until you add your real example, keeping it hidden in production while showing an editable structure guide in development mode.
- **4. Full Original Aspect Ratio Preserved (`object-fit: contain`)**: Every carousel slide, Instagram creative, LinkedIn sample, and lightbox view uses `object-contain` (`object-fit: contain`) so no creative work is ever cropped.
- **5. Canonical `/assets/blaq-water/` Asset Paths**:
  - **Carousel**: `/assets/blaq-water/carousel/slide-01.jpg` through `slide-05.jpg`
  - **Instagram Reel**: `/assets/blaq-water/instagram-reels/reel-01.mp4`
  - **Reel Poster**: `/assets/blaq-water/instagram-reels/reel-01-poster.jpg`
  - **Instagram Creatives**: `/assets/blaq-water/instagram-creatives/` (`ig-01.jpg`–`ig-05.jpg`)
  - **LinkedIn Samples**: `/assets/blaq-water/linkedin/` (`li-01.jpg`–`li-05.jpg`)
  - **Process Screenshots**: `/assets/blaq-water/process/` (`content-calendar.jpg`, `publishing-tracker.jpg`)
- **6. Single Shared `<video>` Element & Audio Bus Coordination**: Both the `PLAY REEL` button and the native `<video>` controls operate the **exact same `<video>` element**. Starting the reel dispatches to `AudioCoordinatorContext` to immediately pause any active audio recording (`intro.mp3` or `LOG 001`–`LOG 005`), and starting any audio recording pauses the reel.
- **7. Strict Scope Isolation**: Implements only **THE BRAND ENGINE** within **03. THE OPERATOR** without modifying **01. THE BLACK BOX** or **02. THE FLIGHT RECORDER**.

---

## 1. Overview & Core Concept

- **What It Does**: Builds **THE BRAND ENGINE — BLAQ Water | Brand Growth & Content Operations** as a standalone creative-agency experience inside **03. THE OPERATOR**.
- **Target Audience / Persona**: Recruiters, brand leads, and founders evaluating Rishit Pathania's content execution and visual storytelling.
- **Key Value**: Presents real creative deliverables—the 5-slide myth-busting series, 9:16 vertical reel, static Instagram archive, and LinkedIn samples—at full uncropped fidelity (`object-contain`), while hiding any unpopulated optional sections in production.

---

## 2. User Experience & Visual Design

- **1. Introduction (`THE BRAND ENGINE`)**:
  - **Headline (`Instrument Serif`)**: `THE BRAND ENGINE`
  - **Sub-header (`IBM Plex Mono` & `Manrope`)**: `BLAQ Water | Brand Growth & Content Operations`
  - **Verbatim Narrative (`Manrope`)**:
    - *“During my internship at BLAQ Water, I worked across brand growth, content operations and digital marketing for Instagram and LinkedIn.”*
    - *“My work involved translating product positioning into social media content, developing creative ideas, working on carousels and designs, and supporting the content publishing process.”*
    - *“I contributed to a consistent publishing workflow, with more than ten posts and reels going out each month.”*
    - *“This section is a showcase of the creative work I contributed to and the process behind it.”*

- **2. Featured Campaign (`BEYOND THE BOTTLE — MYTH-BUSTING SERIES`)**:
  - Displays `/assets/blaq-water/carousel/slide-01.jpg` through `slide-05.jpg` with `object-fit: contain` to preserve original dimensions and quality.
  - Includes Previous/Next buttons, direct slide indicators (`01/05` through `05/05`), campaign caption, and click-on-slide to open a full-screen lightbox view with keyboard navigation.

- **3. Instagram Reel Showcase (`IN MOTION — INSTAGRAM REEL SHOWCASE`)**:
  - Dedicated vertical `9:16` video showcase separate from the static creative gallery.
  - Loads `/assets/blaq-water/instagram-reels/reel-01.mp4` (and automatically applies `/assets/blaq-water/instagram-reels/reel-01-poster.jpg` as `poster` if supplied, or falls back to a clean external Instagram link if only a URL is provided).
  - The `PLAY REEL` button and native `<video>` controls operate the exact same `<video>` element, never autoplaying with sound, and pausing any active flight-log or intro audio when played.
  - Editable side-by-side briefing fields (`Content objective`, `My role in the reel`, `Editing or creative contribution`, `Intended audience`) displaying only confirmed details.

- **4. Instagram Creative Archive (Dynamic 3–5 Files, `object-contain`)**:
  - Probes candidate slots in `/assets/blaq-water/instagram-creatives/` (`ig-01.jpg` through `ig-05.jpg`) and renders only the actual loaded files so there are never empty cards or a rigid 4-image requirement.
  - Uses `object-fit: contain` on both grid previews and the full-screen lightbox.

- **5. LinkedIn Work (Dynamic Samples, Auto-Hidden if Empty)**:
  - Probes candidate slots in `/assets/blaq-water/linkedin/` (`li-01.jpg` through `li-05.jpg`) and renders a distinct editorial spread with `object-fit: contain`, short caption, confirmed purpose, and full-screen view.
  - Automatically hides the entire LinkedIn section in production if no samples are present.

- **6. The Content Process (Auto-Hidden if Empty)**:
  - Checks `/assets/blaq-water/process/content-calendar.jpg` and `/assets/blaq-water/process/publishing-tracker.jpg`.
  - Renders only when actual files are supplied; hidden in production when unavailable.

- **7. The Creative Decision (Hidden in Production Until Supplied)**:
  - Structured with `CONTEXT`, `THE DECISION`, `THE REASON`, and `INTENDED RESPONSE` placeholders in `portfolioData.ts` (`isSupplied: false` until you fill in your real example).
  - Hidden in production until `isSupplied` is set to `true` or non-placeholder copy is provided; visible in development mode as a clear editable template.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Runtime Asset Discovery for Dynamic Galleries**
  - *Chosen Approach*: Each gallery item in `/assets/blaq-water/instagram-creatives/`, `/assets/blaq-water/linkedin/`, and `/assets/blaq-water/process/` verifies file availability so the UI dynamically adapts to the exact number of files you drop in (e.g., 3, 4, or 5 Instagram creatives; 0 or more LinkedIn/process items) without rendering empty frames.
  - *Why*: Eliminates hardcoded slot counts and ensures only genuine supplied work is shown to recruiters.

- **Decision 2: Unified Audio/Video Coordinator Integration**
  - *Chosen Approach*: When the `<video>` element in `IN MOTION — INSTAGRAM REEL SHOWCASE` fires `onPlay` (whether triggered via the `PLAY REEL` button or the native video controls), it calls `requestPlayback('blaq-reel-01')` on `AudioCoordinatorContext`, synchronously pausing `intro.mp3` or any playing flight log. Conversely, if an audio log is started while the reel is playing, the reel automatically pauses.
  - *Why*: Guarantees clean single-stream media playback across the entire portfolio.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Component & Asset Flow Diagram**:
```
┌─────────────────────────────────────────────────────────────────────────────┐
│                   GLOBAL AUDIO / MEDIA COORDINATOR                          │
│     Synchronizes intro.mp3, LOG 001–005, and BLAQ Reel (<video> ref)        │
└──────────────────────────────────────┬──────────────────────────────────────┘
                                       │
                                       ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│              THE BRAND ENGINE (src/components/BrandEngineBlaq.tsx)          │
├─────────────────────────────────────────────────────────────────────────────┤
│  01. Introduction (Verbatim 4-Paragraph Narrative)                          │
│  02. BEYOND THE BOTTLE — MYTH-BUSTING SERIES                                │
│      └─ /assets/blaq-water/carousel/slide-01.jpg .. slide-05.jpg            │
│      └─ 01/05..05/05 Indicators + Click-to-Fullscreen (object-contain)      │
│  03. IN MOTION — INSTAGRAM REEL SHOWCASE                                    │
│      └─ Single <video> ref: /assets/blaq-water/instagram-reels/reel-01.mp4  │
│      └─ Optional poster: /assets/blaq-water/instagram-reels/reel-01-poster  │
│      └─ Shared PLAY REEL button + 4-Field Confirmed Context Ledger          │
│  04. INSTAGRAM CREATIVE ARCHIVE                                             │
│      └─ Dynamic 3–5 items from /assets/blaq-water/instagram-creatives/      │
│      └─ object-contain + Fullscreen Lightbox (Zero Empty Slots)             │
│  05. LINKEDIN WORK                                                          │
│      └─ Dynamic items from /assets/blaq-water/linkedin/ (Hidden if 0)       │
│  06. THE CONTENT PROCESS                                                    │
│      └─ /assets/blaq-water/process/ (Hidden in Production if Unsupplied)    │
│  07. THE CREATIVE DECISION                                                  │
│      └─ CONTEXT · DECISION · REASON · INTENDED RESPONSE                     │
│      └─ Hidden in Production until actual example is supplied               │
└─────────────────────────────────────────────────────────────────────────────┘
```
