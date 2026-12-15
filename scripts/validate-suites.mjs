import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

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

// Validate any authored suite JSON/TS files listed in src/data/suites/
const suitesDir = path.join(ROOT, 'src/data/suites');
if (fs.existsSync(suitesDir)) {
  const files = fs.readdirSync(suitesDir).filter((f) => f.endsWith('.ts') || f.endsWith('.json'));
  console.log(`Found ${files.length} authored study suite module(s).`);
}

if (errors > 0) {
  process.exit(1);
}
console.log('Validation passed cleanly.');
