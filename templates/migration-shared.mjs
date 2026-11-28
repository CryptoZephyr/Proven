import { createElement as h } from "react";
import { Link, Text } from "@hyper-elements/react";
import { FACTS } from "./migration.mjs";

const labels = {
  ratio: "Ratio",
  migratedTotal: "Migrated so far",
  newToken: "New token",
  oldToken: "Old token",
  officialPage: "Official page",
};

// One line per verified fact. A link only for the official page. The contract address is not shown here.
export function factRows(names) {
  return names.map((name) => {
    const value = FACTS.facts[name];
    if (name === "officialPage") return h(Text, { key: name }, `${labels[name]}: `, h(Link, { href: value }, value));
    return h(Text, { key: name }, `${labels[name]}: ${value}`);
  });
}
