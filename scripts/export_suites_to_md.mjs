import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SUITES_DIR = path.join(ROOT, 'src/data/suites');
const OUT_BASE = path.join(ROOT, '02_STUDY_SUITES');

if (!fs.existsSync(SUITES_DIR)) {
  console.log('No src/data/suites directory yet.');
  process.exit(0);
}

const files = fs.readdirSync(SUITES_DIR).filter((f) => f.endsWith('.ts')).sort();

for (const file of files) {
  const mod = await import(pathToFileURL(path.join(SUITES_DIR, file)).href);
  const suite = mod.default;
  if (!suite) continue;

  const semDir = path.join(OUT_BASE, `sem_${suite.semester}`);
  fs.mkdirSync(semDir, { recursive: true });

  const lines = [
    `# ${suite.code}: ${suite.title}`,
    `**DU M.A. Philosophy · Semester ${suite.semester}** · *Guide Words: ${suite.guideWords}*`,
    '',
    '---',
    '',
    '## 1. Orientation: What Is This Philosophy?',
    '',
    ...(suite.orientation.simpleOverview
      ? ['### In Simple English (Before Any Jargon)', '', suite.orientation.simpleOverview, '']
      : []),
    suite.orientation.whatIsIt,
    '',
    '### Why It Matters',
    suite.orientation.whyItMatters,
    '',
    '### How the 4 Units Connect',
    suite.orientation.unitArc,
    '',
    '### Basic-to-Expert Progression Ladder',
    '',
    '| Tier | Core Focus | Competency Target | Diagnostic Check |',
    '|---|---|---|---|',
    ...suite.orientation.progressionLadder.map(
      (s) => `| **${s.tier}** | ${s.focus} | ${s.competency} | ${s.diagnosticCheck} |`,
    ),
    '',
    '---',
    '',
    '## 2. Unit-Wise 5-Layer Concepts, Arguments & Lexicon',
    '',
  ];

  for (const unit of suite.unitsContent) {
    lines.push(`### Unit ${unit.unitNumber}: ${unit.unitTitle}`);
    lines.push('');
    if (unit.simpleIntro) {
      lines.push(`#### Start Here — In Simple English (Basics)`);
      lines.push(unit.simpleIntro);
      lines.push('');
    }
    lines.push(unit.whatThisUnitCovers);
    lines.push('');
    if (unit.readingGuides && unit.readingGuides.length > 0) {
      lines.push(`#### Essential Readings — Simple-to-Deep Takeaways`);
      lines.push('');
      for (const rg of unit.readingGuides) {
        lines.push(`- **${rg.citation}**`);
        lines.push(`  - *In Simple English:* ${rg.simpleTakeaway}`);
        lines.push(`  - *Deeper Philosophical Point:* ${rg.deepInsight}`);
      }
      lines.push('');
    }

    for (const c of unit.concepts) {
      lines.push(`#### ${c.name} \`[${c.tier}]\``);
      lines.push(`*Primary Source:* ${c.primarySource}`);
      lines.push('');
      lines.push(`- **Layer 1 — What Is It?** ${c.layer1_whatIsIt}`);
      lines.push(`- **Layer 2 — Why It Matters & Intuitive Analogy:** ${c.layer2_whyItMattersAndAnalogy}`);
      lines.push(`- **Layer 3 — Deep Operational Mechanism:** ${c.layer3_deepMechanism}`);
      lines.push(`- **Layer 4 — Dialectical Objections & Replies:** ${c.layer4_dialecticalObjections}`);
      lines.push(`- **Layer 5 — Expert Frontier & Exam Trap Shield:** ${c.layer5_expertFrontierAndTrap}`);
      lines.push(`- **Recall Anchor:** ${c.recallAnchor}`);
      lines.push('');
    }

    if (unit.argumentReconstructions.length > 0) {
      lines.push(`#### Argument Reconstructions (Unit ${unit.unitNumber})`);
      lines.push('');
      for (const a of unit.argumentReconstructions) {
        lines.push(`##### ${a.title} (*${a.proponent}*, ${a.sourceWork})`);
        a.premises.forEach((p, idx) => lines.push(`${idx + 1}. ${p}`));
        lines.push(`- **Bridge Inference:** ${a.bridgeRule}`);
        lines.push(`- **Conclusion (⊢):** ${a.conclusion}`);
        lines.push(`- **Classic Objection:** ${a.classicObjection}`);
        lines.push(`- **Counter-Reply:** ${a.counterReply}`);
        lines.push('');
      }
    }

    if (unit.technicalLexicon.length > 0) {
      lines.push(`#### Technical Lexicon (Unit ${unit.unitNumber})`);
      lines.push('');
      lines.push('| Term | Tradition | Literal Sense | Technical Meaning | Source |');
      lines.push('|---|---|---|---|---|');
      for (const lex of unit.technicalLexicon) {
        const termStr = lex.transliteration ? `${lex.term} (${lex.transliteration})` : lex.term;
        lines.push(
          `| **${termStr}** | ${lex.tradition} | ${lex.literalMeaning} | ${lex.technicalMeaning} | ${lex.sourceAnchor} |`,
        );
      }
      lines.push('');
    }
  }

  lines.push('---', '', `## 3. Multiple-Choice Question Bank (${suite.assessments.mcqs.length} Items)`, '');
  suite.assessments.mcqs.forEach((q, idx) => {
    const letter = String.fromCharCode(65 + q.correctIndex);
    lines.push(`### Q${idx + 1}. [Unit ${q.unitNumber} · ${q.tier} · ${q.questionType}] ${q.topic}`);
    lines.push(`*Source: ${q.sourceAnchor}*`);
    lines.push('');
    lines.push(q.stem);
    lines.push('');
    q.options.forEach((opt, oi) => {
      lines.push(`- **(${String.fromCharCode(65 + oi)})** ${opt}`);
    });
    lines.push('');
    lines.push(`**Correct Answer:** **(${letter})** — ${q.correctExplanation}`);
    lines.push(`**Key Takeaway:** ${q.teachingTakeaway}`);
    lines.push('');
    q.options.forEach((_, oi) => {
      if (oi !== q.correctIndex && q.distractorAnalysis?.[oi]) {
        const d = q.distractorAnalysis[oi];
        lines.push(
          `- *Distractor (${String.fromCharCode(65 + oi)}) — ${d.trapName}:* ${d.whyTempting} **Refutation:** ${d.refutation}`,
        );
      }
    });
    lines.push('');
  });

  lines.push('---', '', `## 4. Match-the-Following Columns (${suite.assessments.matchingColumns.length} Sets)`, '');
  for (const m of suite.assessments.matchingColumns) {
    lines.push(`### ${m.title} [Unit ${m.unitNumber} · ${m.tier}]`);
    lines.push(m.instruction);
    lines.push('');
    lines.push(`| # | ${m.columnAHeader} (List I) | ${m.columnBHeader} (List II) | Rationale |`);
    lines.push('|---:|---|---|---|');
    m.pairs.forEach((p, idx) => {
      lines.push(`| ${idx + 1} | ${p.left} | ${p.right} | ${p.rationale} |`);
    });
    lines.push('');
  }

  lines.push('---', '', `## 5. Short, Medium & Long Essay Q&As (${suite.assessments.writtenQAs.length} Items)`, '');
  for (const w of suite.assessments.writtenQAs) {
    lines.push(`### [${w.marksLabel} · Unit ${w.unitNumber} · ${w.tier}] ${w.question}`);
    lines.push(`*Source: ${w.sourceAnchor} · Key Terms: ${w.keyTermsToInclude.join(', ')}*`);
    lines.push('');
    lines.push('**Answer Outline:**');
    w.answerOutline.forEach((step, idx) => lines.push(`${idx + 1}. ${step}`));
    lines.push('');
    lines.push('**Model Answer:**');
    lines.push('');
    lines.push(w.modelAnswer);
    lines.push('');
    lines.push(`> **Examiner's Note:** ${w.examinerNote}`);
    lines.push('');
  }

  const outName = `${suite.code.replace(/\s+/g, '_')}_Study_Suite.md`;
  const outPath = path.join(semDir, outName);
  fs.writeFileSync(outPath, lines.join('\n'), 'utf8');
  console.log(`Exported ${path.relative(ROOT, outPath)}`);
}
