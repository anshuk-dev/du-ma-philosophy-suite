# Execution Roadmap & Live Progress Tracker

**Rule of Parallel Visibility:** After each completed phase, commit cleanly, push to `https://github.com/anshuk-dev/du-ma-philosophy-suite`, and verify the live GitHub Pages deployment (`https://anshuk-dev.github.io/du-ma-philosophy-suite/`) so the website reflects real-time progress at every milestone.

---

## Phase Overview

| Phase | Milestone | Deliverables | Status |
|---|---|---|---|
| **Phase 0A** | **Plan, Guideline & Roadmap** | `MASTER_PLAN.md`, `CONTENT_GUIDELINES.md`, `ROADMAP.md`, `PRODUCT.md` | ✅ Complete |
| **Phase 0B** | **PDF-to-Markdown Conversion** | Lossless raw MD dumps of all 5 official DU PDFs + Semester-wise MD (`Sem I–IV` + `CBCS Crosswalk`) + individual course MDs + `syllabus_catalog.json` | ✅ Complete |
| **Phase 0C** | **Studio App Scaffold & Live Deployment** | Vite + React + TypeScript Mastery Studio (`Titanium / Obsidian / Vellum`, Semester/Paper/Unit browser, Syllabus MD viewer, Interactive Layered Study + MCQ + Matching + Short/Med/Long Q&A engine), GitHub repo creation & initial live GitHub Pages URL | ✅ Complete |
| **Phase 1** | **Semester I Core Suites (`DSC 1–3`)** | Full 5-layer depth + MCQs + Matching Columns + Short/Med/Long Q&As for `DSC 1` Classical Indian (Tattva Mīmāṃsā), `DSC 2` Greek Philosophy, `DSC 3` Logic → **Push & Live Deploy** | ✅ Complete |
| **Phase 2** | **Semester II Core Suites (`DSC 4–6`)** | Full 5-layer depth + assessments for `DSC 4` Classical Indian (Pramāṇa Śāstra), `DSC 5` Modern Western Philosophy, `DSC 6` Ethics → **Push & Live Deploy** | ✅ Complete |
| **Phase 3** | **Semester III Core Suites (`DSC 7–8`)** | Full 5-layer depth + assessments for `DSC 7` Analytic Philosophy, `DSC 8` Continental Philosophy → **Push & Live Deploy** | ✅ Complete |
| **Phase 4** | **Semester IV Core Suites (`DSC 9–10`)** | Full 5-layer depth + assessments for `DSC 9` Critical Readings of Western Philosophy, `DSC 10` Contemporary Debates in Indian Philosophy → **Push & Live Deploy** | ✅ Complete |
| **Phase 5A** | **Sem I & II Optional Suites (`DSE 1–23`, `GE 1–8`, `SBC 1–7`)** | Batch-by-batch authoring & live deployment of all Semester I & II electives *(Batch 7A live: All 16 Sem I courses + Sem II DSC 4–6, DSE 8–23 & GE 3–8 = 45 suites live)* → **Push per batch** | 🔄 In Progress |
| **Phase 5B** | **Sem III Optional Suites (`DSE 24–45`, `GE 9–10`, `SBC 8–9`)** | Batch-by-batch authoring & live deployment of all Semester III electives (Research Methods, Indian Logic/Language/Ambedkar/Materialism/Meditation, Consciousness/Enactivism/Hermeneutics/Metaethics/Virtue Epistemology/Postmodernism, Biology/Dignity/Disability/Meaning/Religion/Env/Tech/Public Life) → **Push per batch** | ⏳ Pending |
| **Phase 5C** | **Sem IV Optional Suites (`DSE 46–71`, `GE 11`, `SBC 10–11`)** | Batch-by-batch authoring & live deployment of all Semester IV electives (Buddhism Self/Ethics, Śaṃkara, Kashmir Śaivism, Patañjali Yoga, Continental Debates, Technology, Praxis, Political Indian, Posthumanism, Wittgenstein, Modularity, Language/Thought, Biology, Action, Science, Ecology, Names/Descriptions, De Re/De Dicto/De Se, Conditionals, Music, Cinema, Disability, Governance, Counselling, Psychology, AI Ethics, Dialogue, Teaching) → **Push per batch** | ⏳ Pending |
| **Phase 6** | **CBCS Crosswalk Audit & Studio Polish** | Verify 100% alignment with CBCS `PHIL 101–446`, run full validation + UI screenshot audit + build checks, finalize `DESIGN.md` & `Verification_Audit_Log.md` → **Final Live Release** | ⏳ Pending |

---

## Parallel Batch Rhythm for Electives (Phases 5A–5C)

To keep quality consistently doctoral-grade without rushing:
- Each batch covers **4–6 thematically grouped elective papers** at full depth (5-layer concepts + readings breakdown + MCQs + Matching Columns + Short/Med/Long Q&As).
- After every batch:
  1. Write/update Markdown files in `02_STUDY_SUITES/sem_<N>/`
  2. Compile/update TypeScript suite modules in `src/data/suites/`
  3. Run `npm run validate && npm run build`
  4. Commit & push to `main` so GitHub Actions updates `https://anshuk-dev.github.io/du-ma-philosophy-suite/` within ~60 seconds.
