# MISSION NOT OVER — THE FLIGHT RECORDER

An aviation-inspired editorial portfolio and institutional flight recorder for Rishit Pathania, blending documentary storytelling with restrained technical precision to communicate execution capability, curiosity, and personal history to recruiters.

## User Review & Critical Decisions

> [!IMPORTANT]
> All 11 of your revision specifications have been integrated into this implementation plan. Click **Proceed** in the review panel to build the initial website shell and reusable component foundation.

- **Core Design Preserved**: Fixed top telemetry navigation, editorial dark-mode flight-log aesthetic (`#111614`, `#252F28`, `#E7E6D9`, `#A9AA9D`, `#C38A42`, `#778568`), `DM Serif Display` + `Inter` + `IBM Plex Mono` typography, embedded interactive media components, and beginner-friendly modular React architecture.
- **1. Black Box & Audio Coordination**: Dedicated `intro.mp3` player in *The Black Box* plus five individual MP3 players in *The Flight Recorder* (one per personal log). Global single-playback coordination guarantees only one recording plays at a time, with no autoplay, working Play/Pause/seek/duration/error states, transcripts visible by default, and resilient UI when audio files are missing.
- **2–4. The Operator (BLAQ Water, United Way, Government of Assam)**:
  - **BLAQ Water**: 5-slide myth-busting carousel, 3–5 Instagram creatives gallery, LinkedIn content gallery, optional content calendar & publishing tracker screenshots, and one authentic content-decision case study (zero invented research or metrics).
  - **United Way**: Photograph-led narrative and interactive gallery using genuine photographs and conservative captions describing only visible activity and confirmed involvement.
  - **Government of Assam**: Discreet institutional card (`GOVERNMENT OF ASSAM · Public Sector Engagement | Confidential — Further details of the engagement and specific contributions are confidential.`) replacing any locked/redacted notice.
- **5–8. Systems, Workflows & Case Proposals**:
  - **Wispr Flow — From Thought to Execution**: Full product-in-practice case study covering the problem, voice input workflow, before-and-after examples (actual Flow-generated text vs. manual corrections and final output), a 30–45s screen recording slot, and personal workflow reflection.
  - **ThesisOS**: Labelled `IN PROGRESS` with explicit separation between `WORKING`, `IN DEVELOPMENT`, and `PLANNED` features.
  - **Project Wingman**: Maintained strictly as a proposed personal AI Flight Deck concept, not a functioning software product.
  - **Case Studies (EP Biocomposites & FanCode)**: Uses original presentation decks, clearly identifies them as case proposals (without implying company implementation), and provides mobile-friendly PDF open/download fallbacks.
- **9–11. Media Management, 48-Hour Challenge & Responsiveness**:
  - Local assets load from `public/assets`. Development placeholders display only during development; empty optional media slots automatically hide in production.
  - Optional static **48-Hour Challenge** with three business scenarios and pre-written problem-solving responses (no paid AI APIs).
  - Fixed header offset (`scroll-margin-top`) prevents heading overlap; verified mobile layouts, keyboard focus indicators, `prefers-reduced-motion` support, and lazy-loaded media.

---

## 1. Overview & Core Concept

- **What It Does**: Establishes the complete single-page narrative shell and reusable media foundation for *Mission Not Over — The Flight Recorder*. Visitors move through seven structured sections—from *The Black Box* (`intro.mp3`) and *The Flight Recorder* (five personal audio logs) to *The Operator*, *The Mission Files*, *Wispr Flow — From Thought to Execution*, *Project Wingman*, and *The Next Mission* (including the static *48-Hour Challenge*).
- **Target Audience / Persona**: Recruiters, hiring managers, and founders evaluating Rishit Pathania's ability to structure problems, execute creative and analytical work, and adopt modern tools thoughtfully.
- **Key Value**: Delivers a high-trust documentary portfolio where every audio recording, transcript, creative asset, and presentation deck is verifiable and clearly framed without embellishment or fabricated metrics.

