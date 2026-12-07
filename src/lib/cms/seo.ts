const STOPWORDS = new Set([
  "a",
  "an",
  "the",
  "and",
  "or",
  "of",
  "to",
  "for",
  "on",
  "with",
]);

/** Converts an arbitrary article or project title into a clean SEO URL slug. */
export function slugifyTitle(raw: string, stripStopwords = false): string {
  const tokens = raw
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/c\+\+/gi, "cpp")
    .replace(/c#/gi, "csharp")
    .replace(/\.js\b/gi, "js")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const filtered =
    stripStopwords && tokens.length > 3
      ? tokens.filter((t) => !STOPWORDS.has(t))
      : tokens;

  return (filtered.length ? filtered : tokens).join("-").slice(0, 90);
}

/** Estimates reading time from Markdown word count (~210 wpm). */
export function estimateReadTime(markdown: string): string {
  const words = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`[\]()-]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const mins = Math.max(1, Math.ceil(words / 210));
  return `${mins} min read`;
}

export function categoryToSlug(category: string): string {
  return slugifyTitle(category);
}

const MONTH_MAP: Record<string, string> = {
  January: "01",
  February: "02",
  March: "03",
  April: "04",
  May: "05",
  June: "06",
  July: "07",
  August: "08",
  September: "09",
  October: "10",
  November: "11",
  December: "12",
};

export function toIsoDate(label: string): string {
  const [monthName, year] = label.trim().split(/\s+/);
  const month = MONTH_MAP[monthName] || "01";
  const safeYear = /^\d{4}$/.test(year || "") ? year : "2026";
  return `${safeYear}-${month}-15T09:00:00+05:30`;
}

export function parsePublishedDate(label: string): Date {
  const [monthName, year] = label.trim().split(/\s+/);
  const month = MONTH_MAP[monthName] || "01";
  const safeYear = /^\d{4}$/.test(year || "") ? year : "2026";
  return new Date(`${safeYear}-${month}-15T00:00:00Z`);
}

export function buildSeoTitle(title: string, override?: string): string {
  const candidate = (override || title).trim();
  if (candidate.length <= 54) return candidate;
  let trimmed = candidate.slice(0, 54).replace(/\s+\S*$/, "");
  trimmed = trimmed
    .replace(/\s+(with|in|for|of|and|the|to|on|at|by|using|&|—|-)$/i, "")
    .trim();
  return trimmed || candidate.slice(0, 54);
}
