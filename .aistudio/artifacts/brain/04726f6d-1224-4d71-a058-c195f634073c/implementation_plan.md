# Connect Five United Way Internship Photographs — UNITED WAY — BEYOND THE SPREADSHEET

This plan updates only the **UNITED WAY — BEYOND THE SPREADSHEET** subsection inside **03. THE OPERATOR** to connect your five uploaded internship photographs from `public/assets/photos/united-way/` without altering BLAQ Water, the Black Box, or the Flight Recorder.

## User Review & Critical Decisions

> [!IMPORTANT]
> All five uploaded files in `public/assets/photos/united-way/` have been verified on disk (`united-way-01.jpg` `672×504`, `united-way-02.jpg` `672×896` portrait, `united-way-03.jpg` `672×504`, `united-way-04.jpg` `672×504`, and `united-way-05.png` `722×517`).

- **Confirmed Decision 1 — Exact Asset Paths & Mixed Extensions (`.jpg` + `.png`)**:
  - `/assets/photos/united-way/united-way-01.jpg`
  - `/assets/photos/united-way/united-way-02.jpg`
  - `/assets/photos/united-way/united-way-03.jpg`
  - `/assets/photos/united-way/united-way-04.jpg`
  - `/assets/photos/united-way/united-way-05.png`
- **Confirmed Decision 2 — Uncropped Proportions (`object-fit: contain`)**:
  - Because the set combines landscape (`672×504`, `722×517`) and portrait (`672×896`) photographs, every gallery card and fullscreen view uses `object-fit: contain` so faces and details are never cropped.
- **Confirmed Decision 3 — Zero Generated Captions or Inferred Responsibilities**:
  - Removes all placeholder captions and inferred descriptions. Photographs are indexed cleanly (`PHOTOGRAPH 01 / 05` through `PHOTOGRAPH 05 / 05`) without inventing activities, responsibilities, or project outcomes.
- **Confirmed Decision 4 — Interactive Gallery with Previous/Next Navigation & Fullscreen Lightbox**:
  - Provides an interactive editorial stage with **Previous** / **Next** controls, direct thumbnail/frame selectors (`01/05`–`05/05`), a responsive 5-photograph contact sheet grid below, and a fullscreen lightbox viewer with keyboard (`←` / `→` / `Esc`) and button navigation.

---

## 1. Overview & Core Concept

- **What It Does**: Connects all five actual United Way internship photographs into the **UNITED WAY — BEYOND THE SPREADSHEET** subsection with uncropped proportions, inline and fullscreen Prev/Next navigation, and responsive mobile presentation.
- **Target Audience / Persona**: Recruiters and hiring managers reviewing Rishit Pathania's field and internship experience.
- **Key Value**: Presents authentic visual documentation from the United Way internship with zero cropping and zero fabricated commentary.

---

## 2. User Experience & Visual Design

- **Key User Flows**:
  1. **Section Header**: Displays `OPERATOR FILE 03.B` and the heading **`UNITED WAY — BEYOND THE SPREADSHEET`**.
  2. **Interactive Gallery & Contact Sheet**:
     - Visitors can step through all five photographs using **Previous** and **Next** controls or click any of the five uncropped gallery cards directly.
     - Clicking any photograph or the **Fullscreen View** button opens the high-resolution fullscreen modal with **Prev** / **Next** controls and keyboard navigation.
- **Visual Identity & Theme**:
  - Preserves the exact portfolio palette (`#111614` Charcoal, `#252F28` Deep Olive, `#E7E6D9` Warm Ivory, `#A9AA9D` Muted Stone, `#C38A42` Amber, `#778568` Muted Green) and typography (`Instrument Serif`, `Manrope`, `IBM Plex Mono`).

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Uncropped `object-contain` Framing in Both Grid and Lightbox**
  - *Chosen Approach*: Replace `object-cover` cropping in `PhotoGallery.tsx` with `object-contain` inside a dark charcoal (`#111614`) frame, paired with inline **Previous** / **Next** navigation and a fullscreen viewer.
  - *Why*: Ensures portrait (`united-way-02.jpg`) and landscape (`united-way-01.jpg`, `03.jpg`, `04.jpg`, `05.png`) photographs display their complete frame without cutting off faces or edges.
- **Decision 2: Captionless Archival Indexing**
  - *Chosen Approach*: Omit descriptive captions when `caption` is empty, displaying only clean frame numbers (`01 / 05`..`05 / 05`).
  - *Why*: Strictly honors Requirement 6 & 7 ("Do not generate captions or infer activities from the photographs. Do not invent my responsibilities or project outcomes.").

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

```
┌────────────────────────────────────────────────────────────────────────────┐
│             03.B UNITED WAY — BEYOND THE SPREADSHEET                       │
├────────────────────────────────────────────────────────────────────────────┤
│ • Heading: UNITED WAY — BEYOND THE SPREADSHEET                             │
│ • Assets Connected (/assets/photos/united-way/):                           │
│   ├─ united-way-01.jpg (672×504 JPEG)                                      │
│   ├─ united-way-02.jpg (672×896 JPEG)                                      │
│   ├─ united-way-03.jpg (672×504 JPEG)                                      │
│   ├─ united-way-04.jpg (672×504 JPEG)                                      │
│   └─ united-way-05.png (722×517 PNG)                                       │
│ • Controls:                                                                │
│   ├─ Inline Previous / Next Navigation + 01/05..05/05 Frame Indicators     │
│   ├─ Responsive 5-Photo Uncropped Editorial Grid (object-fit: contain)     │
│   └─ Fullscreen Lightbox Modal with Prev/Next & Keyboard Shortcuts         │
└────────────────────────────────────────────────────────────────────────────┘
```
