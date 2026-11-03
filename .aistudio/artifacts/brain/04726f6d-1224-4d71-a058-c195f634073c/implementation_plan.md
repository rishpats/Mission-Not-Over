# ThesisOS Editorial Product Walkthrough — 04. THE MISSION FILES

This plan updates only the **ThesisOS — IN PROGRESS** subsection inside **04. THE MISSION FILES** to connect your five uploaded widescreen screenshots (`public/assets/thesisos/screenshots/thesisos-01.png` through `thesisos-05.png`) into an interactive editorial product walkthrough while leaving all other portfolio sections untouched.

## User Review & Critical Decisions

> [!IMPORTANT]
> All eight final refinements have been incorporated into this specification:

- **Confirmed Decision 1 — Preserved Five-Screenshot Walkthrough Order (`01` → `02` → `04` → `05` → `03`)**:
  1. **Step 01 (`/assets/thesisos/screenshots/thesisos-01.png` — `1535×723`)**: *Financial Analysis — Historical Financial Statements & Quality Diagnostics (Prototype View)*
  2. **Step 02 (`/assets/thesisos/screenshots/thesisos-02.png` — `1535×730`)**: *Valuation Lab — Operating Forecast & WACC / CAPM Assumptions (Prototype View)*
  3. **Step 03 (`/assets/thesisos/screenshots/thesisos-04.png` — `1535×722`)**: *Valuation Lab — Enterprise-to-Equity Bridge & DCF Sensitivity Matrix: TCS (Prototype View)*
  4. **Step 04 (`/assets/thesisos/screenshots/thesisos-05.png` — `1535×731`)**: *Valuation Lab — Multi-Company Coverage Switch: Infosys Limited (Prototype View)*
  5. **Step 05 (`/assets/thesisos/screenshots/thesisos-03.png` — `1535×732`)**: *Filings Intelligence — Traceable Evidence Retrieval Interface (Prototype View)*
- **Confirmed Decision 2 — Strict Verification Before `WORKING` Classification (`IN PROGRESS` Status)**:
  - Keeps **ThesisOS** visibly labelled **`IN PROGRESS`** throughout.
  - Does not classify a feature as `WORKING` merely because a screenshot exists; any capability that is currently a visual prototype or static/sample workflow is classified under **`IN DEVELOPMENT`**:
    - **01 · WORKING**: Multi-view application shell, sidebar navigation, company selector state (`TCS`, `INFY`), deterministic client-side slider/formula calculations for DCF sensitivity tables, and static historical dataset rendering.
    - **02 · IN DEVELOPMENT**: Interactive financial diagnostics, valuation lab scenario refinement, session-memory PDF filing ingestion, deterministic TF-IDF evidence retrieval prototype, forensic/provenance ledger verification, and structured `Research Memo` generation.
    - **03 · PLANNED**: Expanded NSE/BSE coverage universe beyond initial sample companies, automated exchange filing ingestion, and longitudinal peer multiple tracking.
- **Confirmed Decision 3 — Concise 5-Part Product-Development Narrative**:
  - Adds a structured product-development narrative covering:
    1. **The Problem I Wanted to Solve**: Equity research workflows for students and independent analysts are often split across scattered annual report PDFs, disconnected spreadsheets, and unverified summaries.
    2. **Why I Started Building ThesisOS**: To explore how historical financial diagnostics, transparent valuation assumptions, and traceable filing excerpts could live in a single structured workspace.
    3. **What I Have Implemented**: The terminal UI shell, multi-module navigation, sample company switching (`TCS`, `INFY`), historical financial chart views, and deterministic FCFF DCF sensitivity matrix calculations.
    4. **What I Am Developing**: Refining the Valuation Lab and Filings Intelligence prototype modules, session PDF parsing, provenance tracking, and the Research Memo synthesis workflow.
    5. **What I Plan to Build Next**: Broader company dataset support, deeper peer comparable benchmarking, and automated filing ingestion.
- **Confirmed Decision 4 — Prototype-Only Financial Figures Disclaimer**:
  - Clearly labels all financial figures, WACC/growth inputs, and implied fair-value outputs shown in the screenshots as illustrative prototype outputs from sample historical data—never as investment recommendations or financial advice.
- **Confirmed Decision 5 — Uncropped Proportions & Full Walkthrough Controls**:
  - Preserves original screenshot dimensions and aspect ratios (`1535×722`–`1535×732`) using `object-fit: contain` (no cropping).
  - Retains the 5-screen selector strip, **Previous** / **Next** navigation, and fullscreen lightbox viewer.

---

## 1. Overview & Core Concept

