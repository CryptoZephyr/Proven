import { createElement as h } from "react";
import { Email, Heading, Link, Section, Text, Column } from "@hyper-elements/react";
import { template } from "@hyper-elements/react/template";
import { FACTS, factList, prose, OFFICIAL_DOMAINS } from "./migration.mjs";
import { proven } from "../brand/theme.mjs";

const factLabels = {
  ratio: "Ratio",
  migratedTotal: "Migrated so far",
  newToken: "New token",
  oldToken: "Old token",
  officialPage: "Official page",
  contract: "Migration contract",
  implementation: "Implementation",
};

export const migrationEmail = template({
  id: "proven.MigrationEmail",
  version: "0.1.0",
  label: "Token migration notice (email)",
  guidance: "A holder notice for a token migration. Plain words. State only what the verified facts say.",
  root: "Email",
  fields: {
    subject: prose("Subject", 70, "Subject line."),
    preview: prose("Preview text", 120, "What the inbox shows after the subject."),
    headline: prose("Headline", 70, "The notice headline."),
    body: prose("Body", 400, "Two or three plain sentences about the migration."),
    facts: factList,
  },
  example: {
    subject: "Your MATIC can move to POL",
    preview: "The migration contract is verified and the official page is linked below",
    headline: "Migrate your MATIC to POL",
    body: "Holders can migrate MATIC to POL through the migration contract. Anyone can migrate at any time they choose.",
    facts: ["ratio", "migratedTotal", "officialPage"],
  },
  rules: {
    links: { domains: OFFICIAL_DOMAINS },
    root: { lang: true, previewText: true },
  },
  render(v) {
    const rows = v.facts.map((name) => {
      const value = FACTS.facts[name];
      if (name === "officialPage") {
        return h(Text, { key: name }, `${factLabels[name]}: `, h(Link, { href: value }, value));
      }
      return h(Text, { key: name }, `${factLabels[name]}: ${value}`);
    });
    return h(
      Email,
      { lang: "en", previewText: v.preview, theme: proven.theme ?? proven },
      h(Section, { style: { backgroundColor: "#111827", padding: 24 } },
        h(Text, { style: { color: "#FFFFFF", fontSize: 20, fontWeight: 700 } }, "Proven")),
      h(Section, { style: { padding: 32 } },
        h(Column, { style: { gap: 16 } },
          h(Heading, { level: 1 }, v.headline),
          h(Text, null, v.body),
          ...rows)),
    );
  },
});
