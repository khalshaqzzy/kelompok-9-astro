# PRD: Malam Langit Semeru

Exhibition landing page for Kelompok 9's astrotourism feasibility study (AS3106 Astronomi dan Lingkungan × AS3107 Astrowisata, ITB, Semester 1 2026/2027).

- **Source of truth for content:** `materials/UAS Project Bersama Asling_Astrowis.pdf`
- **Status (2026-12-03):** v1 frontend complete. Lint and build are clean. Visual QA is done on mobile (390, 430) and desktop (1024, 1280×720, 1440, 1920). Nothing is committed yet.

---

## 1. Goal

Turn the written study into a single scrollable story that exhibition visitors open on their phones by scanning a QR code. Visitors should walk away knowing:

1. The sky over Ranu Kumbolo is still dark (SQM 21,47, Bortle 4), but artificial light is growing by 4,92% a year.
2. Without action, artificial light will overtake natural sky brightness around 2035.
3. The site has strong astrotourism appeal, but it is limited by access, guides and facilities.
4. Its feasibility score is 2,87 out of 5 (layak bersyarat). TWA Ruteng, the comparison site, scores 3,13 (layak).
5. What each stakeholder should do to protect the sky.

The page should leave an impression. It should feel crafted and calm, not like a template.

## 2. Audience and context

- **Primary:** exhibition visitors on mobile, mostly portrait, one-handed, possibly on slow venue Wi-Fi. They arrive through a QR code.
- **Secondary:** lecturers and examiners on desktop who will open the details (methodology, references, matrix basis).
- **Language:** Indonesian, natural and conversational, not stiff academic prose. Numbers use the Indonesian locale (`21,47`, `2.461`).
- **Excluded:** no exhibition date or venue on the site, because that comes through the QR context.

## 3. Scope

**In scope (v1)**
- Frontend only: a static export deployed to Vercel.
- Mobile-first, with full desktop support.
- Interactive explanations of the science (sky dome, satellite data, projection, matrix scenarios, lamp principles).
- All study numbers kept in one editable data file.
- Openly licensed photos, refined with AI, with full credits.

**Out of scope**
- Backend, CMS, analytics, i18n.
- Comments or a guestbook.
- Any real-time data.

## 4. Narrative and information architecture

The visual arc runs from **paper (dusk) to night and back to paper (dawn)**. The palette and the watercolour art come from the group's fern-and-flower painting.

| # | id | Theme | Section | Key content / interaction |
|---|----|-------|---------|---------------------------|
| 01 | `awal` | paper | Hero | Title "Malam / Langit / Semeru"; lead sentence with inline chips (2.461 mdpl, Bortle 4); CTAs to `#senja` and `#kelayakan`; watercolour bouquet reveal (the single orchestrated load moment) |
| 02 | `senja` | night | Mengapa langit gelap | 520svh sticky scroll story: a clip-path window opens and dusk crossfades to the Milky Way; ferns turn to silhouettes; 4 statistics (80%, 1 dari 3, 7–10%, Bosscha); closing line |
| 03 | `kawasan` | night | Dua kawasan | A decorative ImageGen "atlas plate" of Ranu Kumbolo at night (`deco.plate` and `deco.plateM`), drawn from real terrain and an OSM shoreline and rotated with south to the upper right. It has no labels or data, by owner request: there is no Java–Flores comparison visual. Two site cards follow, with a 3-cell stat strip (elevation, SQM, Bortle), notes and coordinates |
| 04 | `membaca` | night | Membaca langit | Definitions of SQM, Bortle and NELM; generated sky dome per Bortle class inside an atlas ring; one continuous dark-to-lamp Bortle track with markers for both sites. On mobile the dome comes before the definitions |
| 05 | `data` | night | Data satelit | Toggle between the two sites; SQM counter; ratio bar; responsive SQM timeline 2012–2025 (pixel-sized via ResizeObserver) with a 2012/2025/change strip; one wide card combining the all-sky dome (atlas ring, sky-view compass), narrative, list of skyglow sources and methodology disclosure |
| 06 | `warga` | night | Pengamatan warga | Global and Indonesia report counts beside the heading; two matching radar cards (13 observations around Bromo; none within 150 km of Ruteng) with stat strips; "Kesenjangan magnitudo" scale comparing citizen LM 2,7–3,3 with the expected 6,1–6,5; 4 reasons as always-open icon cards |
| 07 | `proyeksi` | night | Satu dekade lagi | Full-screen star field over hills; year slider 2012–2045 with play button; SQM, R and Bortle readouts; assumptions |
| 08 | `satwa` | night | Satwa malam | ALAN impacts (Sanders 2021); scene toggle between regional skyglow and local light; herbarium cards (macan tutul jawa, celepuk flores) |
| 09 | `potensi` | night | Daya tarik | Snap carousel of 5 attractions; altitude chart (galactic centre 69°, LMC 28°); operational constraints |
| 10 | `paket` | night | Paket wisata | "Paket Malam Langit Semeru" (2 hari 1 malam), 4-step journey; 200-dot quota grid; Bromo market (321.732) and target segments |
| 11 | `kelayakan` | paper | Kelayakan | Dawn band "Fajar di Ranupani"; 2 gauges (2,87 / 3,13); "Bagaimana jika…" scenario switches that recompute scores live (3,09 / 3,28); 12-criterion list with weights and dots; category legend |
| 12 | `mitigasi` | paper | Menjaga langit | Zoning rings (inti, penyangga, luar) with rules; lamp demo using the DarkSky & IES principles (Tudungi, Hangatkan, Redupkan, Pakai timer) and a "cahaya ke langit" meter; 4 support steps |
| 13 | `saran` | paper | Kesimpulan | 4 findings with key figures; stakeholder tabs (Pengelola, Pemerintah daerah, Masyarakat, Studi lanjutan); closing line |
| — | footer | night | Footer | Paper-to-night gradient band; title; team; disclosures for Metodologi, Sumber data, Keterbatasan, Daftar pustaka (52) and Kredit foto; "Kembali ke atas" |

