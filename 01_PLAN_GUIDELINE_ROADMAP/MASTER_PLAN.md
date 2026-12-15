# Master Plan — DU M.A. Philosophy Mastery Suite

**Project:** University of Delhi (Department of Philosophy) M.A. Philosophy Complete Study, Concept & Assessment Suite  
**Primary Syllabus:** DU M.A. Philosophy (2-Year Programme, NEP / PGCF effective July 2025 & EC-1282 dated 29.04.2026)  
**Secondary Crosswalk:** DU M.A. Philosophy CBCS Brochure (2018–19 onwards, `PHIL 101`–`PHIL 446`)  
**Repository:** `anshuk-dev/du-ma-philosophy-suite` (Public GitHub + GitHub Pages Live App)  
**Workspace:** `/Users/anshu_macmini/Downloads/Philosophy Question Bank`

---

## 1. Core Architectural Principle: Everything in One Place

This repository unifies **five interdependent layers** in a single, clean, version-controlled workspace so learners, instructors, and AI/human reviewers can read raw files on GitHub or study interactively on the live website:

```text
Philosophy Question Bank/
├── 00_SOURCE_PDFS/                  # Official du.ac.in PDFs (immutable archival ground truth)
├── 00_SYLLABUS_PDF_TO_MD/           # Lossless PDF → Markdown dumps + semester & per-course specs + JSON catalog
│   ├── raw/                         # Full page-indexed Markdown extractions of all 5 PDFs
│   ├── semesters/                   # Clean compiled syllabus docs (Sem I, II, III, IV, CBCS Crosswalk)
│   ├── courses/                     # Individual official syllabus spec per paper (sem_1..sem_4)
│   └── syllabus_catalog.json        # Structured machine-verified catalog of every course, unit, & reading
├── 01_PLAN_GUIDELINE_ROADMAP/       # Master Plan, Pedagogical Content Guidelines, Roadmap, Audit Logs
├── 02_STUDY_SUITES/                 # Deep unit-wise Markdown suites (Basic→Expert + Q&A + MCQ + Matching)
│   ├── sem_1/
│   ├── sem_2/
│   ├── sem_3/
│   └── sem_4/
├── scripts/                         # Deterministic PDF→MD parser, content builders, & schema validators
├── src/                             # Vite + React + TypeScript Mastery Studio Web App
├── .github/workflows/deploy.yml     # Automated GitHub Pages build & live deployment on every push
├── PRODUCT.md                       # Product truth & scope contract
├── DESIGN.md                        # Visual system specification (written during Studio UI phase)
└── README.md                        # Live public URL, repository map, & progress tracker
```

---

## 2. Official Curriculum Scope (4 Semesters)

### Semester I (NEP 2025 — `DU_MA_Philosophy_NEP_2025_Sem_I_II.pdf`)
- **Main / Core Papers (DSC):**
  1. `DSC 1`: Classical Indian Philosophy: Tattva Mīmāṃsā *(4 Units: Vedic & Upaniṣadic, Jainism, Buddhism, Mīmāṃsā)*
  2. `DSC 2`: Greek Philosophy *(4 Units: Plato Euthyphro/Crito, Plato Meno/Virtue, Aristotle Categories/Metaphysics, Aristotle De Anima)*
  3. `DSC 3`: Logic *(4 Units: Basic Concepts/Truth Tables, Natural Deduction, Modal Logic, Formal & Natural Language)*
- **Discipline Specific Electives (DSE 1–7):**
  - `DSE 1` Social and Political Philosophy (Western) · `DSE 2` Philosophy of Mind (Western) · `DSE 3` Philosophy of Mind (Indian) · `DSE 4` Topics in Indian Philosophy: Contemporary Reflections · `DSE 5` Indian Knowledge System · `DSE 6` Gender & Enquiry into Knowledge & Experience · `DSE 7` Environment and Animal Ethics
- **General Electives (GE 1–2) & Skill-Based Courses (SBC 1–4):**
  - `GE 1` Introduction to Cognitive Science · `GE 2` Environmental Ethics: Global and Indian
  - `SBC 1` Rationality and Statistical Understanding · `SBC 2` Effective Reasoning in Everyday Life · `SBC 3` Critical Thinking and Abstract Thought · `SBC 4` Applying Ethics to Climate Change

### Semester II (NEP 2025 — `DU_MA_Philosophy_NEP_2025_Sem_I_II.pdf`)
- **Main / Core Papers (DSC):**
  4. `DSC 4`: Classical Indian Philosophy: Pramāṇa Śāstra *(4 Units: Nyāya Foundation, Nyāya Pramāṇas, Buddhism on Perception, Advaita Vedānta on Verbal Testimony)*
  5. `DSC 5`: Modern Western Philosophy *(4 Units: Descartes, Locke & Hume, Leibniz, Immanuel Kant)*
  6. `DSC 6`: Ethics *(4 Units: Virtue Ethics & Deontology, Utilitarianism, Critiques of Standard Normative Theories, Indian Ethics)*
