/* Visitor choice on analytics, kept in this browser only. */

export type ConsentChoice = "accepted" | "declined" | "unset" | "unknown";

const KEY = "erga-analytics-choice";
const listeners = new Set<() => void>();
let memory: "accepted" | "declined" | null = null;

function read(): string | null {
  try {
    return window.localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
}

export function getChoice(): ConsentChoice {
  const value = read();
  return value === "accepted" || value === "declined" ? value : "unset";
}

/* The server cannot know the choice, so it renders neither banner nor trackers. */
export function getServerChoice(): ConsentChoice {
  return "unknown";
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function notify() {
  listeners.forEach((listener) => listener());
}

export function saveChoice(choice: "accepted" | "declined") {
  memory = choice;
  try {
    window.localStorage.setItem(KEY, choice);
  } catch {
    /* Storage blocked: the choice lasts until the page is closed. */
  }
  notify();
}

/* Forgets the choice, removes analytics cookies and reloads when trackers were
   running, so they stop at once and the banner shows again. */
export function clearChoice() {
  const wasAccepted = read() === "accepted";
  memory = null;
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    /* Nothing stored. */
  }
  if (wasAccepted) {
    const parts = window.location.hostname.split(".");
    const domains = parts.map((_, i) => parts.slice(i).join("."));
    for (const cookie of document.cookie.split(";")) {
      const name = cookie.split("=")[0].trim();
      if (!/^(_ga|_gid|_clck|_clsk)/.test(name)) continue;
      document.cookie = `${name}=; Max-Age=0; path=/`;
      for (const domain of domains) {
        document.cookie = `${name}=; Max-Age=0; path=/; domain=.${domain}`;
      }
    }
    window.location.reload();
    return;
  }
  notify();
}
