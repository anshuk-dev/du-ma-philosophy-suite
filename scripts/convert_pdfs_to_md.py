#!/usr/bin/env python3
"""
Deterministic PDF-to-Markdown Converter & Official Syllabus Parser
for DU M.A. Philosophy (NEP/PGCF 2025-2026 Semesters I-IV + CBCS 2018-19 Crosswalk).

Generates:
  00_SYLLABUS_PDF_TO_MD/raw/*.raw.md
  00_SYLLABUS_PDF_TO_MD/courses/sem_<1..4>/<CODE>_<slug>.md
  00_SYLLABUS_PDF_TO_MD/semesters/Sem_<1..4>_NEP_*.md
  00_SYLLABUS_PDF_TO_MD/semesters/CBCS_2018_19_Crosswalk.md
  00_SYLLABUS_PDF_TO_MD/syllabus_catalog.json
"""

import json
import os
import re
import unicodedata
from pathlib import Path
import fitz

ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / "00_SOURCE_PDFS"
OUT_DIR = ROOT / "00_SYLLABUS_PDF_TO_MD"
RAW_DIR = OUT_DIR / "raw"
SEM_DIR = OUT_DIR / "semesters"
CRS_DIR = OUT_DIR / "courses"

PDF_FILES = {
    "nep_sem_1_2": ("DU_MA_Philosophy_NEP_2025_Sem_I_II.pdf", "MA Philosophy NEP 2025 — Semester I & II (Notification 31.07.2025)"),
    "nep_sem_3": ("DU_MA_Philosophy_NEP_2026_Sem_III.pdf", "MA Philosophy NEP 2026 — Semester III (EC-1282, 29.04.2026)"),
    "nep_sem_4": ("DU_MA_Philosophy_NEP_2026_Sem_IV.pdf", "MA Philosophy NEP 2026 — Semester IV (EC-1282, 29.04.2026)"),
    "nep_structure": ("DU_MA_Philosophy_NEP_2026_Structure_Overview.pdf", "MA Philosophy NEP 2026 — Programme Structure & Course List (Appendix-19)"),
    "cbcs_2018": ("DU_MA_Philosophy_CBCS_2018_19_Full.pdf", "MA Philosophy CBCS Programme Brochure (2018-19)"),
}

