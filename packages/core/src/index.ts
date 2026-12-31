export { type Block, BlockError, getBlock, parseBlocks, setBlock } from "./blocks";
export { type ContextItem, type ContextSection, renderContext } from "./memory/context";
export {
  checkFormat,
  FORMAT_KEY,
  FORMAT_VERSION,
  type FormatCheck,
} from "./memory/format";
export { type Redaction, redactSecrets, redactValue } from "./memory/secrets";
export { type Note, parseLinks, parseNote, type WikiLink } from "./notes/note";
export {
  type Candidate,
  CONFIDENCE,
  decide,
  isUnsafeCwd,
  normalizeRemote,
  pathSignal,
  type Resolution,
  type Signal,
} from "./project/resolve";
export {
  assertProjectId,
  lockPath,
  RevisionConflict,
  readDoc,
  withProject,
  writeDoc,
} from "./store/docs";
export {
  appendEvent,
  type Checkpoint,
  type CosmosEvent,
  EVENT_VERSION,
  KEPT_KEYS,
  loadCheckpoint,
  readEvents,
  saveCheckpoint,
} from "./store/events";
export { assertRelative, LockTimeout, utf8Length, type VaultFs } from "./store/fs";
export { MemoryVaultFs } from "./store/memory-fs";
export { type Revision, revisionOf } from "./store/revision";

/** Rough, model-agnostic token estimate (≈ 4 characters per token). */
export function estimateTokens(text: string): number {
  return Math.ceil([...text].length / 4);
}
