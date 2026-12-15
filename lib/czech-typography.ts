/**
 * Czech non-breaking spaces ("vlna"): keeps one-letter prepositions and
 * conjunctions with the next word, numbers with their units, thousands groups,
 * dates, years with rok/roce/roku/let, legal abbreviations with their numbers,
 * and stops a dash from starting a line. Only ordinary spaces (U+0020) are
 * replaced, one for one, besides the dash itself: a Czech dash is the en dash.
 *
 * A word is never broken at its hyphen either (`hyphenWordParts`), which
 * needs an element around the word rather than a character in the text.
 */

const NBSP = "\u00A0";

// A Czech punctuation dash is the en dash "–"; the English em dash with a
// space or a line edge beside it becomes one. An em dash between two words
// ("a—b") is left as written.
const DASH: readonly [RegExp, string] = [/—(?=\s|$)|(?<=^|\s)—/g, "–"];

export function czechDash(text: string): string {
  return text.replace(DASH[0], DASH[1]);
}

const NUMBER_UNITS = [
  "%",
  "‰",
  "Kč",
  "€",
  "px",
  "rem",
  "KB",
  "kB",
  "MB",
  "GB",
  "B",
  "min",
  "mil\\.",
  "mld\\.",
  "bil\\.",
  "tis\\.",
  "stran\\p{L}*",
  "EUR",
  "USD",
  "let",
  "krát",
  "tisíc\\p{L}*",
  "milion\\p{L}*",
  "miliard\\p{L}*",
  "bilion\\p{L}*",
  "korun\\p{L}*",
  "cent\\p{L}*",
  "procent\\p{L}*",
  "×",
  "p\\.[ \\u00A0]b\\.",
].join("|");

const RULES: ReadonlyArray<readonly [RegExp, string]> = [
  // One-letter words: "v Praze", chains like "a v Praze", "i k".
  [/(?<=(?:^|[\s(„‚"[])[ksvzouaiKSVZOUAI]) (?=\S|$)/g, NBSP],
  // Abbreviations with an internal space.
  [/(?<!\p{L})s\. r\. o\./gu, `s.${NBSP}r.${NBSP}o.`],
  [/(?<!\p{L})p\. b\.(?!\p{L})/gu, `p.${NBSP}b.`],
  // Abbreviations followed by a number: "§ 93", "č. 155", "čl. 22", "str. 42".
  [
    /(?<=(?:^|[^\p{L}\p{N}])(?:§{1,2}|č\.|čl\.|s\.|str\.|odst\.|písm\.|obr\.|tab\.)) (?=\p{N})/gu,
    NBSP,
  ],
  // A law number with "Sb.": "586/1992 Sb."
  [/(?<=\p{N}) (?=Sb\.)/gu, NBSP],
  // An abbreviated amount and its currency: "5 mld. Kč".
  [
    /(?<=(?<!\p{L})(?:tis|mil|mld|bil)\.) (?=(?:Kč|EUR|USD|€)(?!\p{L}))/gu,
    NBSP,
  ],
  // "písm. a"
  [/(?<=(?:^|[^\p{L}\p{N}])písm\.) (?=\p{Ll}(?!\p{L}))/gu, NBSP],
  // A day and a month name: "15. prosince".
  [
    /(?<=(?<![\p{N}.,])\p{N}{1,2}\.) (?=(?:ledna|února|března|dubna|května|června|července|srpna|září|října|listopadu|prosince)(?!\p{L}))/gu,
    NBSP,
  ],
  // Dates: "24. 11." and "24. 11. 2026".
  [/(?<=(?<![\p{N}.,])\p{N}{1,2}\.) (?=\p{N}{1,2}\.)/gu, NBSP],
  [
    /(?<=(?<![\p{N}.,])\p{N}{1,2}\.[ \u00A0]\p{N}{1,2}\.) (?=\p{N}{4}(?!\p{N}))/gu,
    NBSP,
  ],
  // Year expressions: "rok 2025", "roce 2011", "roku 2050", "let 2009–2010".
  [/(?<=(?:^|[^\p{L}\p{N}])(?:rok|roce|roku|let)) (?=\p{N}{4})/gu, NBSP],
  // Thousands groups: "4 371", "1 234 567" (never glue 4+ digit years or decimals).
  [
    /(?<=(?:^|[^\p{N}.,])\p{N}{1,3}(?:[\u00A0 ]\p{N}{3})*) (?=\p{N}{3}(?!\p{N}))/gu,
    NBSP,
  ],
  // Number and unit: "99 %", "30,7 miliardy", "9 centů".
  [
    new RegExp(`(?<=\\p{N}) (?=(?:${NUMBER_UNITS})(?![\\p{L}\\p{N}]))`, "gu"),
    NBSP,
  ],
  // A variable letter before a percent sign: "Y %".
  [/(?<=(?:^|[^\p{L}\p{N}])[A-Z]) (?=%)/gu, NBSP],
  // A punctuation dash never starts a line: "text – text".
  [/(?<=\S|^) (?=[—–](?:\s|[,.;:!?)“”]|$))/g, NBSP],
];

export function czechNbsp(text: string): string {
  let out = czechDash(text);
  if (!out.includes(" ")) return out;
  for (const [pattern, replacement] of RULES) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

export type HyphenWordPart = string | { word: string; className: string };

const HYPHEN_TOKEN =
  /^([„‚"'(\[«]*)(\p{L}+(?:-\p{L}+)+)([“”‘’"'()\].,;:!?…»]*)$/u;

export function hyphenWordParts(text: string): HyphenWordPart[] {
  if (!text.includes("-")) return [text];
  const parts: HyphenWordPart[] = [];
  let plain = "";
  for (const token of text.split(/(\s+)/)) {
    const match = HYPHEN_TOKEN.exec(token);
    const word = match?.[2];
    if (!match || !word || word.length > 28) {
      plain += token;
      continue;
    }
    plain += match[1];
    if (plain) parts.push(plain);
    parts.push({
      word,
      className: word.length <= 18 ? "ds-nowrap" : "ds-nowrap--md",
    });
    plain = match[3];
  }
  if (plain) parts.push(plain);
  return parts;
}