- **What It Does**: Upgrades the **ThesisOS — IN PROGRESS** subsection inside **04. THE MISSION FILES** with a 5-part product-development narrative, an uncropped 5-screenshot interactive walkthrough (`01` → `02` → `04` → `05` → `03`), a clear prototype-outputs disclaimer, and a conservative **Working / In Development / Planned** capability breakdown.
- **Target Audience / Persona**: Recruiters, founders, and hiring managers evaluating Rishit Pathania's product thinking, honesty, and hands-on prototyping.
- **Key Value**: Demonstrates tangible software building while maintaining strict candor about what is implemented versus what is still a prototype in development.

---

## 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Header & `IN PROGRESS` Badge**: Displays `SYSTEM BUILD · STATUS: IN PROGRESS`, **`ThesisOS — IN PROGRESS`**, and a prominent prototype disclaimer stating that displayed company numbers (`TCS`, `INFY`) belong strictly to the prototype environment and are not investment recommendations.
  2. **5-Part Product-Development Narrative**:
     - Clean editorial layout presenting: *The Problem I Wanted to Solve*, *Why I Started Building ThesisOS*, *What I Have Implemented*, *What I Am Developing*, and *What I Plan to Build Next*.
  3. **Interactive 5-Screen Product Walkthrough (`01` → `02` → `04` → `05` → `03`)**:
     - Featured widescreen stage (`object-fit: contain`) with **Previous** / **Next** controls, **Fullscreen View**, editable captions, and the 5-screen selector strip below.
  4. **Conservative 3-Column Capability Matrix (`01 · WORKING`, `02 · IN DEVELOPMENT`, `03 · PLANNED`)**:
     - Clearly separates verified baseline implementation from visual/functional prototypes currently in development and future roadmap items.
- **Visual Identity & Theme**:
  - Preserves the portfolio palette (`#111614` Charcoal, `#252F28` Deep Olive, `#E7E6D9` Warm Ivory, `#A9AA9D` Muted Stone, `#C38A42` Amber, `#778568` Muted Green) and typography (`Instrument Serif`, `Manrope`, `IBM Plex Mono`).

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Conservative `WORKING` vs. `IN DEVELOPMENT` Classification**
  - *Chosen Approach*: Classify the UI layout, navigation state, static historical chart rendering, and client-side DCF formula table as **Working**, while explicitly classifying the broader Valuation Lab workflows, Filings Intelligence PDF/TF-IDF retrieval screens, and Research Memo modules as **In Development (Prototype)**.
  - *Why*: Follows Requirement 2 ("Do not automatically classify a feature as WORKING merely because a screenshot exists. If it is only a visual prototype, classify it as IN DEVELOPMENT.").
- **Decision 2: Explicit Non-Advisory Prototype Attribution**
  - *Chosen Approach*: Include a visible technical annotation on both the walkthrough header and step captions clarifying that all displayed financial metrics and DCF fair-value figures are prototype test outputs, not investment recommendations.
  - *Why*: Prevents any misinterpretation of prototype screenshots showing real NSE/BSE company names (`TCS`, `Infosys`).

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

```
┌────────────────────────────────────────────────────────────────────────────┐
│               04.A THESISOS — IN PROGRESS (THE MISSION FILES)              │
├────────────────────────────────────────────────────────────────────────────┤
│ 1. Header, IN PROGRESS Status & Prototype Financial Disclaimer             │
├────────────────────────────────────────────────────────────────────────────┤
│ 2. 5-Part Product-Development Narrative                                    │
│    • The Problem I Wanted to Solve                                         │
│    • Why I Started Building ThesisOS                                       │
│    • What I Have Implemented                                               │
│    • What I Am Developing                                                  │
│    • What I Plan to Build Next                                             │
├────────────────────────────────────────────────────────────────────────────┤
│ 3. Interactive 5-Screen Walkthrough (Uncropped object-fit: contain)        │
│    ├─ Step 01: /assets/thesisos/screenshots/thesisos-01.png (1535×723)     │
│    ├─ Step 02: /assets/thesisos/screenshots/thesisos-02.png (1535×730)     │
│    ├─ Step 03: /assets/thesisos/screenshots/thesisos-04.png (1535×722)     │
│    ├─ Step 04: /assets/thesisos/screenshots/thesisos-05.png (1535×731)     │
│    └─ Step 05: /assets/thesisos/screenshots/thesisos-03.png (1535×732)     │
│    • Controls: Previous / Next, 5-Screen Selector Strip, Fullscreen Viewer │
├────────────────────────────────────────────────────────────────────────────┤
│ 4. Conservative Capability Matrix                                          │
│    ├─ 01 · WORKING (Implemented Baseline)                                  │
│    ├─ 02 · IN DEVELOPMENT (Active Prototype Modules)                       │
│    └─ 03 · PLANNED (Next Roadmap Steps)                                    │
└────────────────────────────────────────────────────────────────────────────┘
```
