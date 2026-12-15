# Content Authoring & Pedagogical Guidelines

Every unit and paper suite in this repository—both in Markdown (`02_STUDY_SUITES/`) and in TypeScript web modules (`src/data/suites/`)—must satisfy every rule below before it passes validation or gets pushed live.

---

## 1. Strict Syllabus & Source Grounding (Zero-Hallucination Standard)

1. **PDF-to-Markdown First:** No unit content is drafted until the paper's exact official entry in `00_SYLLABUS_PDF_TO_MD/` is parsed and verified (Unit titles, sub-topics, lecture hours, Essential Readings, Suggested Readings, Tutorial Activities, Keywords).
2. **Primary-Text Fidelity:** Every philosophical thesis, Sanskrit/Pāli/Greek/German/Latin technical term, translation, and argument must trace directly to the paper's **Essential / Suggested Readings** or established canonical texts (e.g., *Ṛgveda 10.129*, *Chāndogya Upaniṣad*, *Syādvādamañjarī*, *Mūlamadhyamakakārikā* + *Prasannapadā*, *Ślokavārttika*, *Nyāyasūtra*/*Tattvacintāmaṇi*, Plato's *Euthyphro/Crito/Meno*, Aristotle's *Categories/De Anima/Metaphysics*, Hurley, Priest, Grice, Descartes, Locke, Hume, Leibniz, Kant, etc.).
3. **No Invented Citations:** Never fabricate page numbers, sutra numbers, quotes, or publication dates. Where an edition in the DU syllabus differs from another standard numbering (e.g., Stephanus pagination in Plato, Bekker numbers in Aristotle, Kārikā numbers in Nāgārjuna, Ak/B-edition in Kant), cite canonical section identifiers accurately.
4. **Official Typo Documentation:** When the official DU PDF itself contains a clerical typo (e.g., `DSE 10` header on `DSC 10` in Sem IV, `DSE 25` cell on `DSE 38`, `DSE 56` cell on `DSE 71`), preserve the official PDF text in `raw/` and note the exact correction cleanly in metadata.

---

## 2. Answering *"What Is That Philosophy?"* in Layered Depth

Every **Paper Suite** opens with a Big-Picture Orientation before descending into its official 4 Units:
- **What Is This Paper About? (Plain-Language Core):** A crisp, jargon-free explanation of the central mystery or human question the course investigates, why thinkers invented these theories, and what changes in how we see reality, knowledge, mind, language, or ethics.
- **Map of the 4 Units:** How Unit 1 → Unit 2 → Unit 3 → Unit 4 build a single dialectical arc (not four disconnected topics).
- **4-Stage Basic-to-Expert Mastery Ladder:**
  1. `Basic` — First-principles vocabulary, everyday intuition, and foundational distinctions.
  2. `Intermediate` — Textual arguments, school-by-school positions, and core definitions.
  3. `Advanced` — Cross-school polemics (*pūrvapakṣa–siddhānta*), counterexamples, and formal reconstructions.
  4. `Expert` — Doctoral-grade nuances, interpretive controversies in secondary literature, and subtle exam traps.

### The 5-Layer Unit & Concept Anatomy
Every Unit inside a paper contains multiple **Layered Concepts**, each authored across 5 explicit depths:

| Layer | Label | Required Content |
|---|---|---|
| **Layer 1** | **What Is It? (Core Idea)** | Plain-English definition intelligible to a beginner without diluting truth. |
| **Layer 2** | **Why Does It Matter? & Analogy** | Real-world / intuitive analogy + what philosophical problem breaks without this concept. |
| **Layer 3** | **Deep Operational Mechanism** | Step-by-step inner logic (*how* the argument or system works, step 1 → step 2 → step 3, citing Essential Readings). |
| **Layer 4** | **Dialectical Tension & Objections** | The strongest *pūrvapakṣa* / rival critique + the tradition's counter-reply + cross-tradition bridge. |
| **Layer 5** | **Expert Frontier & Exam Trap Shield** | Subtle conceptual distinction, primary-text edge case, and exact misreading that traps advanced students. |

Additionally, every Unit includes:
- **Primary-Text Argument Reconstructions:** Formal or semi-formal `Premise 1 + Premise 2 + Bridge Rule ⊢ Conclusion`, Steelman note, Classic Objection, and Reply.
- **Technical Lexicon & Etymology:** Original script/transliteration (IAST for Sanskrit/Pāli, Greek/German/French where relevant), literal root meaning, technical sense, contrast term, and DU source anchor.

---

## 3. Comprehensive Assessment Formats (5 Complementary Question Types)

Each **Core Paper (`DSC 1`–`DSC 10`)** and **Elective Paper (`DSE` / `GE` / `SBC`)** provides structured multi-format assessments mapped explicitly to **Unit (1–4)** and **Tier (`Basic` / `Intermediate` / `Advanced` / `Expert`)**:

