import { prop } from "@hyper-elements/react";
import facts from "../brand/facts.snapshot.json" with { type: "json" };

// Only facts that the verified snapshot holds may be shown. Anything else is refused by the choice field.
export const FACT_NAMES = Object.keys(facts.facts).filter((name) => facts.facts[name] !== null);
export const FACTS = facts;

// Case-insensitive word, since a JS regex here is matched with the "u" flag only.
const ci = (s) => s.replace(/[A-Za-z]/g, (c) => `[${c.toLowerCase()}${c.toUpperCase()}]`);
const word = (w) => `\\b${ci(w)}\\b`;

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven",
  "twelve", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety", "hundred", "thousand",
  "million", "billion", "half", "double", "triple", "twice", "percent", "point"];
const DATES = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday", "january", "february",
  "march", "april", "june", "july", "august", "september", "october", "november", "december", "today", "tomorrow",
  "tonight", "weekend", "week", "weeks", "month", "months", "year", "years", "day", "days"];
const URGENCY = ["urgent", "urgency", "deadline", "closes", "closing", "expires", "expiring", "ends", "before", "until",
  "soon", "hurry", "limited", "last", "final", "immediately", "now"];
const PHRASES = ["act now", "last chance", "don't miss", "dont miss"];

const banned = [
  "\\p{Nd}",            // digits in any script
  "%",
  ...NUMBER_WORDS.map(word),
  ...DATES.map(word),
  ...URGENCY.map(word),
  ...PHRASES.map((p) => ci(p).replace(/ /g, "\\s+")),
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

export const OFFICIAL_DOMAINS = ["portal.polygon.technology"];
