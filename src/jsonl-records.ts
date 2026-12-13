/**
 * Record classification for the JSONL store — pure, no I/O.
 *
 * WHY THIS FILE EXISTS
 *
 * These predicates decide what a line in the store IS. They were private to
 * jsonl-preservation.ts, which cannot be imported by a renderer because its first line
 * is `import fs`. So the read contract re-implemented them by hand — and got it wrong:
 * it dropped the legacy `type:"narrative_beat"` dialect this package still writes and
 * reads, losing real beats AND reporting them as corruption.
 *
 * Classification has exactly one definition. Since jgwill/medicine-wheel#199 it is the
 * shared structural tension chart contract in @medicine-wheel/ontology-core, taken from
 * this file at 618016b. jsonl-preservation.ts imports it from here, so the writer
 * round-trips through it; contract.ts re-exports it, so a reader classifies identically;
 * and the Medicine Wheel reads with the same predicates.
 */

import type { Entity, JsonlRecord } from './types.js';
import { normalizeLegacyNarrativeBeat as normalizeShared } from '@medicine-wheel/ontology-core/stc-contract';

export {
  isEntityRecord,
  isLegacyNarrativeBeatRecord,
  isRelationRecord,
} from '@medicine-wheel/ontology-core/stc-contract';

export function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function removeUndefined<T extends Record<string, unknown>>(record: T): T {
  for (const key of Object.keys(record)) {
    if (record[key] === undefined) {
      delete record[key];
    }
  }
  return record;
}

/**
 * The older on-disk dialect normalized to an entity: a beat written with
 * `type:"narrative_beat"` at the top level, its narrative fields moved under metadata.
 * Still present in live stores, still round-tripped by serializeEntity.
 */
export function normalizeLegacyNarrativeBeat(record: JsonlRecord): Entity {
  return normalizeShared(record) as unknown as Entity;
}