**Navigation**
- **Desktop:** floating pill nav with an animated active pill.
- **Mobile:** brand at the top that fades on scroll; a bottom dock with a progress ring, the current section label and an "Isi" button. After the hero the dock collapses to a progress-ring circle at the left. It opens a table-of-contents sheet (drag from the header) with a "Take Quiz" link.
- The nav theme follows the `[data-theme]` of whatever is under it. The `theme-color` meta tag updates as you scroll.

## 5. Design system

**Taste baseline**
- weaveos.com: floating pill nav, warm panels, tight tracking.
- cal.com: inline chips in headlines, inset highlight shadows.
- family.co: sticky headings next to demos, spring micro-interactions.

These are a baseline only. The target is more polished than all three.

**Typography**
- Bricolage Grotesque (`--font-bricolage`) for display and UI: weight 500, tight tracking, wdth 88 for display.
- Newsreader (`--font-newsreader`) for prose.

**Colour tokens** (`src/app/globals.css`, `@theme`)
- **Paper:** paper `#e8ece3`, paper-2 `#dde3d5`, paper-3 `#f3f5ef`, ink `#1c2a22`, ink-2 `#3c4b42`, ink-muted `#5e6c62`
- **Painting:** fern `#1f6f9a`, fern-deep `#164f6f`, leaf `#7fa845`, leaf-deep `#557a28`, petal `#e68c74`, ochre `#d08a3c`, sun `#e8c547`
- **Night:** night `#0a1a22`, night-2 `#0f242e`, night-3 `#163240`, star `#e7f0ec`, star-2 `#b9cbc8`, night-muted `#8aa1a2`, sky `#7cc3dd`, moss `#a9cc6c`, lamp `#f0a456`. Lamp always means artificial light.

**Type classes:** `.t-display`, `.t-h2`, `.t-h3`, `.t-lead`, `.t-body`, `.t-small`, `.t-num`

**Surfaces and textures:** `.panel-paper`, `.panel-night`, `.grain`, `.wrap` (max 1200 px; gutter 20 px, or 40 px at ≥768 px)

**Night surfaces (tiered, inspired by cal.com and weaveos.com tokens)**
- `.panel-night`: the main card on the night background.
- `.tile-night`: a second, lighter surface inside a card, with a 1px inset ring and a top highlight.
- `.well-night`: a darker inset for charts, maps and radars.
- `.strip-night`: a divided stat strip (`.strip-stack` for vertical lists).
- `.t-caption`: 0.78rem, the smallest text size allowed on night sections.
- `.night-descent`: wraps Kawasan → Warga in `page.tsx`. The background darkens from `night` #0a1a22 to `night-deep` #050d12, and the Proyeksi top fade starts from `night-deep`.
- Radius scale on these sections: cards 24px, inner surfaces 16–18px, buttons and segments 12px, chips full.

**Custom variant:** `tall-desk` means ≥1280 px wide and ≥860 px tall. On those screens the hero bouquet is pinned to the bottom of the first screen; everywhere else it flows below the text.

