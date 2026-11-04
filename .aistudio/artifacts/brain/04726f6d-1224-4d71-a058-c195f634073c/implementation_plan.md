# Global Cinematic Soundtrack Plan — Conquest of Eternity (Pixabay)

## 1. Asset Verification & Relocation
We inspected the audio files in the project root and verified the exact distinction between the newly uploaded Pixabay stock track and the previous recording:
- **New Pixabay Track (`/site-soundtrack-pixabay.mp3`)**: `4,225,567` bytes (`256 kbps`, `44.1 kHz`, JntStereo MP3) — **Track:** *Conquest of Eternity* by *Music for Creators* (Pixabay).
- **Previous Commercial Recording (`/site-soundtrack.mp3` in project root)**: `8,056,522` bytes (`320 kbps` MP3).

**Planned File Operations:**
1. **Remove Old Commercial Recording**: Delete `/site-soundtrack.mp3` (`8,056,522` bytes) from the project root so the previous commercial soundtrack is completely excluded from the repository and public build.
2. **Relocate & Rename Pixabay Track**: Move `/site-soundtrack-pixabay.mp3` (`4,225,567` bytes) to `/public/assets/audio/site-soundtrack.mp3` (served at `/assets/audio/site-soundtrack.mp3`) without compression, conversion, or modification, leaving zero duplicate copies in the project root.
3. **Preserve Voice Recordings**: Keep `intro.mp3` and `log-001.mp3` through `log-005.mp3` in `/public/assets/audio/` completely untouched.
4. **License & Attribution Record**: Document the track title (*Conquest of Eternity*), creator (*Music for Creators*), source (*Pixabay*), and license (*Pixabay Content License — permitted for website background playback; standalone file redistribution prohibited*) in `/public/assets/README.md` and `SOUNDTRACK_DATA` in `/src/data/portfolioData.ts`.

---

## 2. Global `MISSION SOUNDTRACK` Console in `TopNav`
We will add a compact, aviation-grade `MISSION SOUNDTRACK` control (`src/components/MissionSoundtrackControl.tsx`) integrated into `src/components/TopNav.tsx`:
- **Header Trigger Button**:
  - Displays a subtle status LED, `MISSION SOUNDTRACK` label, and current state readout (`AMBIENT CHANNEL · OFF`, `AMBIENT CHANNEL · PLAYING`, or `AMBIENT CHANNEL · PAUSED`).
  - Uses charcoal `#121614` / `#181D1A` surfaces, `1px solid #2A312C` hairlines, `#9E9A90` muted labels, and `#C38A42` warm amber indicator when active.
- **Expandable Console Popover**:
  - Opens on click and closes cleanly on outside click or `Escape`.
  - **Enable / Disable Toggle**: Switches the ambient channel between `ENABLED` and `OFF`. Enabling starts playback at a subtle `14%` (`0.14`) default volume; disabling stops playback and resets to `AMBIENT CHANNEL · OFF`.
  - **Play / Pause Control**: Toggles playback of `/assets/audio/site-soundtrack.mp3` (`loop` enabled).
  - **Mute / Unmute & Volume Slider**: Continuous `0%–100%` range slider (default `14%`) and quick mute toggle, persisted in `sessionStorage` for the current browsing session.
  - **No Autoplay & No Standalone Download**: Never autoplays on page load; requires explicit visitor interaction and omits any file download links.
  - **Track & License Readout**: Compact footer inside the console popover crediting *Conquest of Eternity · Music for Creators (Pixabay Content License)*.

---

## 3. Audio & Video Priority Coordination (`AudioCoordinatorContext`)
Using the existing `AudioCoordinatorContext` (`activeTrackId`, `registerAudio`, `requestPlayback`, `stopPlayback`):
1. The soundtrack `<audio>` element registers under track ID `'mission-soundtrack'`.
2. When the visitor plays the soundtrack, it calls `requestPlayback('mission-soundtrack')`, which automatically pauses any active voice recording or video.
3. Whenever any primary spoken audio or video starts playing—including:
   - **Chapter 01 Black Box Intro Narration** (`'intro-briefing'`)
   - **Chapter 02 Flight Recorder Audio Logs** (`'log-001'` through `'log-005'`)
   - **Chapter 03 BLAQ Water Reels** (`'blaq-reel-01'` through `'blaq-reel-03'`)
   - **Chapter 04 & 06 Wispr Flow Videos** (`'wispr-video-ep-biocomposites'`, `'wispr-video-thesisos'`)
   `AudioCoordinatorContext` immediately pauses `'mission-soundtrack'` and transitions the soundtrack console status to `AMBIENT CHANNEL · PAUSED` while preserving the visitor's `ENABLED` state and volume setting (without unexpectedly auto-resuming after the spoken clip ends).
