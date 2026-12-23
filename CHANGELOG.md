# Changelog

All notable changes to COAIA Memory will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.29.1] - unreleased

### A save takes a time proportional to the store

avadisabelle/coaia-narrative#64. Before each write, the preservation check looks for every record of the
file in what is about to be written. It searched the whole list again for each record, so the time grew
with the square of the store: 12.7 s for one GitHub comment on a store of 8,213 records. It now indexes
the records once, and the same comment takes 1.2 s. What is written, and what is refused, is unchanged.

## [0.29.0] - 2026-12-19

### Charts read through @medicine-wheel/ontology-core 0.34.x

jgwill/medicine-wheel#206. The wheel's own chart document now keeps a chart's steward, co-stewards, live
Mission and Mission history, under the same stc contract version 2 this package reads. The dependency
moves from `^0.32.0` to `^0.34.0`, so a project that installs this package with Miadi or the wheel holds
one ontology-core. In 0.x the middle number breaks a `^` range, so this is a minor release. Charts this
package reads and writes are unchanged.

## [0.28.1] - 2026-12-14

### The steward and Mission readers are published from `coaia-narrative/contract`

0.28.0 moved to `@medicine-wheel/ontology-core` 0.32.x and re-exported `STC_CONTRACT_VERSION`, which is 2,
but not the names version 2 adds. A reader that takes the contract from `coaia-narrative/contract`, as
Asterion's mapper does, could not read a chart's steward or its Missions. The module now re-exports
`MISSION_ENDINGS`, `stewardsOf`, `missionEnded`, `liveMissionOf`, `missionHistoryOf`, `missionsOfChart`,
`missionProblems`, `beginMission` and `endMission`, and the types `StewardRecord`, `MissionRecord`,
`MissionEnding` and `SessionRecord`. They are the shared functions, and `test-shared-contract.js` reads the
wheel's `fixtures/stc/missions.jsonl` through them.

## [0.28.0] - 2026-12-13

### Charts read through @medicine-wheel/ontology-core 0.32.x

jgwill/medicine-wheel#199. `@medicine-wheel/ontology-core` 0.32.0 is stc contract version 2: a chart may
name its steward and co-stewards (`metadata.steward`, `metadata.coStewards`), its live Mission
(`metadata.mission`) and its ended Missions (`metadata.missionHistory`). The dependency moves from
`^0.31.0` to `^0.32.0`, so a project that installs this package with Miadi or the wheel holds one
ontology-core. In 0.x the middle number breaks a `^` range, so this is a minor release.

Charts this package writes are unchanged. A chart that carries the new fields is read and checked
with them: `checkChartStore` reports a live Mission that has ended, an ended one with no ending, a
history out of order, and one Mission on two charts.

## [0.27.0] - 2026-12-13

### Charts read through the shared contract in @medicine-wheel/ontology-core

jgwill/medicine-wheel#199, Phase 1. The read contract this package published at 618016b
is now the shared structural tension chart contract in `@medicine-wheel/ontology-core`
0.31.0 (subpath `/stc-contract`), so Medicine Wheel, COAIA Narrative and their readers
classify and read a chart store with one definition.

- `src/jsonl-records.ts` re-exports the shared classification (`isEntityRecord`,
  `isLegacyNarrativeBeatRecord`, `isRelationRecord`, `normalizeLegacyNarrativeBeat`). The
  writer still imports them from here.
- `coaia-narrative/contract` re-exports the shared kinds, naming scheme, parser and selectors
  under the names it always had. `CONTRACT_VERSION` stays 2: no shape a reader sees changed.
  `storeRevision`, `revisionOf` and `checkStore` stay here. New on it: `STC_CONTRACT_VERSION`,
  `stepStatusOf`, `openDelayOf`, `checkChartStore`.
