import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

// Objective revision checks only. Source fidelity and meaning require editorial review.
export function validateWritingRevision(text, contract, baseline = null) {
  const errors = [];
  const present = (s) => typeof s === 'string' && s.trim().length > 0;
  const includes = (s) => present(s) && text.includes(s);
  const ids = new Set();
  if (!Array.isArray(contract.items) || !contract.items.length) return ['No source ledger items'];
  for (const item of contract.items) {
    const { id, source, evidence, voice, state, disposition, anchors, reason } = item;
    if (!present(id) || ids.has(id)) errors.push(`Invalid or duplicate id: ${id}`);
    ids.add(id);
    if (!present(source)) errors.push(`${id}: missing source reference`);
    if (!['author', 'other', 'repository', 'external', 'editorial', 'unknown'].includes(evidence)) errors.push(`${id}: invalid evidence`);
    if (!['author', 'attributed', 'neutral'].includes(voice)) errors.push(`${id}: invalid voice`);
    if (!['account', 'documented', 'performed', 'proposal', 'unresolved', 'analysis'].includes(state)) errors.push(`${id}: invalid state`);
    if (!['retain', 'defer', 'exclude'].includes(disposition)) errors.push(`${id}: invalid disposition`);
    if (disposition !== 'retain') {
      if (!present(reason)) errors.push(`${id}: deferred/excluded without reason`);
      continue;
    }
    if (voice === 'author' && evidence !== 'author') errors.push(`${id}: unsupported first-person attribution`);
    if (state === 'performed' && !['author', 'external'].includes(evidence)) errors.push(`${id}: execution claim unsupported by source class`);
    if (evidence === 'unknown' && state !== 'unresolved') errors.push(`${id}: unknown source presented as established`);
    if (!Array.isArray(anchors) || !anchors.length) errors.push(`${id}: retained item has no anchors`);
    else for (const anchor of anchors) if (!includes(anchor)) errors.push(`${id}: missing anchor ${JSON.stringify(anchor)}`);
  }
  for (const phrase of contract.forbidden ?? []) {
    if (!present(phrase) || text.includes(phrase)) errors.push(`Forbidden or invalid phrase: ${JSON.stringify(phrase)}`);
  }
  let previous = -1;
  for (const heading of contract.headingOrder ?? []) {
    const index = present(heading) ? text.indexOf(heading) : -1;
    if (index < 0 || index <= previous) errors.push(`Missing or out-of-order heading: ${heading}`);
    previous = index;
  }
  for (const span of contract.protectedSpans ?? []) {
    if (!present(span.id) || !present(span.text)) { errors.push('Invalid protected span'); continue; }
    if (typeof baseline !== 'string' || !baseline.includes(span.text)) errors.push(`${span.id}: protected span not found in baseline`);
    if (!text.includes(span.text)) errors.push(`${span.id}: protected span changed or removed`);
  }
  return errors;
}

export function selfTest() {
  const baseline = 'Production\n4K source.\nKeep this paragraph.\nFallback configured.\nResearch\nTracking is a proposal.';
  const contract = {
    items: [
      { id: 'A1', source: 'author-1', evidence: 'author', voice: 'author', state: 'account', disposition: 'retain', anchors: ['4K source', 'Fallback configured'] },
      { id: 'A2', source: 'author-2', evidence: 'author', voice: 'author', state: 'proposal', disposition: 'retain', anchors: ['Tracking is a proposal'] },
      { id: 'A3', source: 'other-1', evidence: 'other', voice: 'attributed', state: 'account', disposition: 'exclude', reason: 'Not the author’s experience' }
    ],
    forbidden: ['I made the other project'],
    headingOrder: ['Production', 'Research'],
    protectedSpans: [{ id: 'P1', text: 'Keep this paragraph.' }]
  };
  const cases = [
    ['valid', baseline, contract, false],
    ['missing detail', baseline.replace('4K source', 'source'), contract, true],
    ['missing fallback', baseline.replace('Fallback configured.', ''), contract, true],
    ['wrong speaker', baseline + '\nI made the other project.', contract, true],
    ['wrong section order', baseline.replace('Production', 'Research first').replace('\nResearch\n', '\nProduction\n'), contract, true],
    ['unapproved deletion', baseline.replace('Keep this paragraph.', ''), contract, true],
    ['proposal inflated', baseline.replace('Tracking is a proposal', 'Tracking completed'), contract, true],
    ['unsupported author voice', baseline, { ...contract, items: [{ ...contract.items[0], evidence: 'other' }] }, true],
    ['repository treated as runtime evidence', baseline, { ...contract, items: [{ ...contract.items[0], evidence: 'repository', voice: 'neutral', state: 'performed' }] }, true],
    ['unexplained exclusion', baseline, { ...contract, items: [{ ...contract.items[2], reason: '' }] }, true]
  ];
  for (const [name, article, spec, rejected] of cases) {
    assert.equal(validateWritingRevision(article, spec, baseline).length > 0, rejected, name);
  }
  return `${cases.length}/${cases.length} revision gate self-tests passed`;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    if (process.argv[2] === '--self-test') console.log(selfTest());
    else {
      const [articlePath, contractPath, baselinePath] = process.argv.slice(2);
      if (!articlePath || !contractPath) throw new Error('Usage: node scripts/validate-writing-revision.mjs ARTICLE.txt PRIVATE-CONTRACT.json [BASELINE.txt]');
      const errors = validateWritingRevision(readFileSync(articlePath, 'utf8'), JSON.parse(readFileSync(contractPath, 'utf8')), baselinePath ? readFileSync(baselinePath, 'utf8') : null);
      if (errors.length) throw new Error(errors.join('\n'));
      console.log('Objective revision checks passed; editorial/source review still required.');
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