# Authoritative 103-course metadata table derived directly from the 4 NEP PDFs + Appendix-19
# Fixes the two clerical code typos in the EC-1282 PDFs while preserving official PDF note.
OFFICIAL_TITLE_OVERRIDES = {
    (1, "DSC 1"): ("Classical Indian Philosophy: Tattva Mīmāṃsā", "PHIL 101"),
    (1, "DSC 2"): ("Greek Philosophy", "PHIL 102"),
    (1, "DSC 3"): ("Logic", "PHIL 103"),
    (1, "DSE 1"): ("Social and Political Philosophy (Western)", "PHIL 303"),
    (1, "DSE 2"): ("Philosophy of Mind (Western)", "PHIL 305"),
    (1, "DSE 3"): ("Philosophy of Mind (Indian)", "PHIL 306"),
    (1, "DSE 4"): ("Topics in Indian Philosophy: Contemporary Reflections", "PHIL 324"),
    (1, "DSE 5"): ("Indian Knowledge System", ""),
    (1, "DSE 6"): ("Gender & Enquiry into Knowledge & Experience", "PHIL 214"),
    (1, "DSE 7"): ("Environment and Animal Ethics", "PHIL 215"),
    (1, "GE 1"): ("Introduction to Cognitive Science", "PHIL 222"),
    (1, "GE 2"): ("Environmental Ethics: Global and Indian Perspectives", "PHIL 311"),
    (1, "SBC 1"): ("Rationality and Statistical Understanding", ""),
    (1, "SBC 2"): ("Effective Reasoning in Everyday Life", "PHIL 218"),
    (1, "SBC 3"): ("Critical Thinking and Abstract Thought", ""),
    (1, "SBC 4"): ("Applying Ethics to Climate Change", ""),

    (2, "DSC 4"): ("Classical Indian Philosophy: Pramāṇa Śāstra", "PHIL 201"),
    (2, "DSC 5"): ("Modern Western Philosophy", "PHIL 202"),
    (2, "DSC 6"): ("Ethics", "PHIL 104"),
    (2, "DSE 8"): ("Philosophizing Gender", "PHIL 418"),
    (2, "DSE 9"): ("Aristotle's Metaphysics", "PHIL 211"),
    (2, "DSE 10"): ("Epistemology", "PHIL 219"),
    (2, "DSE 11"): ("Modality", "PHIL 443 / PHIL 220"),
    (2, "DSE 12"): ("Philosophy of Perception", ""),
    (2, "DSE 13"): ("Indian Aesthetics", "PHIL 318"),
    (2, "DSE 14"): ("Western Philosophical Approaches to Self & Problems of Identity", "PHIL 420"),
    (2, "DSE 15"): ("Concepts and Language of Thought", "PHIL 429"),
    (2, "DSE 16"): ("Fundamentals of Human Cognition", "PHIL 317"),
    (2, "DSE 17"): ("Critical Philosophical Traditions of India", "PHIL 204"),
    (2, "DSE 18"): ("Philosophy of Contemporary Social Movements", "PHIL 435"),
    (2, "DSE 19"): ("Philosophy of Culture", "PHIL 319"),
    (2, "DSE 20"): ("Philosophy of Humour", ""),
    (2, "DSE 21"): ("Indian Theories of Liberation", ""),
    (2, "DSE 22"): ("Social Stratification: Caste, Class, Race", ""),
    (2, "DSE 23"): ("Exploring Bioethics", "PHIL 225"),
    (2, "GE 3"): ("The Philosophy of Vedic Women", "PHIL 223"),
    (2, "GE 4"): ("Ethics in Practice", "PHIL 225"),
    (2, "GE 5"): ("Introduction to Asian Philosophies: Chinese, Japanese and Korean", ""),
    (2, "GE 6"): ("Explanation and Representation in Cognitive Science", "PHIL 316"),
    (2, "GE 7"): ("Exploring Philosophy Through Films", "PHIL 216"),
    (2, "GE 8"): ("Philosophy of Love", "PHIL 328"),
    (2, "SBC 5"): ("Practice of Nava Rasa", "PHIL 318"),
    (2, "SBC 6"): ("Philosophizing Artificial Intelligence", ""),
    (2, "SBC 7"): ("Existential Philosophy and Therapeutic Practice", "PHIL 441"),

    (3, "DSC 7"): ("Analytic Philosophy", "PHIL 301"),
    (3, "DSC 8"): ("Continental Philosophy", "PHIL 302"),
    (3, "DSE 24"): ("Research Methodology in Philosophy", ""),
    (3, "DSE 25"): ("Indian Logic", "PHIL 224"),
    (3, "DSE 26"): ("Indian Philosophy of Language", "PHIL 315"),
    (3, "DSE 27"): ("Social and Political Philosophy (Indian)", "PHIL 304"),
    (3, "DSE 28"): ("Contemporary Indian Philosophy of Religion", ""),
    (3, "DSE 29"): ("Philosophy of B. R. Ambedkar", "PHIL 323"),
    (3, "DSE 30"): ("Indian Materialism", ""),
    (3, "DSE 31"): ("Meditation in Indian Philosophy", "PHIL 427"),
    (3, "DSE 32"): ("Contemporary Western Theories of Consciousness", "PHIL 416"),
    (3, "DSE 33"): ("Embodied-Enactive Cognition", "PHIL 428"),
    (3, "DSE 34"): ("Philosophical Hermeneutics", ""),
    (3, "DSE 35"): ("Metaethics", "PHIL 203"),
    (3, "DSE 36"): ("Virtue Epistemology", "PHIL 321"),
    (3, "DSE 37"): ("Postmodernism", "PHIL 402"),
    (3, "DSE 38"): ("Philosophy of Biology", "PHIL 320"),
    (3, "DSE 39"): ("Human Dignity and Self-Respect", ""),
    (3, "DSE 40"): ("Philosophy and Disability", ""),
    (3, "DSE 41"): ("Meaning of Life", "PHIL 217"),
    (3, "DSE 42"): ("Philosophy of Religion", "PHIL 404"),
    (3, "DSE 43"): ("Approaches to Environmental Ethics", "PHIL 215"),
    (3, "DSE 44"): ("Technology and Ethics", "PHIL 434"),
    (3, "DSE 45"): ("Ethics in Public Life", "PHIL 313"),
    (3, "GE 9"): ("Applied Ethics", "PHIL 225"),
    (3, "GE 10"): ("Philosophy of Love", "PHIL 328"),
    (3, "SBC 8"): ("Logotherapy", ""),
    (3, "SBC 9"): ("On Happiness", ""),

    (4, "DSC 9"): ("Critical Readings of Western Philosophy", "PHIL 403"),
    (4, "DSC 10"): ("Contemporary Debates in Indian Philosophy", "PHIL 325"),
    (4, "DSE 46"): ("Debates on Self in Buddhism", "PHIL 436"),
    (4, "DSE 47"): ("Śaṃkara's Advaita Vedānta", "PHIL 411"),
    (4, "DSE 48"): ("The Philosophy of Kaśmīra Śaivism and Śāktism", "PHIL 426"),
    (4, "DSE 49"): ("Yoga Sūtra of Patañjali", ""),
    (4, "DSE 50"): ("Ethics in Buddhism", "PHIL 312"),
    (4, "DSE 51"): ("Debates in Continental Philosophy", "PHIL 402"),
    (4, "DSE 52"): ("Philosophy of Technology", "PHIL 434"),
    (4, "DSE 53"): ("Philosophy of Praxis", ""),
    (4, "DSE 54"): ("Contemporary Political Philosophy (Indian)", "PHIL 304"),
    (4, "DSE 55"): ("Posthumanism", ""),
    (4, "DSE 56"): ("Wittgenstein on Aspect Perception", "PHIL 425"),
    (4, "DSE 57"): ("Mind, Modularity, and Cognition", "PHIL 415"),
    (4, "DSE 58"): ("Language and Thought", "PHIL 422"),
    (4, "DSE 59"): ("Current Issues in Philosophy of Biology", "PHIL 417"),
    (4, "DSE 60"): ("Understanding Human Actions", "PHIL 424"),
    (4, "DSE 61"): ("Philosophy of Science", "PHIL 405"),
    (4, "DSE 62"): ("Religion and Ecology", "PHIL 433"),
    (4, "DSE 63"): ("Philosophy of Language: Names and Descriptions", "PHIL 401"),
    (4, "DSE 64"): ("De Re, De Dicto and De Se", "PHIL 444 / PHIL 445"),
    (4, "DSE 65"): ("On Conditionals", "PHIL 430"),
    (4, "DSE 66"): ("Philosophy of Music", ""),
    (4, "DSE 67"): ("Discussing Cinema: Spectatorship, Representation and Identity", "PHIL 329"),
    (4, "DSE 68"): ("Problem of Identity and Disability", "PHIL 420"),
    (4, "DSE 69"): ("Ethics in Governance", ""),
    (4, "DSE 70"): ("Philosophical Counselling", "PHIL 441"),
    (4, "DSE 71"): ("Philosophy of Psychology", ""),
    (4, "GE 11"): ("AI Ethics", ""),
    (4, "SBC 10"): ("On Dialogue and its Application", ""),
    (4, "SBC 11"): ("Teaching Methodologies in Philosophy", ""),
}


