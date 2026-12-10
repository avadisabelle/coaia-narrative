/**
 * This package's records as the shared structural tension chart contract.
 *
 * The contract lives in @medicine-wheel/ontology-core (jgwill/medicine-wheel#199,
 * published in 0.31.0). It was taken from this package's own read contract at 618016b:
 * the same entity kinds, naming scheme, classification and selectors. ./contract.ts and
 * ./jsonl-records.ts now re-export it, so there is one definition for both packages.
 *
 * What this module adds is the step from the writer's in-memory graph (KnowledgeGraph,
 * where an entity may carry no `type`) to the contract's store, and from there to the
 * shared chart shape the Medicine Wheel reads (its StructuralTensionChart).
 *
 * Pure, like ./contract.ts: no fs, no process, no network, no server. The dependency runs
 * coaia-narrative → @medicine-wheel/ontology-core, never the reverse.
 */

import type { Entity, KnowledgeGraph, Relation } from './types.js';
import {
  checkChartStore,
  storeFromRecords,
  wheelChartFromStore,
  wheelChartsFromStore,
} from '@medicine-wheel/ontology-core/stc-contract';
import type {
  ChartStoreCheck,
  ParsedStore,
  StoreEntity,
  StoreRelation,
  WheelChart,
} from '@medicine-wheel/ontology-core/stc-contract';

/**
 * An entity as a store record: `type: 'entity'`, unless it is a beat this package
 * keeps in the legacy top-level `narrative_beat` dialect, which stays as it is.
 */
export function entityToRecord(entity: Entity): StoreEntity {
  const type = entity.type === 'narrative_beat' ? 'narrative_beat' : 'entity';
  return { ...entity, type } as StoreEntity;
}

export function relationToRecord(relation: Relation): StoreRelation {
  return { ...relation, type: 'relation' } as StoreRelation;
}

/** The writer's graph as the contract's store. Every record keeps its metadata, unknown keys included. */
export function graphToSharedStore(graph: KnowledgeGraph): ParsedStore {
  return storeFromRecords([
    ...graph.entities.map(entityToRecord),
    ...graph.relations.map(relationToRecord),
  ]);
}

/**
 * One chart in the shared chart shape (Medicine Wheel's StructuralTensionChart): its
 * steps are everything the chart holds, flat steps and telescoped children, each with
 * its status, due date and delay. Narrative beats, the MMOT trail and a step's progress
 * observations have no place in that shape and stay in the records.
 */
export function graphChart(graph: KnowledgeGraph, chartId: string): WheelChart | undefined {
  return wheelChartFromStore(graphToSharedStore(graph), chartId);
}

/** Every chart of the graph in the shared chart shape, in store order. */
export function graphCharts(graph: KnowledgeGraph): WheelChart[] {
  return wheelChartsFromStore(graphToSharedStore(graph));
}

/** Check the graph against the shared contract's schemas. */
export function checkGraph(graph: KnowledgeGraph): ChartStoreCheck {
  return checkChartStore(graphToSharedStore(graph));
}
