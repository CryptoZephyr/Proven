import { createElement as h } from "react";
import { Page, Heading, Link, Section, Text, Column } from "@hyper-elements/react";
import { template } from "@hyper-elements/react/template";
import { FACTS, factList, prose, OFFICIAL_DOMAINS } from "./migration.mjs";
import { proven } from "../brand/theme.mjs";
import { factRows, SAMPLE_NOTE } from "./migration-shared.mjs";

export const migrationPage = template({
  id: "proven.MigrationPage",
  version: "0.1.0",
  label: "Token migration page (web)",
  guidance: "The official migration page. Plain words. State only what the verified facts say.",
  root: "Page",
  fields: {
    title: prose("Page title", 70, "Page title."),
    description: prose("Meta description", 160, "One sentence for search results."),
    headline: prose("Headline", 70, "The page headline."),
    body: prose("Body", 500, "Two to four plain sentences."),
    facts: factList,
  },
  example: {
    title: "Migrate MATIC to POL",
    description: "How to migrate MATIC to POL through the verified migration contract",
    headline: "Migrate your MATIC to POL",
    body: "Holders can migrate MATIC to POL through the migration contract. Anyone can migrate at any time they choose.",
    facts: ["ratio", "migratedTotal", "officialPage"],
  },
  rules: {
    links: { domains: OFFICIAL_DOMAINS },
    root: { lang: true, title: true, description: true },
  },
  render(v) {
    return h(
      Page,
      { lang: "en", title: v.title, description: v.description, theme: proven.theme ?? proven },
      h(Section, { style: { backgroundColor: "#111827", padding: 24 } },
        h(Text, { style: { color: "#FFFFFF", fontSize: 20, fontWeight: 700 } }, "Proven template example (sample)")),
      h(Section, { style: { padding: 32 } },
        h(Column, { style: { gap: 16 } },
          h(Heading, { level: 1 }, v.headline),
          h(Text, null, v.body),
          h(Text, null, SAMPLE_NOTE), ...factRows(v.facts))),
    );
  },
});
