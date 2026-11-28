import { createElement as h } from "react";
import { Canvas, Column, Row, Heading, Text } from "@hyper-elements/react";
import { template } from "@hyper-elements/react/template";
import { FACTS, factList, prose, OFFICIAL_DOMAINS } from "./migration.mjs";
import { label, ISSUER, SEAL, SAMPLE_NOTE, NOTICE_ID } from "./migration-shared.mjs";
import { proven, color, font, fontFiles } from "../brand/theme.mjs";

export const migrationCard = template({
  id: "proven.MigrationCard",
  version: "0.1.0",
  label: "Token migration share card (image)",
  guidance: "A share card for X, Discord and Telegram. Short. State only verified facts.",
  root: "Canvas",
  fields: {
    headline: prose("Headline", 60, "Card headline, short."),
    line: prose("Line", 120, "One short supporting sentence."),
    facts: factList,
  },
  example: {
    headline: "MATIC moves to POL",
    line: "Migrate through the official page only.",
    facts: ["ratio", "officialPage"],
  },
  rules: {
    links: { domains: OFFICIAL_DOMAINS },
  },
  render(v) {
    const mono = font.mono;
    const flat = { mobile: undefined };
    const [, a, from, b, to] = FACTS.facts.ratio.match(/^(\S+) (\S+) = (\S+) (\S+)$/) ?? [];
    const showRatio = v.facts.includes("ratio") && a;
    const showPage = v.facts.includes("officialPage");
    return h(
      Canvas,
      { width: 1200, height: 630, theme: proven.theme ?? proven, fonts: fontFiles, style: { backgroundColor: color.paper, fontFamily: font.sans } },
      h(Row, { style: { height: 560, alignItems: "stretch" } },
        h(Column, { style: { flex: 6, height: 560, padding: [56, 56, 40, 64], gap: 22, justifyContent: "space-between" } },
          h(Column, { style: { gap: 22 } },
            label(ISSUER, { fontSize: 16, ...flat }),
            h(Heading, { level: 1, style: { fontSize: 76, lineHeight: 0.98, letterSpacing: -2.2, color: color.ink } }, v.headline),
            h(Text, { style: { fontSize: 30, lineHeight: 1.25, color: color.graphite } }, v.line)),
          showPage ? h(Column, { style: { gap: 6 } },
            label("Official page", { fontSize: 15, ...flat }),
            h(Text, { style: { fontFamily: mono, fontSize: 22, color: color.sealDeep } }, FACTS.facts.officialPage.replace(/^https:\/\//, ""))) : null,
          h(Column, { style: { gap: 6 } },
            label("Verify this notice", { fontSize: 15, ...flat }),
            h(Text, { style: { fontFamily: mono, fontSize: 18, color: color.sealDeep } }, "proven-rust.vercel.app/verify.html"))),
        h(Column, { style: { flex: 4, height: 560, backgroundColor: color.ink, padding: [56, 48], gap: 18, justifyContent: "center" } },
          label("Ratio \u00b7 verified", { fontSize: 15, color: "#C9CCD3", ...flat }),
          showRatio ? h(Row, { style: { gap: 18, alignItems: "end" } },
            h(Column, { style: { gap: 4 } },
              h(Text, { style: { fontSize: 150, fontWeight: 700, lineHeight: 1, color: color.white, letterSpacing: -4 } }, a),
              label(from, { fontSize: 20, color: "#C9CCD3", ...flat })),
            h(Text, { style: { fontSize: 110, fontWeight: 400, lineHeight: 1.1, color: "#8FB0FF" } }, ":"),
            h(Column, { style: { gap: 4 } },
              h(Text, { style: { fontSize: 150, fontWeight: 700, lineHeight: 1, color: color.white, letterSpacing: -4 } }, b),
              label(to, { fontSize: 20, color: "#C9CCD3", ...flat }))) : null,
          label(SEAL, { fontSize: 15, color: "#8FB0FF", ...flat }),
          label(`Notice ${NOTICE_ID}`, { fontSize: 15, color: "#C9CCD3", ...flat }))),
      h(Column, { style: { height: 70, backgroundColor: color.paperDim, padding: [0, 64], justifyContent: "center", border: { top: { width: 1, style: "dashed", color: color.graphite } } } },
        h(Text, { style: { fontSize: 18, color: color.graphite } }, SAMPLE_NOTE)),
    );
  },
});
