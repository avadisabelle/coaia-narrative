/**
 * The shared structural tension chart contract, consumed (jgwill/medicine-wheel#199).
 *
 * coaia-narrative reads its charts through @medicine-wheel/ontology-core's contract.
 * Everything here runs on strings and objects: no MCP server, no network, no store file.
 *
 *   - ONE DEFINITION: the classification, parser and selectors this package publishes are
 *     the shared ones, not copies;
 *   - AGREEMENT: on the shared fixture and on this package's own sample store, the
 *     contract classifies exactly like the writer's parser, and every record parses to
 *     itself through the contract's schemas;
 *   - ADAPTER: the writer's in-memory graph reads as the shared store and as the shared
 *     chart shape, with the same work as the contract reads from the file;
 *   - BOTH WAYS: a Medicine Wheel chart is readable here, and the writer keeps its fields.
 */

import { readFileSync } from 'fs';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import path from 'path';
import * as C from './dist/src/contract.js';
import * as R from './dist/src/jsonl-records.js';
import * as A from './dist/src/shared-contract.js';
import { parseJsonlMemory, serializeJsonlMemory } from './dist/src/jsonl-preservation.js';
import * as S from '@medicine-wheel/ontology-core/stc-contract';
import { StructuralTensionChartSchema } from '@medicine-wheel/ontology-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
let passed = 0;
let failed = 0;
function check(label, cond, detail) {
  if (cond) { console.log(`  ✅ ${label}`); passed++; }
  else { console.log(`  ❌ ${label}${detail ? ` — ${detail}` : ''}`); failed++; }
}

const fixture = (f) => readFileSync(require.resolve(`@medicine-wheel/ontology-core/fixtures/stc/${f}`), 'utf8');
const sharedRaw = fixture('coaia-store.jsonl');
const wheelCharts = JSON.parse(fixture('wheel-charts.json'));
const sampleRaw = readFileSync(path.join(__dirname, 'samples', 'miadisabelle.simexp.260102.jsonl'), 'utf8');
// The package's exports do not publish ./package.json; its fixtures sit two levels below it.
const ontologyRoot = path.resolve(path.dirname(require.resolve('@medicine-wheel/ontology-core/fixtures/stc/README.md')), '..', '..');
const ontologyVersion = JSON.parse(readFileSync(path.join(ontologyRoot, 'package.json'), 'utf8')).version;

console.log(`\n📋 one definition (@medicine-wheel/ontology-core ${ontologyVersion}, contract ${S.STC_CONTRACT_VERSION})`);
check('the contract is the one this package was at (618016b, contract v2)',
  S.STC_CONTRACT_BASELINE.commit === '618016b' && S.STC_CONTRACT_BASELINE.contractVersion === C.CONTRACT_VERSION);
for (const name of ['isEntityRecord', 'isLegacyNarrativeBeatRecord', 'isRelationRecord']) {
  check(`jsonl-records' ${name} is the shared one`, R[name] === S[name]);
}
for (const name of ['parseStore', 'getWork', 'getFlatActionSteps', 'getChildCharts', 'getTelescopedSteps', 'isChartComplete', 'getMmotEvaluations', 'metaString']) {
  check(`contract's ${name} is the shared one`, C[name] === S[name]);
}
for (const name of ['stewardsOf', 'missionEnded', 'liveMissionOf', 'missionHistoryOf', 'missionsOfChart', 'missionProblems', 'beginMission', 'endMission']) {
  check(`contract's ${name} is the shared one (stc contract version 2)`, typeof S[name] === 'function' && C[name] === S[name]);
}
check('contract publishes the shared MISSION_ENDINGS', C.MISSION_ENDINGS === S.MISSION_ENDINGS);
{
  const missions = C.parseStore(fixture('missions.jsonl'));
  const shared = C.checkChartStore(missions);
  check(`the wheel's Mission fixture conforms through this module (${shared.charts} charts)`, shared.conforms, shared.problems.slice(0, 3).join(' | '));
  const child = missions.entities.get('chart_1797199000001_chart');
  check('its live Mission reads through this module', C.liveMissionOf(child)?.missionId?.startsWith('run_request:'), JSON.stringify(C.liveMissionOf(child)));
  check('its ended Missions read oldest first', C.missionHistoryOf(child).map((m) => m.ending).join(',') === 'declined,closed', C.missionHistoryOf(child).map((m) => m.ending).join(','));
  const parent = missions.entities.get('chart_1797199000000_chart');
  check('the parent names a steward and a co-steward', Boolean(C.stewardsOf(parent).steward?.personId) && C.stewardsOf(parent).coStewards.length === 1);
}
check('contract publishes the shared ENTITY_TYPES object', C.ENTITY_TYPES === S.ENTITY_TYPES);
check('contract publishes the shared MMOT_PHASES', C.MMOT_PHASES === S.MMOT_PHASES);

