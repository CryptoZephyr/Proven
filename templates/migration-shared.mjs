import { createElement as h } from "react";
import { Link, Span, Text } from "@hyper-elements/react";
import { FACTS } from "./migration.mjs";

const labels = {
  ratio: "Ratio",
  migratedTotal: "Migrated so far",
  newToken: "New token",
  oldToken: "Old token",
  officialPage: "Official page",
  contract: "Migration contract",
  implementation: "Implementation",
};

// Locked: every output says it is a sample. The MATIC to POL migration is Polygon's past example.
export const SAMPLE_NOTE = "Sample notice: Polygon's past MATIC to POL migration, shown as a template example. Not a notice for a live migration.";

// Locked: fixed text in the template, not a field. Shown beside every address.
export const ADDRESS_WARNING = "Warning: do not send tokens to this address. Migrate only through the official page.";
const ADDRESS = /0x[0-9a-fA-F]{40}/;

// One line per verified fact. Any address carries the locked warning beside it.
// A link only for the official page.
export function factRows(names) {
  return names.map((name) => {
    const value = FACTS.facts[name];
    const label = labels[name];
    if (name === "officialPage") return h(Text, { key: name }, `${label}:\u00A0`, h(Link, { href: value }, value));
    if (ADDRESS.test(value)) {
      return h(Text, { key: name },
        `${label}: ${value} `,
        h(Span, { style: { fontWeight: 700 } }, ADDRESS_WARNING));
    }
    return h(Text, { key: name }, `${label}: ${value}`);
  });
}
