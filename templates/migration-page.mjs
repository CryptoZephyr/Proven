import { createElement as h } from "react";
import { Page, Heading, Section, Text, Column, Row, Divider, Link } from "@hyper-elements/react";
import { template } from "@hyper-elements/react/template";
import { FACTS, factList, prose, OFFICIAL_DOMAINS } from "./migration.mjs";
import { proven, color } from "../brand/theme.mjs";
import { factBlock, sampleBand, label, ISSUER, SEAL, NOTICE_LINE, VERIFY_URL, signedStamp } from "./migration-shared.mjs";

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
      { lang: "en", title: v.title, description: v.description, theme: proven.theme ?? proven, width: 1040 },
      h(Section, { style: { backgroundColor: color.ink, padding: [18, 40] } },
        h(Row, { style: { justifyContent: "space-between", alignItems: "center" } },
          label(ISSUER, { color: "#C9CCD3" }),
          label("Proven template example", { color: "#C9CCD3", textAlign: "right" }))),
      h(Section, { style: { padding: [0, 40] } }, sampleBand()),
      h(Section, { style: { padding: [56, 40, 64] } },
        h(Row, { stackOnMobile: true, style: { gap: 56, alignItems: "start" } },
          h(Column, { style: { flex: 4, gap: 18 } },
            label("Token migration"),
            h(Heading, { level: 1, style: { fontSize: 52, lineHeight: 1.02, letterSpacing: -1.5, mobile: { fontSize: 36 } } }, v.headline),
            h(Text, { style: { fontSize: 19, color: color.graphite } }, v.body)),
          h(Column, { style: { flex: 6 } }, factBlock(v.facts, { size: 18 })))),
      h(Section, { style: { padding: [24, 40, 40] } },
        h(Divider, { style: { borderTop: `1px solid ${color.rule}` } }),
        label(`Facts verified with Proven \u00b7 ${SEAL} \u00b7 a snapshot, not re-read live`),
        label(NOTICE_LINE),
        h(Text, { style: { fontSize: 14 } }, h(Link, { href: VERIFY_URL, style: { color: color.sealDeep } }, "Verify this notice")),
        signedStamp(13)),
    );
  },
});
