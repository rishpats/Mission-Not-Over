# Connect Two Original Case Competition Presentations — 04. THE MISSION FILES

This plan updates the case-study showcase subsection of **04. THE MISSION FILES** to connect your two original case competition presentation decks (`/assets/case-decks/ep-biocomposites.pdf` and `/assets/case-decks/fancode.pdf`) as two separate, full-width editorial showcases while leaving the Black Box, Flight Recorder, BLAQ Water, United Way, and ThesisOS sections untouched.

## User Review & Critical Decisions

> [!IMPORTANT]
> `public/assets/case-decks/ep-biocomposites.pdf` (`9.3 MB`, 14 pages, PDF v1.4) is verified on disk right now. `public/assets/case-decks/fancode.pdf` is wired to the exact same showcase architecture and will automatically activate its embedded PDF preview as soon as uploaded into `public/assets/case-decks/fancode.pdf`.

- **Confirmed Decision 1 — Exact Asset Paths & Official Showcase Titles**:
  - **Showcase 01 — EP Biocomposites**:
    - Title: **`THE BUSINESS UNDER THE NUMBERS`**
    - Asset path: `/assets/case-decks/ep-biocomposites.pdf` (`ep-biocomposites.pdf` download filename)
  - **Showcase 02 — FanCode**:
    - Title: **`TURNING VIEWERS INTO FANS`**
    - Asset path: `/assets/case-decks/fancode.pdf` (`fancode.pdf` download filename)
- **Confirmed Decision 2 — Two Separate Full-Width Editorial Showcases with Embedded PDF Preview**:
  - Each case study is presented in its own dedicated editorial showcase card containing:
    1. Organization kicker (`EP BIOCOMPOSITES` / `FANCODE`), official showcase title (`THE BUSINESS UNDER THE NUMBERS` / `TURNING VIEWERS INTO FANS`), and an explicit **Case Competition Proposal Disclaimer** distinguishing student competition recommendations from actual company adoption or implementation.
    2. Concise, conservative case overview and an editable contribution note in `src/data/portfolioData.ts` with zero invented market data, financial outcomes, or unverified roles.
    3. Primary action bar with **`OPEN ORIGINAL DECK`** (opens the original PDF in a new tab), **`DOWNLOAD PDF`** (direct file download), and a collapse/expand toggle for the embedded viewer.
    4. Responsive embedded `<object type="application/pdf">` / `<iframe>` PDF preview (preserving the original slides untouched) paired with a dedicated mobile/tablet fallback banner for devices that do not render inline PDFs.

---

## 1. Overview & Core Concept

- **What It Does**: Connects the two original case competition presentation decks (`THE BUSINESS UNDER THE NUMBERS` for EP Biocomposites and `TURNING VIEWERS INTO FANS` for FanCode) into **04. THE MISSION FILES** with embedded responsive PDF viewers, direct open/download controls, and clear competition-proposal framing.
- **Target Audience / Persona**: Recruiters, strategy teams, and founders reviewing Rishit Pathania's analytical and product case competition work.
- **Key Value**: Allows visitors to read the original presentation slides directly inside the portfolio or open/download the untouched PDF files on any desktop or mobile device.

---

## 2. User Experience & Visual Design

- **Key User Flows**:
  1. **EP Biocomposites — `THE BUSINESS UNDER THE NUMBERS` (`/assets/case-decks/ep-biocomposites.pdf`)**:
     - Displays the case overview, explicit competition-recommendation notice, editable contribution field, **`OPEN ORIGINAL DECK`** button, **`DOWNLOAD PDF`** button, and an embedded responsive PDF preview of the 14-page deck.
  2. **FanCode — `TURNING VIEWERS INTO FANS` (`/assets/case-decks/fancode.pdf`)**:
     - Displays the case overview, explicit competition-recommendation notice, editable contribution field, **`OPEN ORIGINAL DECK`** button, **`DOWNLOAD PDF`** button, and an embedded responsive PDF preview (with a clean status check if `fancode.pdf` is still awaiting upload into `public/assets/case-decks/`).
- **Visual Identity & Theme**:
  - Preserves the portfolio palette (`#111614` Charcoal, `#252F28` Deep Olive, `#E7E6D9` Warm Ivory, `#A9AA9D` Muted Stone, `#C38A42` Amber, `#778568` Muted Green) and typography (`Instrument Serif` for titles, `Manrope` for copy/buttons, `IBM Plex Mono` for technical annotations).

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Runtime PDF Availability Verification (`verifyPdfAvailable`)**
  - *Chosen Approach*: Each showcase checks its PDF path (`/assets/case-decks/ep-biocomposites.pdf` and `/assets/case-decks/fancode.pdf`) via `HEAD` request (`res.ok` and `content-type` includes `application/pdf`). When verified, the embedded PDF viewer renders automatically on desktop with `OPEN ORIGINAL DECK` and `DOWNLOAD PDF` active; if a PDF file is not yet uploaded on disk, a clean non-broken status card is shown instead of an empty browser plugin frame.
  - *Why*: Ensures `ep-biocomposites.pdf` renders its embedded 14-page preview immediately while preventing a broken `<object>` frame if `fancode.pdf` is uploaded a moment later.
- **Decision 2: Strict Non-Implementation Framing**
  - *Chosen Approach*: Every showcase includes a prominent `CASE COMPETITION PROPOSAL · NOT COMPANY IMPLEMENTATION` notice and keeps contribution notes strictly editable and conservative.
  - *Why*: Honors Requirements 8, 9, and 10 without inventing market statistics, company outcomes, or unverified roles.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

```
┌────────────────────────────────────────────────────────────────────────────┐
│        04.B CASE COMPETITION PRESENTATIONS (THE MISSION FILES)             │
├────────────────────────────────────────────────────────────────────────────┤
│ Showcase 01: EP BIOCOMPOSITES                                              │
│ • Title: THE BUSINESS UNDER THE NUMBERS                                    │
│ • Path:  /assets/case-decks/ep-biocomposites.pdf (9.3 MB · Verified)       │
│ • Controls: OPEN ORIGINAL DECK | DOWNLOAD PDF | Embedded PDF Preview       │
│ • Framing: Case competition proposal — not actual company implementation   │
├────────────────────────────────────────────────────────────────────────────┤
│ Showcase 02: FANCODE                                                       │
│ • Title: TURNING VIEWERS INTO FANS                                         │
│ • Path:  /assets/case-decks/fancode.pdf                                    │
│ • Controls: OPEN ORIGINAL DECK | DOWNLOAD PDF | Embedded PDF Preview       │
│ • Framing: Case competition proposal — not actual company implementation   │
└────────────────────────────────────────────────────────────────────────────┘
```