for (const [label, raw] of [['shared fixture', sharedRaw], ['samples/miadisabelle.simexp.260102.jsonl', sampleRaw]]) {
  console.log(`\n📋 agreement on the ${label}`);
  const writer = parseJsonlMemory(raw);
  const store = C.parseStore(raw);
  const writerNames = writer.entities.map((e) => e.name);
  check('no entity the writer sees is lost', writerNames.every((n) => store.entities.has(n)),
    writerNames.filter((n) => !store.entities.has(n)).slice(0, 3).join(', '));
  check('relation counts agree', store.relations.length === writer.relations.length,
    `${store.relations.length} vs ${writer.relations.length}`);
  check('nothing skipped', store.skipped === 0, `skipped=${store.skipped}`);
  const shared = S.checkChartStore(store);
  check(`the store follows the shared contract (${shared.charts} charts)`, shared.conforms, shared.problems.slice(0, 3).join(' | '));
  let selfParse = 0;
  let total = 0;
  for (const line of raw.trim().split('\n')) {
    const record = JSON.parse(line);
    total++;
    const schema = record.type === 'relation' ? S.RelationRecordSchema
      : record.type === 'narrative_beat' ? S.LegacyNarrativeBeatRecordSchema
      : (S.CHART_ENTITY_SCHEMAS[record.entityType] ?? S.EntityRecordSchema);
    const r = schema.safeParse(record);
    if (r.success && isDeepStrictEqualLoose(r.data, record)) selfParse++;
  }
  check(`every record parses to itself through the shared schemas (${selfParse}/${total})`, selfParse === total);

  const graph = A.graphToSharedStore(writer);
  const differ = S.listChartIds(store).filter((id) => {
    const summary = (s) => JSON.stringify(C.getWork(s, id).map((w) => [w.id, w.completed, w.telescoped, w.dueDate ?? null]));
    return summary(store) !== summary(graph);
  });
  check("the writer's graph holds the same work as the file, chart by chart", differ.length === 0, differ.slice(0, 3).join(', '));
  const charts = A.graphCharts(writer);
  const invalid = charts.map((c) => [c.id, StructuralTensionChartSchema.safeParse(c)]).filter(([, r]) => !r.success);
  check(`each of ${charts.length} charts in the shared chart shape passes the wheel's StructuralTensionChartSchema`,
    invalid.length === 0, invalid.slice(0, 1).map(([id, r]) => `${id}: ${JSON.stringify(r.error.issues[0])}`).join(''));
  check('checkGraph agrees with the store check', A.checkGraph(writer).conforms === shared.conforms);
}

console.log('\n📋 the shared fixture, read for what it holds');
{
  const s = C.parseStore(sharedRaw);
  const A0 = 'chart_1767399970220';
  check('getWork counts a telescoped step once and a stepless child as its own work', C.getWork(s, A0).length === 5);
  check('the step statuses are read from the shared fields',
    JSON.stringify(C.getFlatActionSteps(s, A0).map(C.stepStatusOf)) === JSON.stringify(['completed', 'pending', 'delayed', 'in_progress']));
  const chart = A.graphChart(parseJsonlMemory(sharedRaw), A0);
  check('the delay reads in the wheel\'s spelling', chart.action_steps[2].delayed_resolution?.session?.session_id === '0b9d4c1e-0000-4000-8000-000000000001');
}

console.log('\n📋 a Medicine Wheel chart, read and written here');
{
  const store = S.wheelChartsToStore(wheelCharts);
  const raw = S.storeToJsonl(store);
  check('this package\'s checkStore accepts the wheel\'s charts as records', C.checkStore(raw).conforms, C.checkStore(raw).problems.join(' | '));
  check('getWork reads the wheel chart\'s five steps, the telescoped one once', C.getWork(C.parseStore(raw), 'stc:east:1795280335134').length === 5);
  const graph = parseJsonlMemory(raw);
  const written = serializeJsonlMemory(graph);
  const back = S.wheelChartsFromStore(C.parseStore(written));
  check('through the writer\'s parse and serialize, the wheel\'s documents come back unchanged', isDeepStrictEqualLoose(back, wheelCharts));
}

function isDeepStrictEqualLoose(a, b) {
  const norm = (v) => JSON.stringify(v, (_, x) => (x && typeof x === 'object' && !Array.isArray(x)
    ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, x[k]])) : x));
  return norm(a) === norm(b);
}

console.log(`\n${failed === 0 ? '✅' : '❌'} ${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