def slugify(text: str) -> str:
    s = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode("ascii")
    s = re.sub(r"[^a-zA-Z0-9]+", "_", s).strip("_").lower()
    return s[:64]


def clean_pdf_lines(raw_text: str, strip_ec_footer: bool = True) -> list[str]:
    out = []
    for line in raw_text.splitlines():
        s = re.sub(r"\s+", " ", line).strip()
        if not s:
            continue
        if strip_ec_footer:
            if re.match(r"^EC\s*\(1282\)\s*-\s*29\.04\.2026$", s):
                continue
            if re.match(r"^Appendix-\d+$", s):
                continue
            if re.match(r"^\d{1,3}$", s):
                continue
            if re.match(r"^Resolution No\.\s*4-1-3$", s):
                continue
        out.append(s)
    return out


def dump_raw_markdown():
    RAW_DIR.mkdir(parents=True, exist_ok=True)
    for key, (fname, title) in PDF_FILES.items():
        pdf_path = SRC_DIR / fname
        doc = fitz.open(pdf_path)
        lines = [f"# {title}\n", f"- **Source PDF:** `00_SOURCE_PDFS/{fname}`", f"- **Total Pages:** {len(doc)}\n"]
        for i, page in enumerate(doc, 1):
            lines.append(f"\n---\n\n## Page {i}\n")
            txt = page.get_text("text")
            # Normalize trailing spaces per line while preserving structure
            page_lines = [l.rstrip() for l in txt.splitlines()]
            lines.append("\n".join(page_lines))
        raw_out = RAW_DIR / f"{fname.replace('.pdf', '.raw.md')}"
        raw_out.write_text("\n".join(lines) + "\n", encoding="utf-8")
        print(f"[RAW MD] {raw_out.name} ({len(doc)} pages)")


def extract_pages_with_markers(pdf_path: Path, start_page: int, end_page: int) -> list[tuple[int, str]]:
    doc = fitz.open(pdf_path)
    res = []
    for p in range(start_page, end_page + 1):
        res.append((p, doc[p - 1].get_text("text")))
    return res


