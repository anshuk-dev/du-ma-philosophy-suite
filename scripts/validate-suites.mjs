import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CATALOG_PATH = path.join(ROOT, 'src/data/syllabusCatalog.json');
const SOURCE_CATALOG_PATH = path.join(ROOT, '00_SYLLABUS_PDF_TO_MD/syllabus_catalog.json');

let errors = 0;
function fail(msg) {
  console.error('VALIDATION ERROR:', msg);
  errors++;
}

if (!fs.existsSync(CATALOG_PATH) || !fs.existsSync(SOURCE_CATALOG_PATH)) {
  fail('Missing syllabus_catalog.json in src/data or 00_SYLLABUS_PDF_TO_MD');
} else {
  const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
  const sourceCatalog = JSON.parse(fs.readFileSync(SOURCE_CATALOG_PATH, 'utf8'));
  if (catalog.length !== sourceCatalog.length) {
    fail(`Catalog mismatch: src (${catalog.length}) vs source (${sourceCatalog.length})`);
  }
  if (catalog.length !== 103) {
    fail(`Expected 103 official DU MA courses, found ${catalog.length}`);
  }
  const seenIds = new Set();
  for (const c of catalog) {
    if (seenIds.has(c.id)) fail(`Duplicate course ID: ${c.id}`);
    seenIds.add(c.id);
    if (!c.units || c.units.length === 0) fail(`Course ${c.code} has zero units`);
    const mdAbs = path.join(ROOT, c.courseMdPath);
    if (!fs.existsSync(mdAbs)) fail(`Missing course Markdown file: ${c.courseMdPath}`);
  }
  console.log(`Validated ${catalog.length} official DU M.A. courses and Markdown archives.`);
}

const suitesDir = path.join(ROOT, 'src/data/suites');
if (fs.existsSync(suitesDir)) {
  const catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
  const catalogMap = Object.fromEntries(catalog.map((c) => [c.id, c]));
  const files = fs.readdirSync(suitesDir).filter((f) => f.endsWith('.ts')).sort();

  for (const f of files) {
    const mod = await import(pathToFileURL(path.join(suitesDir, f)).href);
    const s = mod.default;
    if (!s) {
      fail(`${f}: missing default export`);
      continue;
    }
    const cat = catalogMap[s.courseId];
    if (!cat) {
      fail(`${f}: courseId "${s.courseId}" not found in syllabusCatalog.json`);
      continue;
    }
    if (!s.orientation?.whatIsIt || s.orientation.progressionLadder?.length !== 4) {
      fail(`${f}: invalid orientation or progressionLadder`);
    }
    if (s.unitsContent.length !== cat.units.length) {
      fail(`${f}: expected ${cat.units.length} units, got ${s.unitsContent.length}`);
    }
    for (const u of s.unitsContent) {
      if (!u.concepts || u.concepts.length < 3) {
        fail(`${f} unit ${u.unitNumber}: needs at least 3 layered concepts`);
      }
      for (const c of u.concepts) {
        if (
          !c.layer1_whatIsIt ||
          !c.layer2_whyItMattersAndAnalogy ||
          !c.layer3_deepMechanism ||
          !c.layer4_dialecticalObjections ||
          !c.layer5_expertFrontierAndTrap
        ) {
          fail(`${f} concept "${c.name}": missing one or more of the 5 layers`);
        }
      }
    }
    const mcqs = s.assessments?.mcqs ?? [];
    if (mcqs.length < 16) fail(`${f}: expected >= 16 MCQs, got ${mcqs.length}`);
    const dist = [0, 0, 0, 0];
    const seenMcqIds = new Set();
    for (const q of mcqs) {
      if (seenMcqIds.has(q.id)) fail(`${f}: duplicate MCQ id ${q.id}`);
      seenMcqIds.add(q.id);
      if (q.options?.length !== 4) fail(`${f} MCQ ${q.id}: must have 4 options`);
      if (q.correctIndex < 0 || q.correctIndex > 3) fail(`${f} MCQ ${q.id}: invalid correctIndex`);
      dist[q.correctIndex]++;
      for (let i = 0; i < 4; i++) {
        if (i !== q.correctIndex) {
          const d = q.distractorAnalysis?.[i];
          if (!d?.trapName || !d?.whyTempting || !d?.refutation) {
            fail(`${f} MCQ ${q.id}: incomplete distractorAnalysis for option ${i}`);
          }
        }
      }
    }
    const matches = s.assessments?.matchingColumns ?? [];
    if (matches.length < 2) fail(`${f}: expected >= 2 matching column sets`);
    for (const m of matches) {
      if (!m.pairs || m.pairs.length < 4) fail(`${f} matching ${m.id}: needs >= 4 pairs`);
    }
    const written = s.assessments?.writtenQAs ?? [];
    const lengths = new Set(written.map((w) => w.length));
    if (!lengths.has('Short') || !lengths.has('Medium') || !lengths.has('Long')) {
      fail(`${f}: writtenQAs must include Short, Medium, and Long model answers`);
    }
    console.log(
      `  ✓ ${s.code} (${s.courseId}): ${s.unitsContent.length} units, ${s.unitsContent.reduce((a, u) => a + u.concepts.length, 0)} concepts, ${mcqs.length} MCQs [A:${dist[0]} B:${dist[1]} C:${dist[2]} D:${dist[3]}], ${matches.length} Match sets, ${written.length} Written Q&As`,
    );
  }
}

if (errors > 0) {
  process.exit(1);
}
console.log('Validation passed cleanly.');
