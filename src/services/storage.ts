import { CV, emptyCV } from "../types";

const KEY = "cv-draft-v1";

export function loadDraft(): CV {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...emptyCV, ...JSON.parse(raw) } : emptyCV;
  } catch {
    return emptyCV;
  }
}

export function saveDraft(cv: CV): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(cv));
    return true;
  } catch {
    return false;
  }
}