- **Discipline Specific Electives (DSE 8–23):**
  - `DSE 8` Philosophizing Gender · `DSE 9` Aristotle's Metaphysics · `DSE 10` Epistemology · `DSE 11` Modality · `DSE 12` Philosophy of Perception · `DSE 13` Indian Aesthetics · `DSE 14` Western Philosophical Approaches to Self & Problems of Identity · `DSE 15` Concepts and Language of Thought · `DSE 16` Fundamentals of Human Cognition · `DSE 17` Critical Philosophical Traditions of India · `DSE 18` Philosophy of Contemporary Social Movements · `DSE 19` Philosophy of Culture · `DSE 20` Philosophy of Humour · `DSE 21` Indian Theories of Liberation · `DSE 22` Social Stratification: Caste, Class, Race · `DSE 23` Exploring Bioethics
- **General Electives (GE 3–8) & Skill-Based Courses (SBC 5–7):**
  - `GE 3` The Philosophy of Vedic Women · `GE 4` Ethics in Practice · `GE 5` Introduction to Asian Philosophies: Chinese, Japanese and Korean · `GE 6` Explanation and Representation in Cognitive Science · `GE 7` Exploring Philosophy Through Films · `GE 8` Philosophy of Love
  - `SBC 5` Practice of Nava Rasa · `SBC 6` Philosophizing Artificial Intelligence · `SBC 7` Existential Philosophy and Therapeutic Practice

### Semester III (NEP 2026 EC-1282 — `DU_MA_Philosophy_NEP_2026_Sem_III.pdf`)
- **Main / Core Papers (DSC):**
  7. `DSC 7`: Analytic Philosophy *(Frege, Russell, Moore, Early/Late Wittgenstein, Logical Positivism, Quine, Davidson, Kripke — verified from PDF units)*
  8. `DSC 8`: Continental Philosophy *(Hegel, Kierkegaard/Nietzsche, Husserl, Heidegger, Sartre/Merleau-Ponty, Freud/Ricoeur — verified from PDF units)*
- **Discipline Specific Electives (DSE 24–45 — 22 Electives across 5 Broad Areas):**
  - Research Methods (`DSE 24`), Indian Philosophical Perspectives (`DSE 25–31`), Western Philosophical Perspectives (`DSE 32–37`), Cross-Sectional (`DSE 38–42`), Applied (`DSE 43–45`)
- **General Electives (GE 9–10) & Skill-Based Courses (SBC 8–9):**
  - `GE 9` Applied Ethics · `GE 10` Philosophy of Love · `SBC 8` Logotherapy · `SBC 9` On Happiness

### Semester IV (NEP 2026 EC-1282 — `DU_MA_Philosophy_NEP_2026_Sem_IV.pdf`)
- **Main / Core Papers (DSC):**
  9. `DSC 9`: Critical Readings of Western Philosophy *(Critical lenses: Postmodernism, Feminism, Post-Marxism, Postcolonial/Critical Theory — verified from PDF units)*
  10. `DSC 10`: Contemporary Debates in Indian Philosophy *(verified from PDF units)*
- **Discipline Specific Electives (DSE 46–71 — 26 Electives across 4 Broad Areas):**
  - Indian Perspectives (`DSE 46–50`), Western Perspectives (`DSE 51`+), Cross-Sectional & Applied (`DSE 52–71`)
- **General Elective (GE 11) & Skill-Based Courses (SBC 10–11):**
  - `GE 11` AI Ethics · `SBC 10` On Dialogue and its Application · `SBC 11` Teaching Methodologies in Philosophy

### CBCS (2018–19) Crosswalk (`DU_MA_Philosophy_CBCS_2018_19_Full.pdf`)
Every CBCS code (`PHIL 101`–`PHIL 446`) is mapped to its corresponding NEP 2025–26 paper (and any CBCS-exclusive Core/Elective topics such as `PHIL 301–306`, `PHIL 401–405`, or unique `PHIL 411–446` papers are explicitly tagged in the Crosswalk so students preparing under either syllabus or for CUET-PG/UGC-NET/JRF see complete continuity).

---

## 3. Website & Content Delivery Strategy (Parallel Live Visibility)

So you can inspect progress live in your browser at every milestone:
1. **Phase 0 (Foundation + PDF-to-MD + Live Portal Shell):** Publish the complete repo structure, Plan/Guideline/Roadmap, **all 5 converted PDFs in clean Markdown + JSON catalog**, and launch the live GitHub Pages web studio (`https://anshuk-dev.github.io/du-ma-philosophy-suite/`). From Day 1, every semester, paper, unit, reading list, and syllabus PDF-to-MD view is browseable live on the website, along with a transparent Build Progress Matrix.
2. **Phases 1–4 (All 10 Core DSC Papers in Exhaustive Depth):** Build Semester I (`DSC 1–3`), Semester II (`DSC 4–6`), Semester III (`DSC 7–8`), and Semester IV (`DSC 9–10`), unit by unit, pushing and deploying live after **each semester** (or paper batch).
3. **Phases 5–6 (Optional DSE, GE & SBC Paper Suites):** Systematically build all Discipline Specific Electives (`DSE 1–71`), General Electives (`GE 1–11`), and Skill-Based Courses (`SBC 1–11`) in prioritized thematic clusters (Indian, Western/Analytic/Continental, Mind/CogSci/AI, Ethics/Social/Applied), pushing live after each batch!
4. **Phase 7 (Final Cross-Verification, Audit & Polish):** Run automated structural validation, UI & responsive browser screenshot verification, distractor-balance audits, and publish final Release v1.0.
