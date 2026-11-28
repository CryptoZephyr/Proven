import { prop } from "@hyper-elements/react";

export { prop };
import facts from "../brand/facts.snapshot.json" with { type: "json" };

// Only facts that the verified snapshot holds may be shown. Anything else is refused by the choice field.
export const FACT_NAMES = Object.keys(facts.facts).filter((name) => facts.facts[name] !== null);
export const FACTS = facts;

// Case-insensitive word, since a JS regex here is matched with the "u" flag only.
const ci = (s) => s.replace(/[A-Za-z]/g, (c) => `[${c.toLowerCase()}${c.toUpperCase()}]`);
const word = (w) => `\\b${ci(w)}\\b`;

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven",
  "twelve", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety", "hundred", "hundreds",
  "thousand", "thousands", "million", "millions", "billion", "billions", "trillion", "trillions", "dozen", "dozens",
  "quarter", "quarters", "half", "halves", "double", "doubles", "triple", "twice", "percent", "point"];
const DATES = ["xmas", "christmas", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday", "january", "february",
  "march", "april", "june", "july", "august", "september", "october", "november", "december", "today", "tomorrow",
  "tonight", "weekend", "week", "weeks", "month", "months", "year", "years", "day", "days"];
const URGENCY = ["urgent", "urgency", "deadline", "closes", "closing", "expires", "expiring", "ends", "until",
  "soon", "hurry", "limited", "immediately", "worthless"];
// Loss threats ("now or lose it") are what fake migration sites use, so they are refused as phrases, while the
// single words "now", "last" and "before" stay allowed in plain sentences.
const PHRASES = ["act now", "last chance", "don't miss", "dont miss", "now or", "or lose", "or you lose",
  "or you'll lose", "or you will lose", "lose your", "lose it", "lose them", "lose access", "be lost",
  "or never", "right now", "too late", "while you can", "before it's gone", "will be burned", "will be deleted",
  "will be frozen", "will be locked"];
const phrase = (p) => `\\b${ci(p).replace(/ /g, "\\s+").replace(/'/g, "['\u2019]")}\\b`;

const banned = [
  "\\p{N}",            // digits and numerals in any script: 0-9, Arabic-Indic, fullwidth, fractions, circled, roman
  "%",
  ...NUMBER_WORDS.map(word),
  ...DATES.map(word),
  ...URGENCY.map(word),
  ...PHRASES.map(phrase),
];

// Prose: no digits, percent sign, number words, dates or urgency. Matched with "u" by prop.text.
export const PROSE_PATTERN = `^(?!.*(?:${banned.join("|")}))[^\\r\\n]*$`;

export const prose = (label, maxLength, guidance) =>
  prop.text({
    label,
    required: true,
    maxLength,
    pattern: PROSE_PATTERN,
    guidance: `${guidance} No digits, percent sign, number words, dates, weekdays, months, or urgency wording. State facts only through the verified fact list.`,
  });

export const factList = prop.list(prop.choice(FACT_NAMES, { label: "Fact" }), {
  label: "Verified facts shown",
  min: 1,
  guidance: "Pick from the verified fact names only. Numbers, addresses and dates come from these, never typed.",
});

export const OFFICIAL_DOMAINS = ["portal.polygon.technology", "proven-rust.vercel.app"];

// Readable refusals: the same rules as PROSE_PATTERN, each with a name, to say what was found.
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const wordAlt = (words) => new RegExp(`\\b(?:${words.map(esc).join("|")})\\b`, "iu");
const PROSE_RULES = [
  ["digit or numeral", /\p{N}/u],
  ["percent sign", /%/],
  ["number word", wordAlt(NUMBER_WORDS)],
  ["date or time word", wordAlt(DATES)],
  ["urgency word", wordAlt(URGENCY)],
  ["urgency phrase", new RegExp(`\\b(?:${PHRASES.map((p) => esc(p).replace(/ /g, "\\s+").replace(/'/g, "['\u2019]")).join("|")})\\b`, "iu")],
];

// The first banned thing in a prose value, named, or null when the value is clean.
export function explainProse(text) {
  for (const [kind, re] of PROSE_RULES) {
    const m = text.match(re);
    if (m) return { kind, found: m[0] };
  }
  return null;
}

// A template's check, with each prose refusal rewritten to name what was found.
export function readableCheck(t, values) {
  const r = t.check(values);
  const diagnostics = r.diagnostics.map((d) => {
    if (d.code !== "template/value") return d;
    const field = d.path.replace(/^values\./, "");
    const text = values?.[field];
    if (typeof text !== "string") return d;
    const why = explainProse(text);
    if (!why) return d;
    return {
      ...d,
      message: `${field}: refused, it contains ${why.kind} "${why.found}".`,
      fix: `Remove "${why.found}". Numbers and dates come from the verified facts list. Urgency wording is not allowed.`,
    };
  });
  return { ...r, diagnostics };
}