- `src/shared-contract.ts` (also on `coaia-narrative/contract`): `graphToSharedStore`,
  `graphChart`, `graphCharts`, `checkGraph`. The writer's graph as the shared store, and its
  charts in the shared chart shape (Medicine Wheel's `StructuralTensionChart`).
- `test-shared-contract.js` (in `npm test`): one definition, agreement with the writer on the
  shared fixture and on `samples/`, every record parsing to itself through the shared schemas,
  and a Medicine Wheel chart read and written here unchanged. No server, network or store file.
- New dependency `@medicine-wheel/ontology-core` `^0.31.0`, which accepts 0.31.x only. A
  consumer that also depends on ontology-core 0.31.x then installs one copy, and the suite's
  patch releases reach this package. The dependency runs coaia-narrative → ontology-core. No
  MCP tool, CLI command, record or file format changed.

## [0.26.1] - 2026-10-26

### 🗣️ The method's words: tension resolves

William, 2026-10-26: "Structural Tension GAP ... that fucking gap you agent puts here and
there... ensure that is not into the specification, code or whatever". Lane K9a2 of the Mino
witness seat's plan (`261026-factory-next-step-lane.md`, row K9), following K9a, which cleared
`rispecs/` in f27ca6c.

- The space between current reality and the desired outcome is now named tension or
  discrepancy, which action steps resolve, in every text a model or a person reads: the packaged
  skill (`src/skill.ts`), `llms.txt`, `llms-full.txt`, `README.md`, `CLAUDE.md`,
  `test-environment/CLAUDE.md`, the `.github` prompts, `docs/`, `schema/` (READMEs, relation
  examples, the basic chart example) and the evaluation and analysis documents. 47 sentences
  were rewritten, each keeping its meaning.
- Current reality is stated as fact, never "honest", in each sentence rewritten here.
- The issues handler's documentation context reads "Documentation request - knowledge not yet
  shared".
- No identifier, MCP tool, field, flag or schema property changed. The remaining matches in
  the repository are William's own words, kept as he wrote them: his note in `CLAUDE.md` and the
  quotation above.

## [0.26.0] - 2026-10-25

### 🗣️ A delay names the follow-up prompt composed when it was chosen

At the date a delay comes due, a talking circle takes up a prompt composed when the delay was
chosen. What is rehydrated is that prompt, "potentially with the session" (William, Episode 297
screenwalk, V1 and V2).

- `delayResolution` takes `followUpPrompt`: `address` (required, refused unless it begins with
  `miadi-`, stored as given, e.g. `miadi-prompt:ceremony/<name>@<v>`), `text` and `composedBy`
  (optional). `composedAt` is set by the tool, equal to the delay's `chosenAt`.
- A re-delay moves the open record into `delayedResolutionHistory` with its follow-up prompt.
- `listDelayedResolutions` carries `followUpPrompt` (or `null`) on each entry.
- `endDelayedResolution` with outcome `rehydrated` returns `followUpPrompt` (or `null`) beside
  `resumeCommand`, `trace` and `rehydrateWith`. A delay with a follow-up prompt and no session
  ends as `rehydrated`. A delay with neither still ends as `rehydrated` with both `null`: the
  package never refused that case and keeps it.
- MCP: `delay_resolution` gains `followUpPrompt` (`address` required); `delay_resolution` and
  `end_delayed_resolution` name the address in their text.
- CLI: `cnarrative delay … --follow-up-prompt <addr> [--follow-up-text <text>] [--follow-up-by
  <who>]`; `delayed` and `end-delay` show the address. `--follow-up-text` or `--follow-up-by`
  without `--follow-up-prompt` is refused.
- Data model schema: `delayedResolution.followUpPrompt`, address pattern `^miadi-`.
- `FollowUpPrompt` is exported as a type from `coaia-narrative/writer`.

Design: miadi-chronicle Episode 297, `delayed-resolution-design-261019.md`, section "The
follow-up prompt", lane L4 of the feedback map, commit 27e8025e.

## [0.25.0] - 2026-10-20

### 🔁 A delay's session carries its LLMOps trace and the prompt that rehydrates it

A delay named its session by id, cwd and resume command. Bringing a session back also needs its
LLMOps record and the pinned prompt version that rehydrates it, as `@miadi/llmops` 0.1.0 prints
them (`llmops rehydrate --domain <d> --trace <T> --mission miadiRun-<name>.v<N>`,
jgwill/Miadi#829).

- `session` takes two optional strings, `trace` and `rehydrateWith` (the design's
  `rehydrate_with`). Each is refused unless it begins with `miadi-`, and is stored as given:
  resolving an address is the LLMOps package's work, not the chart's.
- `endDelayedResolution` with outcome `rehydrated` returns `trace` and `rehydrateWith` beside
  `resumeCommand` (each `null` when the session named none). `end_delayed_resolution` names them
  in its text.
- MCP: the `delay_resolution` schema gains `session.trace` and `session.rehydrateWith`.
- CLI: `cnarrative delay … --session-id <id> --trace <addr> --rehydrate-with <addr>`;
  `delayed` and `end-delay` show them. Either flag without `--session-id` is refused.
- Data model schema: `session.trace` and `session.rehydrateWith`, pattern `^miadi-`.

### 💬 `mark_action_complete` says when it ended a delay

Completing a delayed step ended its delay as `resolved` (0.24.1) while the tool's text said only
that the step was complete. The text now adds the delay's `resolveBy`, who chose it, and who
ended it. `markActionStepComplete` returns the delay record it ended, or `null`.

Design: miadi-chronicle Episode 297, `delayed-resolution-design-261019.md` (AgentSessionRef,
commit c06b57cd).

## [0.24.1] - 2026-10-19

### ✅ Completing a delayed step ends its delay, as resolved

Design rule 4b, added during the build after the coaiajs lane found a completed step left its
delay open. `markActionStepComplete` (the `mark_action_complete` tool) and
`setActionStepCompletion(step, true)` now close an open `delayedResolution` with
`outcome: "resolved"`, `endedBy` set to whoever completed the step, and `endNote: "completed"`.
Resolution reached is the third way a delay ends, next to `rehydrated` and `released`.

- `mark_action_complete` takes an optional `completedBy`; without it, `endedBy` is
  `"mark_action_complete"`. The library methods take `{ completedBy }`.
- `cnarrative complete <step> --by <who>` closes it the same way.
- The GitHub writer passes the person who checked the task-list item (`@login`).
- `end_delayed_resolution` still accepts only `rehydrated` and `released`; `resolved` comes from
  completion alone. Pure helper: `closeDelayOnCompletion(metadata, completedBy)`.
- Data model schema: `resolved` joins the `outcome` enum.

Design: miadi-chronicle Episode 297, `delayed-resolution-design-261019.md`, rule 4b.

## [0.24.0] - 2026-10-19

### ⏸️ Delayed resolution: a step can carry the choice to wait

A due date says when a step is wanted. It did not say that someone chose to wait for it. A step
now carries `metadata.delayedResolution`: `chosenAt`, `chosenBy`, `resolveBy`, `reason`,
`primaryChoice` (what the delay serves; the chart's desired outcome, copied at the time of
choosing, unless given), `wakeOn` (event cues, in words) and `session`, the agent session to
rehydrate (`sessionId`, `agent` defaulting to `claude`, `host`, `cwd`, `tmux`, `resumeCommand`,
`inventoryRecord`). Ending a delay adds `endedAt`, `endedBy`, `outcome` (`rehydrated` or
`released`) and `endNote`.

- Library: `delayResolution(actionStepName, …)`, `listDelayedResolutions({ dueWithinDays,
  includeEnded })`, `endDelayedResolution(actionStepName, { endedBy, outcome, endNote })`, and
  `describeActionStep(name)`. Pure readers in `src/delayed-resolution.ts`, re-exported from
  `coaia-narrative/writer`: `deriveStepStatus`, `openDelayOf`, `isOwed`, `daysRemaining`.
- MCP tools (in `STC_TOOLS`): `delay_resolution`, `list_delayed_resolutions`,
  `end_delayed_resolution`. CLI: `cnarrative delay`, `delayed`, `end-delay`.
- The step reference works for both kinds of step: a written step (`chart_123_action_1`) and a
  telescoped step, named by its chart (`chart_123`, `chart_123_chart`) or its desired outcome
  (`chart_123_desired_outcome`), where its record lives. A chart with no parent is a primary
  choice, not a step, and is refused.
- Rules: choosing a delay sets the step's due date to `resolveBy` (a telescoped step's chart
  too). A completed step cannot be delayed, and `resolveBy` must be in the future. Delaying again
  moves the earlier record, open or ended, into `delayedResolutionHistory`; nothing is
  overwritten. Ending keeps the record. A delay whose `resolveBy` has passed is `owed`, and the
  listing says so with `daysRemaining`. A `rehydrated` end gives back the session's
  `resumeCommand`; a claude session that names its `cwd` gets `cd <cwd> && claude --resume <id>`.
- Status: `completionStatus` is unchanged. A derived status (`completed`, `delayed`, `pending`)
  is reported by `get_action_step` (which now answers for a written step too), `get_chart` and
  `get_chart_progress` (`steps`, `delayedActions`), `list_active_charts` (⏸️ with the date, and
  "owed"), and the CLI's `list`, `view` and `progress` views.
- GitHub projection: `deriveGithubProjectStatus` now returns the `Delaying Resolution` status it
  already declared, while the chart itself or one of its telescoped steps carries an open delay,
  and stops once the delay ends.
- `delayedResolution.session` is the session to bring back. It is distinct from
  `metadata.source.sessionId` (and `session_id`), the session that wrote the entity, which the
  GitHub projection's `session_id` field keeps reading. The two can name different sessions.
- Data model schema: `delayedResolution` and `delayedResolutionHistory` in entity metadata.

Design: miadi-chronicle Episode 297,
`2026-07-24-episode-297-mino-bimaadizi-daa-stc-bot-ceremony/delayed-resolution-design-261019.md`.

## [0.23.0] - 2026-10-07

`appendActionStep(chartId, title, { dueDate })`: a step can carry its own due date; without one
it inherits its chart's, as before. Miadi's `/api/stc/charts` `add-action` passes the caller's
`dueDate` through it (P4). Ref: jgwill/Miadi#679.

## [0.22.0] - 2026-10-06

### ✏️ What a chart panel edits, through the writer

Three manager methods so a service that edits charts by hand (Miadi's `/stc-config` panel) can
stop rewriting files itself: `setActionStepCompletion(step, complete)` (un-completing keeps the
earlier "Completed:" line as history), `updateActionStepTitle(step, title)` (a telescoped step's
title is its chart's desired outcome), and `replaceObservation(entity, index, text)`.
Ref: jgwill/Miadi#679.

## [0.21.0] - 2026-10-06

### 🔭 A telescoped step is one unit of work, whichever side names the link

`getWork` listed a flat step and the child chart it was telescoped into as two items.
A step and its child are now one item, the step, carrying `childChartId`. The link is read from
either side: the child names its step (`parentActionStep`, what `telescopeActionStep` writes), or
the step names its child (`telescopedChartId` or `telescopedToChartId`, what Miadi's editor and
the visualizer write). `get_chart_progress` counts by the same rule, so the two agree. New
selectors: `getTelescopedSteps(store, chartId)` and `isChartComplete(store, chartId)` (the chart
or its desired outcome). Ref: avadisabelle/coaia-narrative#52, miadisabelle/asterion#9.

## [0.20.0] - 2026-09-30

### 🔭 A sub-issue is a telescoped chart, and a comment can carry its words

- `recordGithubSubIssueEvent` and `githubSubIssueEventFromPayload` (GitHub's `sub_issues` webhook,
  in GitHub's shape or Miadi's flattened one). The sub-issue's chart gets `metadata.parentChart` and
  a level one deeper, its desired outcome advances toward the parent's, and the parent's current
  reality says who linked it. A removal unlinks only from the parent it names. A chart made from a
  link is a `stub` until the issue's own event fills in its title and task list. An issue's
  repository is read from its own URL, never guessed from the delivery.
- `KnowledgeGraphManager.linkChildChart` / `unlinkChildChart`: re-parenting drops the old edge and
  re-levels descendants; a cycle is refused.
- Comments are their own actions (`comment.created`, `comment.edited`, `comment.deleted`), keyed by
  comment id. `{ commentText: 'include' }` records the words; an edit replaces the line and a
  deletion removes it. The default stays author-only, as in 0.19.
- Text is clipped on code points, so an emoji at the boundary is never halved into a lone
  surrogate (which Postgres `jsonb` refuses).

Found in review: miadisabelle/asterion#9.

## [0.19.2] - 2026-09-28

### 🗣️ An issue that talks about tool calls still gets its chart

The store refuses text carrying tool-call tags (`<invoke`, `<parameter`, closing tags of this
package's argument names), because in a chart an agent wrote they mean a call that failed to parse.
A GitHub issue *about* tool calls carried the same text as words, so `recordGithubIssueEvent` threw
on it and that issue never got a chart. The writer now records a person's text with the opening
bracket of those tags written as `‹`; the guard is unchanged for everything else. Also: two new
task-list items with one title become one step, not two. Found in review (miadisabelle/asterion#9).

## [0.19.1] - 2026-09-28

### ✅ Completing a flat action step no longer completes its chart

`markActionStepComplete` marked the step's chart complete too. That is right for a telescoped
step, which is a whole sub-chart, and wrong for a flat step, which is one step of its chart:
checking one item of a three-item GitHub task list made the issue's chart read as done. Found on
the first real issue the webhook recorded (jgwill/dummass#31). A flat step now completes itself
and flows into its own chart's current reality as `Completed: …`; a telescoped step behaves as
before.

## [0.19.0] - 2026-09-28

### ✍️ `coaia-narrative/writer`: other services write through this package

Services that needed to write a chart store wrote the JSONL by hand, because the only writer was
the MCP server and importing the package started it. Miadi's GitHub webhook was one: it appended a
line per issue event to one chart per repository, and the files drifted from what this package reads.

- New export `coaia-narrative/writer`: `KnowledgeGraphManager` without a server, plus
  `recordGithubIssueEvent`, `githubIssueEventFromPayload` (GitHub's payload or Miadi's flattened
  one) and `parseTaskList`. One issue is one chart, found by `metadata.github.issue`; its task list
  is the action steps; close resolves, reopen reactivates; comments are credited to their author
  and their text is never copied.
- `createStructuralTensionChart` takes `{ orientation: 'flag' }` to keep a problem-framed outcome a
  person wrote elsewhere, marked with `metadata.orientation`, instead of refusing it. The default is
  unchanged: a chart written by hand is still refused and taught.
- New manager methods: `findChartByGithubIssue`, `updateChartMetadata` (status, orientation) and
  `appendActionStep` (a plain step shaped like the ones written at creation).
- Chart ids no longer collide when several charts are made in one millisecond; `createEntities`
  skipped the second name silently and merged them.
- `coaia-narrative/contract` gains `checkStore`: whether a file follows this package's shape, and
  which charts hold an event log instead of an assessment.
- The entity schema describes `metadata.status` and `metadata.orientation`.
- `test-writer.js`, 27 checks, joins `npm test`.

## [0.18.0] - 2026-09-28

### 🌉 A save can also reach Asterion

Every chart write made through the MCP server funnels through one save. With `COAIA_ASTERION_URL`,
`COAIA_ASTERION_TOKEN` and `COAIA_ASTERION_PROJECT` set, each of those saves is followed by one POST
of the memory file to Asterion's ingest door (`POST /api/ingest/coaia-narrative`), so a chart an
agent writes appears on the Asterion site without anyone running an importer
(miadisabelle/asterion#9). The `cnarrative` CLI writes the file directly and does not post.

- The file is written first and stays the record. The post is not awaited by the tool call and never
  raises: a failure is one line on stderr.
- Posts do not overlap. Saves made while one is in flight collapse into a single follow-up carrying
  the latest file, so a burst of writes sends at most two requests and the last is current.
- None of the three names set: no network at all, exactly as before. Some set: off, and says which
  are missing when the server starts. A value carrying an unexpanded shell variable, a URL carrying
  a user or password, plain http to any host but loopback, or a project key Asterion would refuse
  also keeps it off.
- A post waits up to 60 s (`COAIA_ASTERION_TIMEOUT_MS`), the door's own limit, and never follows a
  redirect.
- `npm test` now runs with the four `COAIA_ASTERION_*` names removed, so a shell configured for the
  bridge never posts test charts to a real Asterion.
- `test-asterion-bridge.js` covers all of it against a local door, including a refusing door and an
  unreachable one, and joins `npm test`.

### 📝 Documentation

- `CLAUDE.md` gave the `COAIA_TOOLS` default as `STC_TOOLS,init_llm_guidance`. The code's default,
  `src/tool-groups.ts`, also enables `NARRATIVE_TOOLS`. A config copied from the old line silently
  lost `create_narrative_beat`.

## [0.17.0] - 2026-09-22

### 👁️ Narrative beats name perspectives, not universes

The engineer, ceremony and story_engine readings of a beat are perspectives on one event
(avadisabelle/coaia-narrative#56).

- `create_narrative_beat` takes `perspective_types`. `universes` is still accepted as a deprecated
  alias. One of the two is required.
- New beats are written with `metadata.perspective_types` and the values `engineer`, `ceremony`,
  `story_engine`. The observation line reads `Perspectives: …`.
- Beats written before this release keep `metadata.universes` and their `-world` values. The
  preservation check still protects that key. Every reader (`list_narrative_beats`, the CLI, the
  Markdown export, beat telescoping) reads `perspective_types` first, falls back to `universes`, and
  maps `engineer-world` / `ceremony-world` / `story-engine-world` to the bare values.
- Tool descriptions, `init_llm_guidance`, the installed skill, the README and the shipped schemas say
  "perspective". The data-model schemas add `perspective_types`, mark `universes` deprecated, and
  describe `timestamp` as the time the beat was recorded.

## [0.16.2] - 2026-08-11

### 🛑 A `--memory-path` carrying an unexpanded shell variable is refused

A seat booted with `MIADI_MINO_STCBOT_TRIAGE_CHART_MEMORY_PATH` unset. Its `.mcp.json` handed this
server the placeholder verbatim, and the server started happily and wrote a live structural tension
chart into a file literally **named** `${MIADI_MINO_STCBOT_TRIAGE_CHART_MEMORY_PATH}` in whatever
directory it was launched from. Nothing failed. The charts were simply somewhere nobody would look,
and it took a second seat auditing the boot to find them.

Fatal rather than a warning, because of the sibling case: a variable set to a path that does **not
exist** starts this server **clean and empty**, and the seat reports its whole store lost. A store is
the one input where "start anyway" is never the kind answer.

`$` stays legal in a filename — only a literal `${` is refused, because a caller writing that is
quoting a shell they expected to have run. `test-unexpanded-memory-path.js` holds it, including the
assertion that matters most: **no literally-named file is created**.

Same family as 0.16.1 — a surface that answers without saying what it did.

## [0.16.1] - 2026-08-11

### 🗣️ An argument this package does not know no longer vanishes into a success

A seat telescoped a chart and passed `actionSteps` — the name its sibling
`create_structural_tension_chart` uses for exactly that concept. The real parameter on
`telescope_action_step` is `initialActionSteps`. The call returned success, the child chart was
born with **zero** steps, and `get_chart_progress` then read `0/0`. Nothing said a word, so the
next several turns were spent reporting a working package as broken — because a success that did
less than it was asked is indistinguishable from a success that did everything.

Three changes, all additive:

- **`actionSteps` is accepted as an alias for `initialActionSteps`.** Two sibling tools naming
  one concept differently is the trap; the alias closes it without renaming anything.
- **Unknown arguments are named in the result.** They are still not fatal — they never were, and
  making them so would break callers — but a call that ignored something now says so:
  `⚠️ Ignored unrecognised argument(s): …`. Applied to `create_structural_tension_chart`,
  `telescope_action_step` and `add_action_step`, the three write paths where a dropped argument
  costs a record.
- **`validate()` reports every problem at once.** It returned on the first one, so two missing
  required fields meant learning the schema across three exchanges. That drip is what makes a
  correctly-behaving tool read as broken.

Also fixed: `elementsOfPerformance` was read by the `create_structural_tension_chart` handler but
absent from its validation schema — it would have been reported as unrecognised while being
honoured.

`test-silent-argument-drop.js` holds all of it, and runs in `npm test`.

## [0.15.0] - 2026-07-31

### 🛡️ A malformed call no longer becomes chart content

A call whose argument tags did not parse did not fail — the raw call text arrived as the value
and was stored verbatim as the observation body. Seven observations in one live store carried
tails like `…landed on day-04's address.</currentReality>` followed by
`<parameter name="dueDate">2026-07-31T12:00:00Z`: a closing tag and a parameter block, persisted
as if they were prose, and rendered ever since by the visualizer, `list_active_charts`, the
chronicle surface, and any agent reading the chart to decide what to do next.

The check now lives at the write boundary, because anything that reaches the JSONL is already in
every reader's render.

#### Added

- **`src/argument-hygiene.ts`** — refuses a text body carrying plainly unparsed call syntax:
  tool-call machinery (`<parameter …>`, `<invoke …>`, `<function_calls>`, in any namespace), and
  bare closing tags for argument names. The argument vocabulary is gathered from the tool schemas
  themselves, so it cannot drift from the tools. The report names the **earliest** fragment — the
  point where prose ended and call text began — so the caller sees where to look.
- **`update_chart_due_date`** — the date a chart is due can now be changed after creation.
  `update_desired_outcome` and `update_current_reality` could already reach both halves of the
  tension; the date could only be moved by hand-editing a JSONL that several MCP instances write
  with no lock, which is how a hand-edit becomes a lost write. The chart and its desired outcome
  move together, the change is recorded as an observation on the chart, and open action steps keep
  their dates unless `redistributeActionSteps` is asked for — the count still falling after the
  new date is reported either way.
- **`scripts/scrub-unparsed-call-syntax.mjs`** — finds observations already carrying leaked call
  text across JSONL stores. Reports by default and exits non-zero; `--fix` truncates each body at
  the point the prose ended and drops what is left empty, writing a timestamped backup first. It
  imports the server's own detector, so the report and the refusal cannot disagree.

#### Changed

- `handleToolCall` scans every argument before any tool runs and returns `isError` naming the
  argument path and the fragment, so the caller can retry.
- `KnowledgeGraphManager` refuses the same bodies at `createEntities`, `addObservations`,
  `createStructuralTensionChart`, `updateCurrentReality`, `updateActionProgress`,
  `updateDesiredOutcome`, and `performMmotEvaluation` — before the graph is loaded, so a refusal
  leaves the store untouched and a batch with one bad body lands none of it. Callers that reach
  the manager directly, such as the CLI, are covered by the same rule.
- A malformed call is diagnosed before its content is judged: no creative-orientation coaching on
  a fragment of XML.

Ordinary angle brackets still write: `<div>`, `a < b`, `<rootDir>` are prose. Prose that quotes
tool-call syntax while describing this defect is refused along with the real thing — a deliberate
trade, since a refusal is loud and recoverable while a silent write is neither.

## [0.14.1] - 2026-07-29

### 🩹 A chart's own work is visible again

`list_active_charts` and `get_chart_progress` each saw one half of a chart's structure and
declared neither. A chart holds its work in two shapes — `action_step` entities on the chart
itself, and telescoped child charts — and each tool counted only one shape.

- **`list_active_charts`** built its tree from charts alone (masters at `level === 0`, children
  at `level > 0`). `action_step` entities never entered the render, so a master with no child
  chart printed `(No action steps yet)` however many steps it held. Measured on a 20-chart
  store: 45 action steps across 9 charts were absent from the output.
- **`get_chart_progress`** counted only `action_step` entities, so a chart whose work was
  telescoped into sub-charts reported `0/0` while holding real results. Three charts in that
  same store reported `0/0` while carrying child charts.

#### Changed

- `listActiveCharts()` returns each chart's own `actionSteps` and its `parentActionStep`.
- `getChartProgress()` counts telescoped child charts as units of work alongside `action_step`
  entities; a child chart is complete when its `desired_outcome` is. A child telescoped out of
  one of the chart's own steps is counted **through that step**, never twice.
- The renderer draws both shapes, marks completed steps ✅, labels child charts
  `(Telescoped Chart)` rather than `(Action Step)` — the two were indistinguishable — and shows
  a telescoped step once, on the chart line, with `← <originating step>` provenance.

Progress figures move as a result. On the reference store one master went from a reported 38%
to 33% — not a regression: the denominator finally includes work that was always there.

## [0.13.4] - 2026-05-26

### ✨ Asterion: Deep Research Foundations & Session Lineage Metadata

**Issues:** #39, #40 | **Parent:** jgwill/coaia-agent#27

Added support for tracking research packet context and conversation branching metadata to enable Atlas Chronicle workflows and session lineage reconstruction.

#### New Metadata Types

- **`metadata.foundation`** - Deep Research Foundations metadata for tracking:
  - Research packet roots and types (e.g., `atlas-chronicle`)
  - GitHub issue references (parent, baseline, inquiry, protocol, schema, visualizer)
  - Expected vs. produced artifacts
  - Evaluation status: `expected | delegated | produced | evaluated`
  - Privacy classification: `public-safe | private | mixed`
  - Publication workflow status: `planned | draft | reviewed | published`
  - Associated commit handles

- **`metadata.sessionLineage`** - Hermes session lineage tracking:
  - Platform identification (telegram, hermes, slack)
  - Parent chart and source beat references
  - Original and branch session IDs
  - Branch index and copied message count
  - Branch purpose and related issues
  - Handoff state: `requirements-created | implementation-ready | returned-to-parent`

#### Schema Updates

- Added `DeepResearchFoundationMetadata` interface to TypeScript types
- Added `HermesSessionLineageMetadata` interface to TypeScript types
- Updated `EntityMetadata` with optional `foundation` and `sessionLineage` fields
- Extended JSON Schema definitions in `schema/data-model/entity.json`
- Extended complete schema in `schema/data-model-complete.json`

#### Backward Compatibility

- All new fields are optional - existing charts continue to work unchanged
- JSONL preservation logic automatically handles new metadata (immutable like `github`)
- No migration required - new metadata populated only on new/updated entities
- Test coverage confirms preservation across read/write cycles

#### Testing

- Added comprehensive test fixtures for both metadata types
- 17 new test assertions verify nested objects, arrays, and enum values survive JSONL round-trips
- All 30 metadata preservation tests pass (13 legacy + 17 new Asterion tests)

#### Use Cases

This enhancement enables:
- Atlas to delegate research packets with clear artifact expectations
- Comparing expected vs. produced research deliverables
- Tracking evaluation and publication status for research work
- Reconstructing Hermes conversation branch maps from metadata
- Parent-child session traceability without parsing transcripts
- Implementation readiness tracking across branch handoffs

## [0.6.0] - 2026-01-03

### ✨ Major Feature: CLI Visualizer

- **NEW: `cnarrative` Command** - Human-friendly CLI for chart visualization
  - `cnarrative list` - Visual hierarchy of all charts with progress bars
  - `cnarrative view <chartId>` - Detailed chart information
  - `cnarrative stats` - Summary statistics (supports --json output)
  - `cnarrative progress <chartId>` - Detailed progress report
  - Rich visual formatting with Unicode box drawing
  - Smart date formatting (due today, overdue, days remaining)
  - Progress bars for completion tracking
  - Word wrapping for long text

### 📚 Documentation

- Added comprehensive CLI_GUIDE.md
- Updated README with CLI quick reference
- Added example workflows and troubleshooting

### 🎨 Visual Elements

- Status indicators: ✅ ⏳ 🔄 ⚠️
- Progress bars: ████████░░░░░░░░ 40%
- Smart date formatting with emoji indicators
- Hierarchical chart display
- Current reality summaries

### 🔧 Technical

- Separate CLI entry point (cli.ts)
- Shared memory loading utilities
- Added to package.json bin as `cnarrative`
- TypeScript compilation for CLI
- Zero additional dependencies (uses existing minimist)

## [2.4.0] - 2026-01-03

### 🔧 Breaking Changes

- **REMOVED `update_action_step_title`** - This tool was redundant and fundamentally broken. Since action steps are implemented as telescoped charts with `desired_outcome` entities, use `update_desired_outcome` with the action step's chart ID instead.

### ✨ Enhancements

- **Enhanced `update_desired_outcome`** - Now explicitly documented to work for BOTH master charts AND action steps. Simply provide the chart ID (whether master chart or action step chart).
- **Improved Error Clarity** - Tool descriptions now clearly explain that action steps are charts, not separate entity types.

### 📚 Migration Guide

**Before:**
```javascript
update_action_step_title("chart_123_desired_outcome", "New Title") // ❌ BROKEN
```

**After:**
```javascript
update_desired_outcome("chart_456", "New Title") // ✅ Works for action step charts
update_desired_outcome("chart_123", "New Title") // ✅ Works for master charts too
```

**How to find the chart ID for an action step:**
1. Run `list_active_charts` to see hierarchy
2. Each action step shows its chart ID (e.g., "ID: chart_456")
3. Use that chart ID with `update_desired_outcome`

## [2.3.0] - 2025-08-31

### 🚀 LLM-Intelligent Enhancement

**Key Features**:
- 🌊 Comprehensive LLM Guidance System
  - Build-time consolidated methodology documentation
  - `init_llm_guidance` tool with multiple formats (full, quick, save_directive)
  - Intelligent error handling with educational responses

- 🧠 Enhanced AI Interaction
  - Creative orientation validation
  - Delayed resolution principle enforcement
  - Problem-solving language detection
  - Comprehensive teaching messages with Robert Fritz's principles

- 📘 Documentation Improvements
  - Methodology warnings in tool descriptions
  - Intelligent error messages guiding LLMs
  - Self-documenting MCP server

### Technical Enhancements
- Updated server description to highlight LLM guidance
- Improved validation with educational error responses
- Added context extraction for current reality assessment

## [2.2.8] - 2025-08-29

### 🐛 Bug Fixes

- Resolved TypeScript type issue in `telescopeActionStepWithContext` method
- Added null coalescing to ensure proper type handling when extracting current reality from context

## [2.2.3] - 2025-08-25

### ✨ Enhancements

- **Progress-Based Reality Updates (v2.1.0 Enhancement)**
  - Added `update_action_progress` tool: Allows tracking progress on an action step without marking it complete, optionally updating current reality.
  - Added `update_current_reality` tool: Enables adding external observations directly to a chart's current reality.
  - Enhanced philosophical alignment: Supports "journey-aware" tracking, recognizing that reality changes throughout the creative process, not just upon completion.

- **Expanded Chart Management Tools**
  - Added `add_action_step` tool: Allows adding a strategic action step to an existing chart, which automatically creates a telescoped chart.
  - Added `remove_action_step` tool: Enables removal of an action step (and its associated telescoped chart).
  - Added `update_desired_outcome` tool: Provides a simple way to modify a chart's main goal.
  - Added `update_action_step_title` tool: Allows simple modification of an action step's title.

- **Improved User Experience**
  - The `list_active_charts` tool now provides a clear, hierarchical ASCII tree view of all active charts, enhancing navigation and overview.
  - Updated tool descriptions for traditional knowledge graph operations (`create_entities`, `add_observations`, `read_graph`, `open_nodes`) to guide users towards the new, more appropriate structural tension chart tools.

### 🐛 Bug Fixes

- Minor internal adjustments for version consistency and build stability.

## [2.0.0-rc.1] - 2025-08-14

### 🎯 Major Release Candidate - Structural Tension Charts

This release candidate represents a complete evolution from traditional knowledge graphs to creative-oriented memory systems based on Robert Fritz's structural tension methodology.

#### Added
- **Structural Tension Chart Architecture**
  - `structural_tension_chart` entity type for organizing creative processes
  - `desired_outcome` entities for clear, specific end results
  - `current_reality` entities for honest assessment of current state
  - `action_step` entities for strategic secondary actions with due dates
  - Automatic due date distribution between current time and chart deadline

- **Core Chart Management Tools**
  - `create_structural_tension_chart` - Create charts with outcome, reality, and action steps
  - `get_chart_progress` - Monitor advancement with completion percentages and next actions
  - `list_active_charts` - Overview of all charts sorted by level and due date
  - `mark_action_complete` - Complete actions with automatic current reality updates

- **Telescoping Functionality**
  - `telescope_action_step` - Break down action steps into detailed sub-charts
  - Proper due date inheritance from parent action steps
  - Hierarchical chart levels with parent-child relationship tracking
  - Maintains structural tension at every telescoping level

- **Advancing Pattern Support**
  - Completed actions automatically flow into current reality
  - Each completion changes structural dynamic and advances system toward desired outcome
  - Success builds momentum for continued advancement
  - Prevention of oscillating patterns through proper structural design

- **Enhanced Metadata System**
  - Due dates, completion status, and timestamps for all entities
  - Chart hierarchy tracking with parent chart and action step references
  - Creative phase support (germination, assimilation, completion)
  - Level tracking for telescoped chart organization

- **Creative Relations Framework**
  - `creates_tension_with` - Fundamental structural tension between reality and outcome
  - `advances_toward` - Action steps that advance system toward desired outcome
  - `telescopes_into` - Hierarchical chart relationships
  - `flows_into` - Completed actions updating current reality
  - `contains` - Chart container relationships

#### Enhanced
- **Knowledge Graph Foundation**
  - Extended existing entity/relation/observation architecture
  - Maintained full backward compatibility with traditional knowledge graph operations
  - Added metadata support to base Entity and Relation interfaces
  - Preserved all existing MCP tool functionality

- **Natural Language Interface**
  - Creative-oriented language patterns documented for AI assistant interaction
  - Conversation flow examples for chart creation, telescoping, and progress tracking
  - Anti-pattern language detection guidelines (avoiding problem-solving bias)
  - Educational guidance frameworks for teaching structural tension principles

#### Technical Improvements
- **TypeScript Implementation**
  - Strongly typed interfaces for all structural tension components
  - Compile-time validation of chart structure integrity
  - Enhanced error handling for chart operations
  - Modular architecture supporting extensibility

- **MCP Server Architecture**
  - Updated server name from "mcp-knowledge-graph" to "coaia-memory"
  - Version bump to 2.0.0 reflecting major functionality addition
  - All tools exposed through standard MCP interface
  - Maintained compatibility with Claude Code CLI and other MCP clients

- **Data Persistence**
  - JSONL format preservation for knowledge graph data
  - Atomic operations for chart creation and updates
  - Transactional integrity for telescoping operations
  - Efficient storage of hierarchical chart relationships

#### Documentation
- **Comprehensive Usage Examples**
  - Natural language interaction patterns for each tool
  - Chart creation scenarios with realistic desired outcomes
  - Telescoping examples showing due date inheritance
  - Progress tracking demonstrations

- **Creative Orientation Guidelines**
  - Focus on creation vs problem-solving language
  - Structural tension awareness principles
  - Advancing pattern recognition techniques
  - Anti-pattern detection and correction guidance

#### Testing & Validation
- **Test Environment Setup**
  - Pre-configured MCP client setup for easy testing
  - Sample structural tension charts with realistic data
  - Complete testing scenarios and usage instructions
  - Validation of core functionality with real user interactions

- **Real-World Validation**
  - Guitar learning chart creation and telescoping
  - Action completion tracking and reality updates
  - Cross-chart relationship management
  - Knowledge graph integration alongside structural tension charts

#### Changed
- **Package Identity**
  - Name: `mcp-knowledge-graph-mia` → `coaia-memory`
  - Description: Enhanced to reflect structural tension chart capabilities
  - Version: 1.0.3 → 2.0.0-rc.1
  - Author: Updated to J.Guillaume D.-Isabelle with Shane Holloman as contributor
  - Added Robert Fritz methodology attribution

- **Server Configuration**
  - Server name: "mcp-knowledge-graph" → "coaia-memory"
  - Updated console output to reflect creative orientation
  - Enhanced error messages with structural tension awareness

#### Removed
- None - Full backward compatibility maintained

### 🔧 Technical Details

#### Dependencies
- Maintained existing MCP SDK dependencies
- No breaking changes to existing API surface
- TypeScript configuration optimized for ES2020 target

#### Breaking Changes
- None for existing knowledge graph operations
- New tools added without affecting existing functionality
- Configuration changes only affect server name and version

#### Migration Guide
- Existing knowledge graph data fully compatible
- Update MCP server name in configuration: `mcp-knowledge-graph` → `coaia-memory`
- Add new structural tension tools to autoapprove list if desired
- No data migration required

### 🎉 Release Candidate Status

This RC demonstrates complete structural tension chart functionality validated through real-world testing. The system successfully:
- Creates meaningful structural tension charts
- Performs telescoping with proper due date inheritance  
- Tracks progress with automatic current reality updates
- Maintains advancing patterns through completion cycles
- Integrates seamlessly with traditional knowledge graph operations

**Ready for broader testing and feedback collection.**

**Next Milestone**: Guided chart creation system with quality validation and anti-pattern detection.

---

## [1.0.3] - 2025-08-08 (Pre-COAIA)

### Previous Version Notes
- Original MCP knowledge graph implementation by Shane Holloman
- Basic entity, relation, and observation management
- Standard MCP tool interface
- JSONL data persistence

*This version served as the foundation for COAIA Memory development.*
## [2.3.0] - 2026-02-13

### Schema Reorganization - Major Enhancement

#### Added
- **Hierarchical schema organization** with clear categorization
  - `schema/data-model/` - Core data structures (Entity, Relation, KnowledgeGraph, Storage Format)
  - `schema/tools/stc/` - Structural Tension Chart tools (12 tools)
  - `schema/tools/narrative/` - Narrative Beat tools (3 tools)
  - `schema/tools/knowledge-graph/` - Traditional KG tools (9 tools)
  - `schema/tools/system/` - System tools (1 tool)
  - `schema/examples/` - Usage examples and patterns

- **Consolidated data model schemas**
  - `schema/data-model-complete.json` - All data schemas in single JSON file
  - `schema/data-model-complete.yaml` - All data schemas in single YAML file

- **Central schema registry**
  - `schema/index.json` - Maps all tools, schemas, and categories
  - `schema/index.yaml` - YAML version of registry

- **Comprehensive documentation** (8 README files, 66k+ chars)
  - `schema/README.md` - Main navigation guide
  - `schema/data-model/README.md` - Complete data model documentation
  - `schema/tools/README.md` - Tools overview
  - `schema/tools/stc/README.md` - STC tools detailed guide
  - `schema/tools/narrative/README.md` - Narrative tools guide
  - `schema/tools/knowledge-graph/README.md` - KG tools guide with fork attribution
  - `schema/tools/system/README.md` - System tools guide
  - `schema/examples/README.md` - Examples documentation

- **Dual format support**
  - All schemas available in both JSON and YAML formats
  - Automatic conversion utility (`schema/convert-to-yaml.js`)

#### Changed
- Reorganized all tool schemas from flat structure to categorized directories
- Moved 24 tool schemas (48 files including YAML) to appropriate subdirectories
- Updated main README.md with Schema Documentation section
- Updated CLAUDE.md with Schema Documentation section

#### Fixed
- Schema organization now clearly shows what data and tools COAIA offers
- External applications can easily discover and implement COAIA schemas
- Clear attribution to Shane Holloman's mcp-knowledge-graph fork in KG tools README

#### For External Developers
- **Quick start**: Use `schema/data-model-complete.json` for all data schemas
- **Discovery**: Check `schema/index.json` for complete tool/schema registry
- **Navigation**: Start with `schema/README.md` for organized access
- **Format choice**: All schemas in both JSON and YAML

