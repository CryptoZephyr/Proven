import { createElement as h } from "react";
import { Email, Heading, Section, Text, Column, Button, Divider, Link } from "@hyper-elements/react";
import { template } from "@hyper-elements/react/template";
import { factList, prose, OFFICIAL_DOMAINS, prop } from "./migration.mjs";
import { proven, color } from "../brand/theme.mjs";
import { factBlock, sampleBand, label, ISSUER, SEAL, NOTICE_LINE, VERIFY_URL, signedStamp } from "./migration-shared.mjs";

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
    link: prop.link({ label: "Link", required: false, guidance: "Optional link to the official page only." }),
    facts: factList,
  },
  example: {
    subject: "Your MATIC can move to POL",
    preview: "The migration contract is verified and the official page is linked below",
    headline: "Migrate your MATIC to POL",
    body: "Holders can migrate MATIC to POL through the migration contract. Anyone can migrate at any time they choose.",
    link: "https://portal.polygon.technology/pol-upgrade",
    facts: ["ratio", "migratedTotal", "officialPage"],
  },
  rules: {
    links: { domains: OFFICIAL_DOMAINS },
    root: { lang: true, previewText: true },
  },
  render(v) {
    return h(
      Email,
      { lang: "en", previewText: v.preview, theme: proven.theme ?? proven, width: 600 },
      h(Section, { style: { backgroundColor: color.ink, padding: [20, 32] } },
        label(ISSUER, { color: "#C9CCD3" })),
      h(Section, { style: { padding: [0, 32] } }, sampleBand()),
      h(Section, { style: { padding: [32, 32, 8] } },
        h(Column, { style: { gap: 14 } },
          h(Heading, { level: 1, style: { fontSize: 30, lineHeight: 1.15 } }, v.headline),
          h(Text, { style: { fontSize: 17 } }, v.body))),
      h(Section, { style: { padding: [16, 32] } }, factBlock(v.facts)),
      v.link ? h(Section, { style: { padding: [8, 32, 24] } },
        h(Column, { style: { gap: 8 } },
          h(Button, { href: v.link }, "Open the official migration page"),
          h(Text, { style: { fontSize: 13, color: color.graphite } }, v.link))) : null,
      h(Section, { style: { padding: [24, 32, 32] } },
        h(Divider, { style: { borderTop: `1px solid ${color.rule}` } }),
        label(`Facts verified with Proven \u00b7 ${SEAL}`),
        label(NOTICE_LINE),
        h(Text, { style: { fontSize: 13 } }, h(Link, { href: VERIFY_URL, style: { color: color.sealDeep } }, "Verify this notice")),
        signedStamp(12)),
    );
  },
});
