import { parseStoredArray, storeGet, storeSet } from "@/lib/storage";

// Reported-answer issue queue, stored only in this browser. All reads go
// through the safe storage wrappers and tolerate corrupted JSON.
export interface IssueRecord {
  id: string;
  timestamp: string;
  question: string;
  language: string;
  citation_entry_ids: string[];
  reason: string;
  note: string;
}

export const ISSUE_KEY = "adlai-issue-queue";
export const ISSUE_CAP = 50;
export const ISSUE_REASONS = ["wrong-law", "unclear", "translation", "other"] as const;

function normalize(raw: any): IssueRecord | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const str = (v: any) => (typeof v === "string" ? v : "");
  const id = str(raw.id) || `issue-${str(raw.timestamp) || "unknown"}`;
  return {
    id,
    timestamp: str(raw.timestamp),
    question: str(raw.question),
    language: str(raw.language),
    citation_entry_ids: Array.isArray(raw.citation_entry_ids) ? raw.citation_entry_ids.filter((x: any) => typeof x === "string") : [],
    reason: str(raw.reason),
    note: str(raw.note)
  };
}

export function loadIssues(): IssueRecord[] {
  return parseStoredArray(storeGet(ISSUE_KEY)).map(normalize).filter((x): x is IssueRecord => x !== null).slice(-ISSUE_CAP);
}

export function addIssue(rec: IssueRecord): IssueRecord[] {
  const next = [...loadIssues(), rec].slice(-ISSUE_CAP);
  storeSet(ISSUE_KEY, JSON.stringify(next));
  return next;
}

export function removeIssue(id: string): IssueRecord[] {
  const next = loadIssues().filter(i => i.id !== id);
  storeSet(ISSUE_KEY, JSON.stringify(next));
  return next;
}
