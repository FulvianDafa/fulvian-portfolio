export type Candidate = {
  key: string;
  id: string;
  text: string;
  x: number;
  y: number;
};

export type Mutation = "id" | "text" | "move" | "lookalike";

/** What the test remembered about its target before the page changed. */
export const remembered: Candidate = {
  key: "target",
  id: "btn-add-cart",
  text: "Add to cart",
  x: 60,
  y: 62,
};

export const THRESHOLD = 0.5;
const WEIGHTS = { text: 0.5, locator: 0.3, position: 0.2 };

export function buildPage(mutations: ReadonlySet<Mutation>): Candidate[] {
  const page: Candidate[] = [
    { key: "search", id: "btn-search", text: "Search", x: 66, y: 8 },
    { key: "wishlist", id: "btn-wishlist", text: "Save for later", x: 8, y: 62 },
    {
      key: "target",
      id: mutations.has("id") ? "purchase-cta" : remembered.id,
      text: mutations.has("text") ? "Buy now" : remembered.text,
      x: mutations.has("move") ? 8 : remembered.x,
      y: mutations.has("move") ? 34 : remembered.y,
    },
  ];
  if (mutations.has("lookalike")) {
    page.push({ key: "lookalike", id: "btn-add-gift", text: "Add to cart", x: 60, y: 84 });
  }
  return page;
}

function levenshtein(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(
        row[j] + 1,
        next[j - 1] + 1,
        row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    row = next;
  }
  return 1 - row[b.length] / Math.max(a.length, b.length, 1);
}

function score(candidate: Candidate) {
  const text = levenshtein(remembered.text.toLowerCase(), candidate.text.toLowerCase());
  const locator = levenshtein(remembered.id, candidate.id);
  const distance = Math.hypot(candidate.x - remembered.x, candidate.y - remembered.y);
  const position = Math.max(0, 1 - distance / 100);
  return text * WEIGHTS.text + locator * WEIGHTS.locator + position * WEIGHTS.position;
}

export function heal(page: Candidate[]) {
  const ranked = page
    .map((candidate) => ({ candidate, score: score(candidate) }))
    .sort((a, b) => b.score - a.score);
  if (page.some((candidate) => candidate.id === remembered.id)) {
    return { ranked, picked: "target", outcome: "found" as const };
  }
  const best = ranked[0];
  if (best.score < THRESHOLD) {
    return { ranked, picked: null, outcome: "failed" as const };
  }
  return {
    ranked,
    picked: best.candidate.key,
    outcome: best.candidate.key === "target" ? ("healed" as const) : ("wrong" as const),
  };
}