**Rules (from the frontend-design skill)**
- No ALL-CAPS eyebrows.
- No meta strings joined with middle dots.
- No "→" appended to CTAs.
- No monospace data labels.
- Use numbering only for real sequences.
- Keep one orchestrated load moment.
- Respect `prefers-reduced-motion` everywhere: Lenis is disabled, scroll stories render statically, and canvases do not twinkle.

## 6. Technical requirements

**Stack**
- Next.js 15.5 App Router with `output: "export"`, `images.unoptimized` and `trailingSlash`.
- React 19, TypeScript, Tailwind v4.
- motion@12 (`motion/react`), lenis@1, clsx; package manager pnpm.

**Commands**
- `pnpm dev`
- `pnpm lint`
- `pnpm build`: the output goes to `out/`, which deploys to Vercel as static files.

**Structure**
- `src/app/`: `layout.tsx` (fonts, metadata, `lang="id"`), `page.tsx` (composes the sections), `globals.css`
- `src/sections/`: one file per section (see §4), plus `Footer.tsx`
- `src/components/`: `Nav`, `SmoothScroll` (Lenis exposed as `window.__lenis`, plus `scrollToId`), `StarField` (canvas), `Img` (fade-in, `srcMobile` through `<picture>`, hides itself on error), `ui` (spring presets, `Segmented`, `Disclosure`, `Kicker`, `Cite`)
- `src/lib/sky.ts`: sky maths and formatting
- `src/data/study.ts`: every study number and every list (single source)
- `src/data/site.ts`: group identity, member list, section list for the nav
- `src/data/references.ts`: the 52 references parsed from the PDF

**Performance**
- Canvases pause when off-screen and cap DPR at 2.
- Images load lazily except in the hero.
- First Load JS is about 201 kB.

## 7. Data and calculations (editable)

**Where things live**
- Everything lives in `src/data/study.ts`. When the matrix (`criteria`), scenarios or categories change, the gauges, categories, scenario results and criteria list all update automatically.
- `criteria` is typed `as const`, and `CriterionKey` is derived from it. Keep the keys stable.

**Sky formulas**
- m = −2,5·log10(B_total / 108000 cd/m²)
- B_natural = 171 µcd/m²
- B_artif 2025 = 108 µcd/m², growing 4,92% a year; the crossover is about 2034,6 ("sekitar 2035")
- NELM ≈ 7,93 − 5·log10(10^(4,316 − SQM/5) + 1)
- Bortle thresholds follow Light Pollution Map: 21,99 / 21,89 / 21,69 / 20,49 / 19,5 / 18,94 / 18,38 / 17,8

**Scores and categories**
- Score = Σ(weight × score) / 100.
- Categories: ≥4 Sangat layak; ≥3 Layak; ≥2 Layak bersyarat; otherwise Belum layak. Comparisons use a 1e-9 epsilon.

**Verified numbers** (checked with Python against the PDF)
- Ranu Kumbolo 2,87; Ruteng 3,13
- Scenarios: pemandu 2→4 plus fasilitas 2→3 gives 3,09; Ruteng cahaya 3→4 gives 3,28
- Projection: 2035 gives SQM 21,24 (R 1,02); 2045 gives SQM 20,94 (R 1,65)

**Group identity:** `src/data/site.ts`. Member names and NIMs are still placeholders.

## 8. Imagery and licensing

**Photo policy**
- Use only openly licensed sources (CC0, CC BY, CC BY-SA, Unsplash, Pexels).
- Refine them with AI image generation (Codex `gpt-6.2-sol` was used).
- Remove watermarks only from openly licensed sources. Never remove them from stock or non-open photos.
- Credits are required.

**Credits:** `public/images/credits.json` (file, title, author, source, license, modifications). It is rendered in the footer.

**Photos** (`public/images/`)
- `hero-dusk(-m).jpg` and `night-milkyway(-m).jpg` share one composition, so the crossfade between them is clean.
- `ruteng.jpg`, `ranupani.jpg`
- `card-galaksi.jpg`, `card-meteor.jpg`, `card-embun.jpg`, `card-kalender.jpg`
- `fauna-macan-tutul.png`, `fauna-celepuk.png`

