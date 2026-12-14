/**
 * COAIA Narrative — the store read contract.
 *
 * WHAT THIS IS FOR
 *
 * This package owns the writes. Anything that renders a chart store was, until now,
 * re-deriving the store's shape by hand — entity-kind strings, the `${chartId}_chart`
 * naming scheme, which metadata key holds the MMOT trail. That knowledge living in two
 * places is not a style problem: when it drifts, a renderer does not break, it quietly
 * renders LESS. A chart holding real work looks identical to an empty one.
 *
 * WHERE ITS DEFINITIONS LIVE NOW
 *
 * Since jgwill/medicine-wheel#199 the shape is the shared structural tension chart
 * contract in @medicine-wheel/ontology-core (0.31.0, subpath `/stc-contract`). It was
 * taken from this module at 618016b, unchanged: entity kinds, naming scheme, MMOT and
 * creating phases, classification (./jsonl-records.js re-exports the same predicates, so
 * the writer and every reader still classify identically), the tolerant parser and the
 * selectors. This module re-exports them under the names it always had, so no consumer
 * of `coaia-narrative/contract` changes an import. What stays here is what only this
 * package needs: its revision tokens and its store check.
 *
 * THREE RULES THIS MODULE KEEPS
 *
 * 1. Zero I/O. No `fs`, no `process`, no network. Callers own reading; this owns shape.
 * 2. Never imports the server. The package's `main` IS the MCP bootstrap — importing the
 *    package root starts a stdio server — which is why this lives behind its own subpath.
 * 3. Tolerant by construction, honest about what it skipped.
 */

import type { Entity } from './types.js';
import {
  ENTITY_TYPES,
  getCurrentReality,
  getDesiredOutcome,
  metaString,
  parseStore,
} from '@medicine-wheel/ontology-core/stc-contract';
import type { ParsedStore, StoreEntity } from '@medicine-wheel/ontology-core/stc-contract';

/** Bumped when a shape changes in a way a reader must notice. */
export const CONTRACT_VERSION = 2;

// ---------------------------------------------------------------------------
// The shared contract, under the names this module has always published
// ---------------------------------------------------------------------------

export {
  // version of the shared contract, beside this module's own
  STC_CONTRACT_VERSION,
  STC_CONTRACT_BASELINE,
  // entity kinds and phases
  ENTITY_TYPES,
  MMOT_PHASES,
  isMmotPhase,
  CREATING_PHASES,
  // naming scheme
  chartEntityName,
  desiredOutcomeName,
  currentRealityName,
  mmotBeatPrefix,
  isMmotBeatName,
  // parsing
  parseStore,
  // selectors
  metaString,
  isComplete,
  getChartEntity,
  getDesiredOutcome,
  getCurrentReality,
  getFlatActionSteps,
  getChildCharts,
  isChartComplete,
  getTelescopedSteps,
  getWork,
  getMmotBeats,
  getMmotEvaluations,
  // added by the shared contract: lifecycle and the schema check
  stepStatusOf,
  openDelayOf,
  checkChartStore,
  // contract version 2 (ontology-core 0.32.0): the steward and the Mission on a chart
  MISSION_ENDINGS,
  stewardsOf,
  missionEnded,
  liveMissionOf,
  missionHistoryOf,
  missionsOfChart,
  missionProblems,
  beginMission,
  endMission,
} from '@medicine-wheel/ontology-core/stc-contract';

export type {
  EntityType,
  EntityTypeLike,
  MmotPhase,
  CreatingPhase,
  MmotEvaluation,
  StoreEntity,
  StoreRelation,
  ParsedStore,
  WorkItem,
  ChartStoreCheck,
  StewardRecord,
  MissionRecord,
  MissionEnding,
  SessionRecord,
} from '@medicine-wheel/ontology-core/stc-contract';

/** This package's graph as the shared store, and its charts in the shared chart shape. */
export { graphToSharedStore, graphChart, graphCharts, checkGraph } from './shared-contract.js';

export type Direction = 'North' | 'South' | 'East' | 'West';

/** The writer's `Entity` shape, for callers already holding a KnowledgeGraph. */
export type { Entity };

/**
 * A content-derived revision token for the WHOLE store — newest timestamp, plus the
 * record counts.
 *
 * The counts are not decoration. Two mutations this package performs move no timestamp
 * a chart-scoped scan would see: `updateActionProgress` stamps the step but not the
 * chart, and `removeActionStep` stamps nothing at all. A token built only from
 * `max(updatedAt)` therefore holds steady across a progress update AND across a
 * deletion — so a renderer caching on it serves a removed action step forever. Folding
 * in `entities.size` and `relations.length` makes a deletion move the token.
 *
 * Still derived from content, never from a file mtime: an mtime changes when the store
 * is rewritten with identical bytes, which makes every reader refetch for nothing and
 * makes a real change indistinguishable from a no-op rewrite.
 */
export function storeRevision(s: ParsedStore): string {
  let newest = '';
  for (const e of s.entities.values()) {
    const u = metaString(e, 'updatedAt') ?? metaString(e, 'createdAt') ?? '';
    if (u > newest) newest = u;
  }
  return `${newest}|${s.entities.size}|${s.relations.length}`;
}

/**
 * Revision across a specific set of entities. Narrower than `storeRevision` and subject
 * to the blind spots described there — a progress update or a deletion may not move it.
 * Prefer `storeRevision` for cache keys; use this only when a per-chart token is
 * genuinely required and its limits are understood.
 */
export function revisionOf(entities: Array<StoreEntity | undefined>): string {
  let revision = '';
  for (const e of entities) {
    const u = metaString(e, 'updatedAt') ?? metaString(e, 'createdAt') ?? '';
    if (u > revision) revision = u;
  }
  return revision;
}

// ---------------------------------------------------------------------------
// Conformance
// ---------------------------------------------------------------------------

export interface StoreCheck {
  /** Every line is a record this package reads, there is at least one chart, and every chart has its desired outcome and current reality. */
  conforms: boolean;
  charts: number;
  skipped: number;
  /** Charts whose current reality reads like an event log (50+ lines, mostly timestamps or bot triggers) rather than an assessment. */
  logShaped: string[];
  /** What keeps the store from conforming, first 20. */
  problems: string[];
}

const LOG_LINE = /^\[?\d{4}-\d{2}-\d{2}T\d{2}:\d{2}|triggered:/;

/**
 * Say whether a store written by anything follows this package's shape, so a file can
 * be told apart from one that only looks like a chart store before anything projects it.
 * Pure, like parseStore.
 */
export function checkStore(raw: string): StoreCheck {
  const s = parseStore(raw);
  const problems: string[] = [];
  if (s.skipped) problems.push(`${s.skipped} line(s) are not records this package reads`);
  const chartEntities = [...s.entities.values()].filter((e) => e.entityType === ENTITY_TYPES.chart);
  if (!chartEntities.length) problems.push('no structural tension chart');
  const logShaped: string[] = [];
  for (const chart of chartEntities) {
    const chartId = metaString(chart, 'chartId') ?? chart.name.replace(/_chart$/, '');
    if (!getDesiredOutcome(s, chartId)) problems.push(`${chartId} has no desired outcome`);
    const reality = getCurrentReality(s, chartId);
    if (!reality) problems.push(`${chartId} has no current reality`);
    const lines = reality?.observations ?? [];
    if (lines.length >= 50 && lines.filter((l) => LOG_LINE.test(l)).length / lines.length >= 0.8) logShaped.push(chartId);
  }
  return { conforms: problems.length === 0, charts: chartEntities.length, skipped: s.skipped, logShaped, problems: problems.slice(0, 20) };
}