---

## 2. User Experience & Visual Design

- **Section-by-Section Experience & Specifications**:
  1. **THE BLACK BOX**:
     - Split editorial hero introducing the portfolio thesis and flight recorder index.
     - Dedicated `intro.mp3` audio player with Play/Pause, seek bar, duration readout, default-visible transcript, and clean fallback state if `intro.mp3` has not yet been placed.
  2. **THE FLIGHT RECORDER (Five Personal Logs)**:
     - Five structured personal log entries, each equipped with its own independent MP3 player and **visible-by-default transcript**.
     - Connected to the global audio bus so starting any log or `intro.mp3` immediately pauses any other active recording.
  3. **THE OPERATOR**:
     - **BLAQ Water**:
       - Featured 5-slide myth-busting interactive carousel.
       - Gallery of 3–5 actual Instagram creatives with lightbox view.
       - LinkedIn content gallery with lightbox view.
       - Optional actual content calendar and publishing tracker screenshot slots (rendered as guided placeholders in development; automatically hidden in production if left empty).
       - One authentic content-decision case study block (no invented competitor research, performance metrics, or deliverables).
     - **United Way**:
       - Photograph-led narrative and interactive gallery with captions strictly describing visible activity and confirmed involvement—never inferring responsibilities from photos alone.
     - **Government of Assam**:
       - Discreet card displaying only:
         - `GOVERNMENT OF ASSAM`
         - `Public Sector Engagement | Confidential`
         - `Further details of the engagement and specific contributions are confidential.`
       - No locked/redacted graphic gimmicks, case study details, figures, or internal photos.
  4. **THE MISSION FILES**:
     - **ThesisOS (`IN PROGRESS`)**: Clearly distinguishes `WORKING`, `IN DEVELOPMENT`, and `PLANNED` features in a structured 3-column status matrix.
     - **EP Biocomposites & FanCode**: Clearly labelled as case proposals based on original presentation decks (never implying company implementation), equipped with desktop preview and mobile-safe **Open PDF** / **Download PDF** fallback buttons.
  5. **WISPR FLOW — FROM THOUGHT TO EXECUTION**:
     - Full product-in-practice case study structured into:
       1. *The Problem I Wanted to Solve*
       2. *How I Use Voice Input*
       3. *Actual Before-and-After Examples* (comparing actual Flow-generated text against personal corrections and final output)
       4. *30–45-Second Screen Recording* (dedicated video player slot with graceful missing-file handling)
       5. *Workflow Reflection* (authentic reflection without invented evidence or quantified time-saving claims)
  6. **PROJECT WINGMAN**:
     - Framed explicitly as a **proposed personal AI Flight Deck** architectural concept—not a functioning software product.
  7. **THE NEXT MISSION & 48-HOUR CHALLENGE**:
     - **Static 48-Hour Challenge**: Interactive 3-scenario selector where visitors switch between three business scenarios to inspect pre-written problem-solving responses (100% static, zero paid AI APIs).
     - Closing work philosophy and direct contact links.

- **Visual Identity & Theme**:
  - *Palette*: Charcoal (`#111614`), Deep Olive (`#252F28`), Warm Ivory (`#E7E6D9`), Muted Stone (`#A9AA9D`), Amber (`#C38A42`), and Muted Green (`#778568`).
  - *Typography*: `DM Serif Display` for editorial headlines, `Inter` for readable body prose, and `IBM Plex Mono` (`tabular-nums`) for technical labels and timestamps.
  - *Responsiveness & Accessibility*: Every section includes `scroll-margin-top` (`scroll-mt-24`) so fixed top navigation links never overlap section headings; full keyboard accessibility (`focus-visible` outlines in `#C38A42`); `prefers-reduced-motion` compliance; and native image lazy loading (`loading="lazy"`).

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Coordinated Single-Playback Audio Architecture**
  - *Chosen Approach*: A centralized React Audio Context tracks the single currently playing track ID across `intro.mp3` and the five personal logs. Triggering play on any track automatically pauses all others, while transcripts remain expanded by default for immediate scanning.
  - *Why*: Guarantees clean audio ergonomics and accessibility for recruiters who prefer reading transcripts or sampling multiple recordings quickly.

