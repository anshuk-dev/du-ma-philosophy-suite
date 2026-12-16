# DU M.A. Philosophy — Complete 4-Semester Mastery Suite & Question Studio

Comprehensive, primary-source-grounded study & examination workbench for the **Department of Philosophy, University of Delhi** M.A. Philosophy curriculum (**NEP / PGCF 2025–2026** across all 4 semesters, with complete **CBCS 2018–19 `PHIL 101–446` crosswalk**).

## Live Public Website (Auto-Updated Per Phase)

- **Live Web App:** https://anshuk-dev.github.io/du-ma-philosophy-suite/
- **GitHub Repository:** https://github.com/anshuk-dev/du-ma-philosophy-suite

---

## Everything in One Place

| Folder / Entry | Purpose |
|---|---|
| `00_SOURCE_PDFS/` | Official University of Delhi `du.ac.in` syllabus PDFs (NEP 2025 Sem I–II, EC-1282 2026 Sem III & IV, Appendix-19 Structure, CBCS 2018–19 Brochure) |
| `00_SYLLABUS_PDF_TO_MD/` | Lossless page-by-page raw Markdown dumps (`raw/`), Semester syllabus indexes (`semesters/`), 103 individual course MDs (`courses/sem_1..4/`), & `syllabus_catalog.json` |
| `01_PLAN_GUIDELINE_ROADMAP/` | `MASTER_PLAN.md`, `CONTENT_GUIDELINES.md`, `ROADMAP.md`, & `Verification_Audit_Log.md` |
| `02_STUDY_SUITES/` | Deep unit-wise Markdown study guides (`sem_1/`–`sem_4/`, **103/103 complete**) mirroring the interactive studio |
| `src/` | Interactive Vite + React + TypeScript Mastery Studio (`Titanium`, `Obsidian`, & `Vellum` themes; spec in `DESIGN.md`) |
| `scripts/` | Deterministic PDF→MD parser (`convert_pdfs_to_md.py`), MD compiler (`export_suites_to_md.mjs`), & validator (`validate-suites.mjs`) |

---

## Official Curriculum Scope (103 / 103 Courses Complete)

- **Semester I (16/16 Papers):** `DSC 1` Classical Indian Philosophy: Tattva Mīmāṃsā · `DSC 2` Greek Philosophy · `DSC 3` Logic · `DSE 1–7` · `GE 1–2` · `SBC 1–4`
- **Semester II (28/28 Papers):** `DSC 4` Classical Indian Philosophy: Pramāṇa Śāstra · `DSC 5` Modern Western Philosophy · `DSC 6` Ethics · `DSE 8–23` · `GE 3–8` · `SBC 5–7`
- **Semester III (28/28 Papers):** `DSC 7` Analytic Philosophy · `DSC 8` Continental Philosophy · `DSE 24–45` · `GE 9–10` · `SBC 8–9`
- **Semester IV (31/31 Papers):** `DSC 9` Critical Readings of Western Philosophy · `DSC 10` Contemporary Debates in Indian Philosophy · `DSE 46–71` · `GE 11` · `SBC 10–11`

> **Release Telemetry (103 Suites · 391 Units):** `1,233` five-layer concepts · `782` primary-text argument reconstructions · `1,603` technical lexicon entries · `2,060` balanced MCQs (`515 A / 515 B / 515 C / 515 D`) · `391` matching sets (`1,918` pairs) · `822` Short/Medium/Long written Q&As. See [Verification_Audit_Log.md](01_PLAN_GUIDELINE_ROADMAP/Verification_Audit_Log.md) & [DESIGN.md](DESIGN.md).

---

## Pedagogical & Assessment Architecture

1. **What Is This Philosophy? & 4-Stage Mastery Ladder:** Basic → Intermediate → Advanced → Expert.
2. **5-Layer Concept Depth per Unit:** *Layer 1: What Is It?* → *Layer 2: Why It Matters & Intuitive Analogy* → *Layer 3: Deep Operational Mechanism* → *Layer 4: Dialectical Objections & Replies* → *Layer 5: Expert Frontier & Exam Trap Shield*.
3. **Primary-Text Argument Reconstructions & Technical Lexicon:** Formal premise chains + IAST Sanskrit/Pāli/Greek/German vocabulary.
4. **Interactive Assessment Formats:**
   - **MCQs (Conceptual, Assertion–Reason, Multi-Statement, Formal Logic, Primary Text)** with 4-way per-distractor diagnosis
   - **Interactive Match-the-Following Columns (List I ↔ List II)** with shuffling, scoring, and pair-by-pair rationales
   - **Short (5-Mark), Medium (10-Mark), and Long Essay (20-Mark)** model answers with Self-Test reveal mode and DU examiner notes.

---

## Local Verification

```bash
npm install
npm run validate
npm run build
```
