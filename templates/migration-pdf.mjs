import { createElement as h } from "react";
import { Document, Heading, Text, Column, Row, PageHeader, PageFooter, PageNumber } from "@hyper-elements/react";
import { template } from "@hyper-elements/react/template";
import { factList, prose, OFFICIAL_DOMAINS } from "./migration.mjs";
import { proven, color, font, fontFiles } from "../brand/theme.mjs";
import { factRows, sampleBand, label, ISSUER, SEAL, NOTICE_ID, VERIFY_URL, signedStamp } from "./migration-shared.mjs";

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
    const rows = v.facts.map((name) =>
      h(Column, { key: name, style: { gap: 0, padding: [10, 0], border: { bottom: { width: 1, style: "solid", color: color.rule } } } },
        ...factRows([name], { size: 12, mono: 8 })));
    return h(
      Document,
      { size: "A4", title: v.title, lang: "en", theme: proven.theme ?? proven, fonts: fontFiles, margin: [48, 52] },
      h(PageHeader, null,
        h(Row, { style: { justifyContent: "space-between" } }, label(ISSUER, { fontSize: 8, mobile: undefined }), label("Migration facts record", { fontSize: 8, mobile: undefined }))),
      h(PageFooter, null,
        h(Row, { style: { justifyContent: "space-between" } },
          label(`Verified with Proven \u00b7 ${SEAL}`, { fontSize: 8, mobile: undefined }),
          h(Text, { style: { fontFamily: font.mono, fontSize: 8, color: color.graphite } }, "Page ", h(PageNumber, null)))),
      h(Column, { style: { gap: 14, fontFamily: font.sans } },
        label("Record \u00b7 token migration", { fontSize: 9, mobile: undefined }),
        h(Heading, { level: 1, style: { fontSize: 30, letterSpacing: -0.6 } }, v.headline),
        h(Text, { style: { fontSize: 11, color: color.graphite } }, v.body),
        sampleBand({ padding: [8, 12] }, 10),
        h(Text, { style: { fontFamily: font.mono, fontSize: 9, color: color.ink } }, `Notice ${NOTICE_ID}  ${VERIFY_URL}`),
        signedStamp(8),
        h(Column, { style: { gap: 0, border: { left: { width: 2, style: "solid", color: color.seal } }, padding: [0, 0, 0, 16] } }, ...rows)),
    );
  },
});