def find_table_anchors(pdf_path: Path, page_start: int = 1, page_end: int | None = None):
    doc = fitz.open(pdf_path)
    if page_end is None:
        page_end = len(doc)
    pages_txt = []
    offsets = []
    cur = 0
    for p in range(page_start, page_end + 1):
        txt = doc[p - 1].get_text("text")
        pages_txt.append((p, txt))
        offsets.append((p, cur, cur + len(txt) + 1))
        cur += len(txt) + 1
    blob = "\n".join(t for _, t in pages_txt)

    def offset_to_page(pos: int) -> int:
        for p, s, e in offsets:
            if s <= pos < e:
                return p
        return page_end

    anchors = []
    for m in re.finditer(r"Credit\s+distribution\s+of\s+the\s+course", blob, re.I):
        pos = m.start()
        # Look backward up to 450 chars for the earliest boundary after previous Keywords/Readings/Tutorial
        back_start = max(0, pos - 550)
        pre = blob[back_start:pos]
        # Prefer splitting right after Keywords: line or Category header or Tutorial or Suggested Readings end
        split_pos = pos - 280
        # Find CREDIT DISTRIBUTION right before this table if present within 250 chars
        cd = re.search(r"CREDIT\s+DISTRIBUTION", blob[max(0, pos - 280):pos], re.I)
        if cd:
            anchor_core = max(0, pos - 280) + cd.start()
        else:
            anchor_core = pos
        # Look back up to 500 chars before anchor_core for course code/title lines above CREDIT DISTRIBUTION
        look = blob[max(0, anchor_core - 500):anchor_core]
        # Never bleed backwards past the previous course's Keywords block or Tutorial/Reading block
        kw_prev = list(re.finditer(r"(?:Keywords?|Key\s*Words?)\s*[:\-]?.+", look, re.I))
        if kw_prev:
            after_kw = look[kw_prev[-1].end():]
            # advance past wrapped continuation lines of keywords (before blank line or Course header)
            lines_after = after_kw.splitlines()
            extra = 0
            for idx_l, la in enumerate(lines_after):
                sa = la.strip()
                if not sa:
                    extra += len(la) + 1
                    break
                if re.match(r"^(DSC|DSE|GE|SBC|Category|AREA|General|Skill|Discipline|MA\b|Semester)", sa, re.I):
                    break
                if idx_l <= 1 and "," in sa and len(sa) < 100:
                    extra += len(la) + 1
                else:
                    break
            split_at = max(0, anchor_core - len(look) + kw_prev[-1].end() + extra)
        else:
            lines = look.splitlines()
            keep_len = 0
            for ln in reversed(lines):
                s = ln.strip()
                if not s:
                    keep_len += len(ln) + 1
                    continue
                if any(bad in s.lower() for bad in ["suggested", "tutorial", "presentation", "essay", "assignment", "quiz", "assessment", "job prospects", "http", "doi.org", "press", "pp."]):
                    break
                if re.match(r"^\d+\.\s+[A-Z][a-z]+", s) or s.startswith(("●", "•", "·")):
                    break
                keep_len += len(ln) + 1
            split_at = max(0, anchor_core - keep_len)
        anchors.append((split_at, offset_to_page(pos), pos))
    return blob, offsets, anchors