**Watercolour art** (`public/images/art/`, all with alpha, AI-generated in the painting's palette)
- `bouquet-wide.png` (desktop)
- `bouquet-tall.png`, plus `bouquet-m.png` (its cropped mobile version)
- `fern-left.png`, `fern-right.png`, `flower-coral.png`, `flower-ochre.png`, `wash-teal.png`

**Generated visuals** (`public/images/gen/`, WebP, every file has an `-sm` twin for ≤ 767px)
- These replace the old CSS/SVG illustrations. Each interactive state is its own image and swaps with the `Crossfade` component.
- Paths are built in `src/data/assets.ts`. Change filenames only there.
- Prompts, calibration notes, the projection mask and per-year glow table live in `.agents/gen-notes/<folder>/`, kept out of `public/` so they are not deployed.
- `bortle/bortle-1…9`: the Membaca dome, one image per Bortle class.
- `peta/allsky-rk`, `peta/allsky-ruteng`: the all-sky skyglow diagrams. `peta/radar-bromo`, `peta/radar-ruteng`: terrain bases for the Globe at Night radar (Mapzen/SRTM, public domain). The SVG rings and points stay on top.
- `proyeksi/<year>`: one sky per year, 2012–2045 (34 frames, 2400×1500). All 34 are generated edits of one fully generated 2012 master with locked stars and foreground, so no photo credit is needed. The glow level per year is derived from R. The anchors 2012, 2023, 2034 and 2045 were generated first and the rest calibrated to match them. Every year change crossfades, including during play.
- `zonasi/zonasi-inti|penyangga|luar`: the zoning map with one zone highlighted.
- `satwa/satwa-regional|lokal`: the ALAN scene in its two states.
- `lampu/`: 10 lamp states. `lamp-s{shield}-w{warm}-d{dim}` gives 8, plus `lamp-off-s{shield}` for the timer.
- `deco/`: decoration for the night sections, loaded through `<Deco>` (`src/components/Deco.tsx`; hidden when a file is missing). The paths are `deco.*` in `assets.ts`.
  - Watercolour on dark: `wash-night-band` (section seams), `wash-night-warm` (behind the all-sky dome), `wash-night-blot` (behind the radars), `fern-night-left` and `fern-night-right` (gutters, desktop only), `flower-night`.
  - Star-atlas etching, drawn procedurally from real star coordinates: `atlas-crux`, `atlas-scorpius`, `atlas-ring` (around the sky domes), `atlas-grid` (behind the Kawasan header), `atlas-compass`.
  - `atlas-ring` uses sky-view orientation, with T (east) on the left. The T and B glyphs were swapped after generation. Notes are in `.agents/gen-notes/deco/`.
- `ranu-kumbolo-plate(-sm|-m).webp`: the Kawasan opener plate. Credits are in `credits.json`, and notes in `.agents/gen-notes/kawasan/plate.md`.

## 8a. Deployment (Vercel)

- **Build:** static export (`output: "export"`). Vercel detects Next.js and builds with `pnpm build`.
- **Configuration:**
  - `vercel.json` sets `framework: nextjs` and cache headers: `/images/*` for 1 week with stale-while-revalidate, `/_next/static/*` immutable.
  - Node 20.9 or later, through `engines` in `package.json`.
  - `metadataBase`, used for absolute Open Graph URLs, comes from `NEXT_PUBLIC_SITE_URL`. If that is unset, it falls back to `https://$VERCEL_PROJECT_PRODUCTION_URL`. Set `NEXT_PUBLIC_SITE_URL` if a custom domain is used.
  - Icon: `src/app/icon.svg`. Share card: `src/app/opengraph-image.jpg`, a composed 1200×630 card with the title and bouquet.
- **QR code:** generate it from the final production URL after the first deploy.

## 9. Acceptance criteria

- [x] Every section in §4 is implemented and composed in `page.tsx`.
- [x] `pnpm lint` and `pnpm build` are clean, and the static export is generated.
- [x] There is no horizontal overflow at 390 px, and no console errors.
- [x] Scenario switches reproduce 3,09 and 3,28; the projection slider reproduces the 2045 values.
- [x] The reduced-motion fallback works for the Senja scroll story, Lenis and the canvases.
- [x] All numbers come from `study.ts`; the references and credits are complete.
- [ ] Replace the placeholder member names and NIMs in `site.ts`.
- [ ] The group confirms the matrix scores. The report calls them proposed scores based on secondary data.
- [ ] Deploy to Vercel and generate the exhibition QR code.
- [ ] Test on real devices (iOS Safari, Android Chrome) over venue-like network conditions.

## 10. Open items / nice-to-have

- An OG share image and a custom favicon (currently the Next.js default `favicon.ico`).
- Optionally let the Potensi carousel bleed to the viewport edge on desktop.
- Optionally add a QR or "share" affordance in the footer.