- **Decision 2: Development-Only Placeholders vs. Production Auto-Hide**
  - *Chosen Approach*: Media components load local files from `public/assets`. When a file is not yet present, development mode displays a clean technical placeholder showing the exact target path in `public/assets/...`; in production builds, empty optional media slots automatically hide and missing required media degrades gracefully without broken icons.
  - *Why*: Gives you a clear blueprint of where to drop your files while ensuring zero broken UI in production.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

- **Architecture & Component Diagram**:
```
┌────────────────────────────────────────────────────────────────────────────┐
│                       PORTFOLIO APPLICATION SHELL                          │
│     Fixed Top Telemetry Bar  ·  Mobile Drawer  ·  Global Audio Context     │
└─────────────────────────────────────┬──────────────────────────────────────┘
                                      │
          ┌───────────────────────────┼───────────────────────────┐
          ▼                           ▼                           ▼
┌──────────────────────┐   ┌──────────────────────┐   ┌──────────────────────┐
│  NARRATIVE SECTIONS  │   │  REUSABLE MEDIA KIT  │   │ CENTRAL STATIC DATA  │
│                      │   │                      │   │                      │
│ 01 The Black Box     │──▶│ • AudioPlayerCard(x6)│◀──│ • intro.mp3 + 5 Logs │
│ 02 Flight Recorder   │──▶│   (Default Transcript│   │ • BLAQ Water Suite   │
│ 03 The Operator      │──▶│    + Single-Play Bus)│   │ • United Way Gallery │
│    ├─ BLAQ Water     │──▶│ • Carousel5Slide     │◀──│ • Assam Discreet Card│
│    ├─ United Way     │──▶│ • LightboxGallery    │◀──│ • ThesisOS 3-Tier    │
│    └─ Govt of Assam  │──▶│ • OptionalMediaSlot  │◀──│ • EP Bio & FanCode   │
│ 04 The Mission Files │──▶│ • DiscreetAssamCard  │◀──│ • Wispr Case Study   │
│ 05 Wispr Flow        │──▶│ • PdfDeckViewer      │◀──│ • Wingman Proposal   │
│ 06 Project Wingman   │──▶│   (Mobile Fallbacks) │   │ • 48-Hr Scenarios (3)│
│ 07 The Next Mission  │──▶│ • ScreenRecordPlayer │   └──────────────────────┘
│    + 48-Hr Challenge │──▶│ • ChallengeTabs (x3) │
└──────────────────────┘   └──────────────────────┘
```

- **Data Model & State**:
  - **Audio Context (`activeTrackId`)**: Coordinates playback across `intro` and `log-1`..`log-5`. Each player manages `isPlaying`, `currentTime`, `duration`, `audioError` (graceful missing-file state), and `showTranscript` (initialized to `true`).
  - **Carousel & Lightbox State**: Independent slide index for the 5-slide BLAQ Water myth-busting carousel, and modal lightbox state (`activeImage`, keyboard `Escape`/`ArrowLeft`/`ArrowRight`) for Instagram, LinkedIn, and United Way photo galleries.
  - **Optional Media Guard**: Evaluates asset presence and `import.meta.env.DEV` so optional slots (such as BLAQ Water content calendar and tracker screenshots) render guided placement cards in development and hide cleanly when empty in production.
  - **48-Hour Challenge State**: Tracks `activeScenarioId` (`scenario-1` | `scenario-2` | `scenario-3`) to render static, pre-written problem-solving frameworks with zero external API calls.