def parse_course_section(block_text: str, semester: int, code: str, title: str, cbcs: str, pdf_name: str, p_start: int, p_end: int) -> dict:
    # Clean lines
    lines = clean_pdf_lines(block_text, strip_ec_footer=True)
    text = "\n".join(lines)

    # Trim only trailing section banners at the very end of the block (never inside the course header)
    tail_banner = re.search(
        r"\n(?:Discipline\s+Cent(?:er|re)d\s+Electives|Category\s+\d+\s*:|AREA\s+\d+|GENERAL\s+ELECTIVES?\b|SKILL\s+BASED\s+COURSES?\b|Skill\s+Based\s+or\s+SB\s+Courses\b)",
        text[len(text)//2:],
    )
    if tail_banner:
        cut_pos = len(text)//2 + tail_banner.start()
        text = text[:cut_pos]

    # Extract Units using regex across lines
    # Match lines starting with Unit 1 / UNIT I / Unit I / UNIT 1 etc.
    unit_pattern = re.compile(
        r"^(?:UNIT|Unit)\s*[-:]?\s*(I{1,3}|IV|V|[1-5])\b(?:\s*[:.\-–]?\s*(.*))$",
        re.M,
    )
    unit_matches = list(unit_pattern.finditer(text))
    roman_map = {"I": 1, "II": 2, "III": 3, "IV": 4, "V": 5, "1": 1, "2": 2, "3": 3, "4": 4, "5": 5}

    # Extract Objectives and Learning Outcomes before first unit
    pre_unit = text[:unit_matches[0].start()] if unit_matches else text
    post_last = text[unit_matches[-1].start():] if unit_matches else ""

    def extract_section(src: str, start_pats: list[str], end_pats: list[str]) -> list[str]:
        s_re = re.compile(r"^(?:" + "|".join(start_pats) + r")\b.*$", re.M | re.I)
        m = s_re.search(src)
        if not m:
            return []
        rest = src[m.end():]
        e_re = re.compile(r"^(?:" + "|".join(end_pats) + r")\b", re.M | re.I)
        em = e_re.search(rest)
        chunk = rest[:em.start()] if em else rest
        return [l.strip() for l in chunk.splitlines() if l.strip()]

    objectives = extract_section(
        pre_unit,
        [r"Course\s+Objectives?", r"Course\s+Objective"],
        [r"(?:Course\s+)?Learning\s+Outcomes?", r"Course\s+Structure", r"Unit\s", r"UNIT\s"],
    )
    outcomes = extract_section(
        pre_unit,
        [r"(?:Course\s+)?Learning\s+Outcomes?", r"Learning\s+Objectives?"],
        [r"Course\s+Structure", r"Course\s+Contents?", r"Unit\s", r"UNIT\s"],
    )

    units = []
    # Find where Suggested/Further Readings or Tutorial Activities start after last unit
    tail_stop_re = re.compile(
        r"^(?:Suggested\s+Readings?|Suggestive\s+Readings?|Further\s+Readings?|Additional\s+Readings?|Tutorial\s+Activities|Tutorials?:|Assessment\s+Pattern|Keywords?:|Key\s+Words?:)\b",
        re.M | re.I,
    )
    for idx, um in enumerate(unit_matches):
        u_raw_num = um.group(1)
        u_num = roman_map.get(u_raw_num, idx + 1)
        if any(u["unitNumber"] == u_num for u in units):
            u_num = idx + 1
        u_head_rest = um.group(2).strip()
        u_start = um.end()
        u_end = unit_matches[idx + 1].start() if idx + 1 < len(unit_matches) else len(text)
        u_body = text[u_start:u_end]
        if idx == len(unit_matches) - 1:
            tm = tail_stop_re.search(u_body)
            if tm:
                tail_text = u_body[tm.start():]
                u_body = u_body[:tm.start()]
            else:
                tail_text = ""
        else:
            tail_text = ""

        # Extract duration e.g. (3 Weeks, 12 Hours) or [12 hours]
        dur_m = re.search(r"[\(\[]\s*([^\)\]]*(?:week|hr|hour)[^\)\]]*)[\)\]]", u_head_rest, re.I)
        duration = dur_m.group(1).strip() if dur_m else ""
        u_title = re.sub(r"[\(\[]\s*[^\)\]]*(?:week|hr|hour)[^\)\]]*[\)\]]", "", u_head_rest, flags=re.I).strip(" :-–")

        # Split unit body into topics vs essential readings
        er_m = re.search(
            r"^(?:Essential(?:\s*/\s*Recommended)?\s+Readings?|Compulsory\s+Readings?|Required\s+Readings?|Readings?)\s*:?",
            u_body,
            re.M | re.I,
        )
        if er_m:
            topics_raw = u_body[:er_m.start()].strip()
            readings_raw = u_body[er_m.end():].strip()
        else:
            topics_raw = u_body.strip()
            readings_raw = ""

        def merge_wrapped_items(raw: str) -> list[str]:
            items: list[str] = []
            for ln in raw.splitlines():
                s = ln.strip()
                if not s:
                    continue
                is_new = bool(
                    re.match(r"^[•●·\-▪➢]", s)
                    or re.match(r"^\d+[\.)]\s+", s)
                    or re.match(r"^[A-D]\s*[:.]\s+", s)
                    or re.match(r"^(?:Essential(?:\s*/\s*Recommended)?\s+Readings?|Topics?)\s*:?", s, re.I)
                )
                cleaned = re.sub(r"^[•●·▪➢\-]\s*", "", s).strip()
                if not cleaned:
                    continue
                if is_new or not items:
                    items.append(cleaned)
                else:
                    # Join continuation line unless previous line looks like a complete short topic (no trailing comma/prep and short)
                    prev = items[-1]
                    if len(prev) < 55 and not prev.endswith((",", "-", "–", "(", "and", "of", "in", "on", "to")) and not re.search(r"\(\d{4}\)", prev):
                        items.append(cleaned)
                    else:
                        items[-1] = prev + " " + cleaned
            return items

        topics = merge_wrapped_items(topics_raw)
        essential_readings = merge_wrapped_items(readings_raw)
        units.append({
            "unitNumber": u_num,
            "title": u_title or f"Unit {u_num}",
            "duration": duration,
            "topics": topics,
            "essentialReadings": essential_readings,
        })

    # Extract Suggested Readings, Tutorial Activities, Keywords from the post-unit tail
    tail_blob = text[unit_matches[-1].start():] if unit_matches else text
    suggested = extract_section(
        tail_blob,
        [r"Suggested\s+Readings?", r"Suggestive\s+Readings?", r"Further\s+Readings?", r"Additional\s+Readings?"],
        [r"Tutorial\s+Activities", r"Tutorials?:", r"Assessment", r"Keywords?", r"Key\s+Words?", r"Job\s+Prospects", r"Prospective\s+Job"],
    )
    tutorials = extract_section(
        tail_blob,
        [r"Tutorial\s+Activities", r"Tutorials?:"],
        [r"Keywords?", r"Key\s+Words?", r"Assessment", r"Job\s+Prospects", r"Prospective\s+Job"],
    )
    kw_m = re.search(r"^(?:Keywords?|Key\s*Words?)\s*[:\-]?\s*(.+)", text, re.M | re.I)
    keywords = []
    if kw_m:
        kw_lines = []
        for ln in text[kw_m.start():].splitlines():
            s = re.sub(r"^(?:Keywords?|Key\s*Words?)\s*[:\-]?\s*", "", ln, flags=re.I).strip() if not kw_lines else ln.strip()
            if not s and kw_lines:
                break
            if kw_lines and re.match(r"^(?:Category|AREA|General|Skill|Discipline|DSE|DSC|GE|SBC)\b", s, re.I):
                break
            if s:
                kw_lines.append(s)
            if len(kw_lines) >= 3:
                break
        kw_str = " ".join(kw_lines)
        keywords = [k.strip(" .;") for k in re.split(r"[,;]", kw_str) if k.strip(" .;")]

    ctype = "DSC" if code.startswith("DSC") else "DSE" if code.startswith("DSE") else "GE" if code.startswith("GE") else "SBC"
    credits = 2 if ctype == "SBC" else 4

    return {
        "id": f"sem{semester}_{code.lower().replace(' ', '_')}",
        "semester": semester,
        "code": code,
        "type": ctype,
        "title": title,
        "credits": credits,
        "cbcsEquivalent": cbcs,
        "sourcePdf": pdf_name,
        "pageRange": f"{p_start}-{p_end}",
        "objectives": objectives,
        "learningOutcomes": outcomes,
        "units": units,
        "suggestedReadings": suggested,
        "tutorialActivities": tutorials,
        "keywords": keywords[:18],
        "rawText": text,
    }


def build_nep_courses():
    # Ordered list matching exact sequence of tables found in the 3 NEP PDFs!
    sem1_keys = [
        (1, "DSC 1"), (1, "DSC 2"), (1, "DSC 3"),
        (1, "DSE 1"), (1, "DSE 2"), (1, "DSE 3"), (1, "DSE 4"), (1, "DSE 5"), (1, "DSE 6"), (1, "DSE 7"),
        (1, "GE 1"), (1, "GE 2"),
        (1, "SBC 1"), (1, "SBC 2"), (1, "SBC 3"), (1, "SBC 4"),
    ]
    sem2_keys = [
        (2, "DSC 4"), (2, "DSC 5"), (2, "DSC 6"),
        (2, "DSE 8"), (2, "DSE 9"), (2, "DSE 10"), (2, "DSE 11"), (2, "DSE 12"), (2, "DSE 13"),
        (2, "DSE 14"), (2, "DSE 15"), (2, "DSE 16"), (2, "DSE 17"), (2, "DSE 18"), (2, "DSE 19"),
        (2, "DSE 20"), (2, "DSE 21"), (2, "DSE 22"), (2, "DSE 23"),
        (2, "GE 3"), (2, "GE 4"), (2, "GE 5"), (2, "GE 6"), (2, "GE 7"), (2, "GE 8"),
        (2, "SBC 5"), (2, "SBC 6"), (2, "SBC 7"),
    ]
    sem3_keys = [
        (3, "DSC 7"), (3, "DSC 8"),
        (3, "DSE 24"), (3, "DSE 25"), (3, "DSE 26"), (3, "DSE 27"), (3, "DSE 28"), (3, "DSE 29"),
        (3, "DSE 30"), (3, "DSE 31"), (3, "DSE 32"), (3, "DSE 33"), (3, "DSE 34"), (3, "DSE 35"),
        (3, "DSE 36"), (3, "DSE 37"), (3, "DSE 38"), (3, "DSE 39"), (3, "DSE 40"), (3, "DSE 41"),
        (3, "DSE 42"), (3, "DSE 43"), (3, "DSE 44"), (3, "DSE 45"),
        (3, "GE 9"), (3, "GE 10"),
        (3, "SBC 8"), (3, "SBC 9"),
    ]
    sem4_keys = [
        (4, "DSC 9"), (4, "DSC 10"),
        (4, "DSE 46"), (4, "DSE 47"), (4, "DSE 48"), (4, "DSE 49"), (4, "DSE 50"), (4, "DSE 51"),
        (4, "DSE 52"), (4, "DSE 53"), (4, "DSE 54"), (4, "DSE 55"), (4, "DSE 56"), (4, "DSE 57"),
        (4, "DSE 58"), (4, "DSE 59"), (4, "DSE 60"), (4, "DSE 61"), (4, "DSE 62"), (4, "DSE 63"),
        (4, "DSE 64"), (4, "DSE 65"), (4, "DSE 66"), (4, "DSE 67"), (4, "DSE 68"), (4, "DSE 69"),
        (4, "DSE 70"),
        (4, "GE 11"),
        (4, "SBC 10"), (4, "SBC 11"),
        (4, "DSE 71"),
    ]

    pdf_specs = [
        ("DU_MA_Philosophy_NEP_2025_Sem_I_II.pdf", sem1_keys + sem2_keys),
        ("DU_MA_Philosophy_NEP_2026_Sem_III.pdf", sem3_keys),
        ("DU_MA_Philosophy_NEP_2026_Sem_IV.pdf", sem4_keys),
    ]

    all_courses = []
    for pdf_name, keys in pdf_specs:
        pdf_path = SRC_DIR / pdf_name
        blob, offsets, anchors = find_table_anchors(pdf_path)
        assert len(anchors) == len(keys), f"Mismatch in {pdf_name}: found {len(anchors)} tables vs {len(keys)} keys"

        def off2pg(pos: int) -> int:
            for p, s, e in offsets:
                if s <= pos < e:
                    return p
            return offsets[-1][0]

        for idx, (sem, code) in enumerate(keys):
            start_off = anchors[idx][0]
            end_off = anchors[idx + 1][0] if idx + 1 < len(anchors) else len(blob)
            p_start = anchors[idx][1]
            p_end = off2pg(max(start_off, end_off - 1))
            block = blob[start_off:end_off]
            title, cbcs = OFFICIAL_TITLE_OVERRIDES[(sem, code)]
            parsed = parse_course_section(block, sem, code, title, cbcs, pdf_name, p_start, p_end)
            all_courses.append(parsed)

    # Sort Sem IV so DSE 71 sits cleanly after DSE 70 in display order
    sem_order = {"DSC": 0, "DSE": 1, "GE": 2, "SBC": 3}
    def sort_key(c):
        num = int(re.search(r"\d+", c["code"]).group(0))
        return (c["semester"], sem_order[c["type"]], num)
    all_courses.sort(key=sort_key)

    # Write per-course MD and per-semester compiled MD
    SEM_DIR.mkdir(parents=True, exist_ok=True)
    for sem in [1, 2, 3, 4]:
        (CRS_DIR / f"sem_{sem}").mkdir(parents=True, exist_ok=True)
        sem_courses = [c for c in all_courses if c["semester"] == sem]
        sem_lines = [
            f"# DU M.A. Philosophy — Semester {sem} Official Syllabus (NEP / PGCF)\n",
            f"**Total Papers:** {len(sem_courses)} "
            f"({sum(1 for c in sem_courses if c['type']=='DSC')} Core DSC · "
            f"{sum(1 for c in sem_courses if c['type']=='DSE')} Optional DSE · "
            f"{sum(1 for c in sem_courses if c['type']=='GE')} General Elective · "
            f"{sum(1 for c in sem_courses if c['type']=='SBC')} Skill-Based)\n",
            "| Code | Type | Paper Title | Credits | Units | CBCS Crosswalk | PDF Pages |",
            "|---|---|---|---:|---:|---|---|",
        ]
        for c in sem_courses:
            sem_lines.append(
                f"| `{c['code']}` | {c['type']} | {c['title']} | {c['credits']} | {len(c['units'])} | {c['cbcsEquivalent'] or 'New in NEP'} | pp. {c['pageRange']} |"
            )
            # Individual course MD
            c_md = [
                f"# {c['code']}: {c['title']}\n",
                f"- **Semester:** {c['semester']}",
                f"- **Category:** {c['type']} ({'Main / Compulsory Core' if c['type']=='DSC' else 'Optional / Elective'})",
                f"- **Credits:** {c['credits']}",
                f"- **Source PDF:** `00_SOURCE_PDFS/{c['sourcePdf']}` (Pages {c['pageRange']})",
                f"- **CBCS (2018-19) Crosswalk:** {c['cbcsEquivalent'] or 'New in NEP 2025-26'}\n",
            ]
            if c["objectives"]:
                c_md.append("## Course Objectives\n")
                c_md.extend(c["objectives"])
                c_md.append("")
            if c["learningOutcomes"]:
                c_md.append("## Learning Outcomes\n")
                c_md.extend(c["learningOutcomes"])
                c_md.append("")
            c_md.append("## Units & Prescribed Readings\n")
            for u in c["units"]:
                dur = f" ({u['duration']})" if u["duration"] else ""
                c_md.append(f"### Unit {u['unitNumber']}: {u['title']}{dur}\n")
                if u["topics"]:
                    c_md.append("**Topics:**\n")
                    for t in u["topics"]:
                        c_md.append(f"- {t}")
                    c_md.append("")
                if u["essentialReadings"]:
                    c_md.append("**Essential Readings:**\n")
                    for r in u["essentialReadings"]:
                        c_md.append(f"- {r}")
                    c_md.append("")
            if c["suggestedReadings"]:
                c_md.append("## Suggested / Further Readings\n")
                for r in c["suggestedReadings"]:
                    c_md.append(f"- {r}")
                c_md.append("")
            if c["tutorialActivities"]:
                c_md.append("## Tutorial Activities\n")
                for t in c["tutorialActivities"]:
                    c_md.append(f"- {t}")
                c_md.append("")
            if c["keywords"]:
                c_md.append(f"**Keywords:** {', '.join(c['keywords'])}\n")
            c_md.append("\n---\n\n## Verbatim Extracted Syllabus Text\n\n```text\n" + c["rawText"] + "\n```\n")

            fname = f"{c['code'].replace(' ', '_')}_{slugify(c['title'])}.md"
            (CRS_DIR / f"sem_{sem}" / fname).write_text("\n".join(c_md), encoding="utf-8")

        sem_lines.append("\n---\n")
        for c in sem_courses:
            sem_lines.append(f"## {c['code']} — {c['title']}")
            sem_lines.append(f"*Source: `{c['sourcePdf']}` pp. {c['pageRange']} · Units parsed: {len(c['units'])}*\n")
            for u in c["units"]:
                sem_lines.append(f"- **Unit {u['unitNumber']}:** {u['title']}" + (f" *[{u['duration']}]*" if u["duration"] else ""))
            sem_lines.append("")

        sem_fname = f"Sem_{sem}_{'NEP_2025' if sem <= 2 else 'NEP_2026'}.md"
        (SEM_DIR / sem_fname).write_text("\n".join(sem_lines), encoding="utf-8")
        print(f"[SEM MD] {sem_fname} -> {len(sem_courses)} courses")

    # Build CBCS 2018-19 Crosswalk Markdown
    cbcs_doc = fitz.open(SRC_DIR / "DU_MA_Philosophy_CBCS_2018_19_Full.pdf")
    cbcs_blob = "\n".join(pg.get_text("text") for pg in cbcs_doc)
    cbcs_titles = {}
    for m in re.finditer(r"\b(PHIL\s+\d{3})\s*[:\-]?\s*([^\n]+)", cbcs_blob):
        code = re.sub(r"\s+", " ", m.group(1)).strip()
        title = re.sub(r"\s+", " ", m.group(2)).strip()
        if code not in cbcs_titles and len(title) > 3 and not title.startswith("("):
            cbcs_titles[code] = title

    cw_lines = [
        "# DU M.A. Philosophy — CBCS (2018–19) to NEP/PGCF (2025–26) Crosswalk\n",
        "Official crosswalk mapping the CBCS Brochure (`PHIL 101`–`PHIL 446`) to the NEP/PGCF 4-Semester Curriculum (`DSC 1`–`DSC 10`, `DSE 1`–`DSE 71`, `GE 1`–`GE 11`, `SBC 1`–`SBC 11`).\n",
        "| NEP Code | Sem | NEP Title | CBCS Equivalent (`PHIL`) |",
        "|---|---:|---|---|",
    ]
    for c in all_courses:
        if c["cbcsEquivalent"]:
            cw_lines.append(f"| `{c['code']}` | {c['semester']} | {c['title']} | `{c['cbcsEquivalent']}` |")
    cw_lines.append("\n## Complete CBCS Code Index (`PHIL 101`–`PHIL 446` Extracted from 2018–19 Brochure)\n")
    for k in sorted(cbcs_titles.keys()):
        cw_lines.append(f"- **{k}:** {cbcs_titles[k]}")
    (SEM_DIR / "CBCS_2018_19_Crosswalk.md").write_text("\n".join(cw_lines), encoding="utf-8")

    # Save catalog JSON without bulky rawText for lightweight frontend loading
    catalog = []
    for c in all_courses:
        c_copy = {k: v for k, v in c.items() if k != "rawText"}
        c_copy["courseMdPath"] = f"00_SYLLABUS_PDF_TO_MD/courses/sem_{c['semester']}/{c['code'].replace(' ', '_')}_{slugify(c['title'])}.md"
        catalog.append(c_copy)

    (OUT_DIR / "syllabus_catalog.json").write_text(json.dumps(catalog, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"[CATALOG] Total courses saved: {len(catalog)}")


if __name__ == "__main__":
    dump_raw_markdown()
    build_nep_courses()
