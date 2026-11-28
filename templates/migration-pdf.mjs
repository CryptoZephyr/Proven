import { createElement as h } from "react";
import { Document, Heading, Text, Column } from "@hyper-elements/react";
import { template } from "@hyper-elements/react/template";
import { factList, prose, OFFICIAL_DOMAINS } from "./migration.mjs";
import { proven } from "../brand/theme.mjs";
import { factRows, SAMPLE_NOTE } from "./migration-shared.mjs";

export const migrationPdf = template({
  id: "proven.MigrationRecord",
  version: "0.1.0",
  label: "Token migration record (PDF)",
  guidance: "A printable record of the migration facts, for exchanges, wallets and partners. Plain words.",
  root: "Document",
  fields: {
    title: prose("Record title", 70, "Record title."),
    headline: prose("Headline", 70, "Headline."),
    body: prose("Body", 500, "Two to four plain sentences."),
    facts: factList,
  },
  example: {
    title: "MATIC to POL migration record",
    headline: "Migration facts",
    body: "This record lists the verified facts of the MATIC to POL migration, read from the chain.",
    facts: ["ratio", "migratedTotal", "newToken", "oldToken", "officialPage"],
  },
  rules: {
    links: { domains: OFFICIAL_DOMAINS },
    root: { lang: true, title: true },
  },
  render(v) {
    return h(
      Document,
      { size: "A4", title: v.title, lang: "en", theme: proven.theme ?? proven },
      h(Document.Page, null,
        h(Column, { style: { gap: 16 } },
          h(Heading, { level: 1 }, v.headline),
          h(Text, null, v.body),
          h(Text, null, SAMPLE_NOTE), ...factRows(v.facts))),
    );
  },
});