### A. Multiple-Choice Questions (MCQs) with 4-Way Distractor Diagnosis
- Target per Core (`DSC`) paper: **40–60 deep MCQs** (10–15 per Unit across all 4 tiers; expandable to 100+).
- Target per Elective (`DSE` / `GE` / `SBC`) paper: **20–32 deep MCQs** (5–8 per Unit across all 4 tiers).
- Mix of **Conceptual Discrimination**, **Assertion–Reason (`[A]` & `[R]`)**, **Multi-Statement (`I, II, III`)**, **Formal Logic / Symbolic**, and **Primary-Text Exegesis**.
- **Balanced Answer Key:** Correct options distributed roughly evenly across A, B, C, D (`~25%` each per paper).
- **Zero-Trivia Rule:** Every wrong option (`0, 1, 2, 3`) must include a named `trapName`, `whyTempting`, and `refutation` showing the exact rival school or misreading it represents.

### B. Match-the-Following Columns (Interactive Column Matching)
- Target per Core paper: **4–8 Column-Matching Sets** (at least 1–2 per Unit, 4 or 5 pairs each).
- Target per Elective paper: **2–4 Column-Matching Sets** (4 pairs each).
- Pair types: **Thinker ↔ Primary Work**, **Sanskrit/Greek Term ↔ Technical Definition**, **School ↔ Theory of Truth/Error/Causality/Self**, **Logical Law / Modal Axiom ↔ Formal Schema / Frame Condition**.
- Every set includes **pairing-by-pairing verification notes** explaining why each pair matches and common cross-swap traps.

### C. Short Analytical Questions & Model Answers (5-Mark / Tutorial Standard · ~150–250 words)
- Target per Core paper: **8–12 Short Q&As** (2–3 per Unit).
- Target per Elective paper: **4–8 Short Q&As** (1–2 per Unit).
- Structure: **Direct Thesis (2–3 sentences)** → **Key Conceptual Mechanism / Distinctions** → **Primary Text Citation** → **Examiner's Checklist (3–4 essential keywords)**.

### D. Medium Analytical Questions & Model Answers (10-Mark Exam Standard · ~400–600 words)
- Target per Core paper: **4–8 Medium Q&As** (1–2 per Unit).
- Target per Elective paper: **2–4 Medium Q&As**.
- Structure: **Contextual Framing** → **Textual Argument Analysis** → **Objection & Counter-Reply** → **Synthesis**.

### E. Long Essay / Seminar Questions & Model Answers (15–20 Mark DU End-Semester Standard · ~850–1,200 words)
- Target per Core paper: **4 Long Essays** (1 deep flagship question per Unit, explicitly modeled on DU M.A. End-Semester & Tutorial standards).
- Target per Elective paper: **2–4 Long Essays**.
- Structure: **Structured Outline** → **Introduction & Philosophical Problem** → **Detailed Textual Exposition (citing Essential Readings)** → **Critical Objections & Comparative Evaluation** → **Conclusion & Suggested Reading Pointers**.

---

## 4. Technical Formatting & Typography Rules

1. **Diacritics & Unicode:** Always use standard IAST (`ā, ī, ū, ṛ, ṝ, ṅ, ñ, ṭ, ḍ, ṇ, ś, ṣ, ṃ, ḥ`) and proper Greek/German characters (`οὐσία`, `ἀρετή`, `φρόνησις`, `εὐδαιμονία`, `Dasein`, `Aufhebung`, `a priori`).
2. **Formal Logic Notation:** Use clean Unicode / LaTeX symbols cleanly (`∧, ∨, →, ↔, ¬, ∀, ∃, □, ◇, ⊢, ⊨`) that render cleanly in both Markdown and React UI.
3. **Markdown ↔ Web Parity:** All authored Markdown suites (`02_STUDY_SUITES/`) and TypeScript data modules (`src/data/suites/`) stay synchronized via deterministic compilation or schema validation (`npm run validate`), guaranteeing zero mismatch between Markdown docs and the live website.

---

## 5. Quality Verification Gate Before Every Push

Before pushing any milestone to GitHub:
1. Run `npm run validate` (checks schema integrity, zero missing units, zero empty distractor rationales, balanced A/B/C/D option distribution, valid cross-links).
2. Run `npm run build` (`tsc -b && vite build` must exit 0 with zero TypeScript or bundler errors).
3. On UI or layout changes, verify rendered desktop (`1440×900`) and mobile (`390×844`) views across themes (`Titanium`, `Obsidian`, `Vellum`).
4. Update `ROADMAP.md` and `README.md` status tables so the repository and live website always tell the exact current state.
