import { createElement as h } from "react";
import { Canvas, Column, Heading, Text } from "@hyper-elements/react";
import { template } from "@hyper-elements/react/template";
import { factList, prose, OFFICIAL_DOMAINS } from "./migration.mjs";
import { factRows, SAMPLE_NOTE } from "./migration-shared.mjs";
import { proven } from "../brand/theme.mjs";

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
    const font = "DejaVu Sans";
    return h(
      Canvas,
      { width: 1200, height: 630, theme: proven.theme ?? proven, fonts: [{ family: font, src: "../assets/fonts/DejaVuSans.ttf", weight: 400, style: "normal" }, { family: font, src: "../assets/fonts/DejaVuSans-Bold.ttf", weight: 700, style: "normal" }], style: { backgroundColor: "#FAF7F0", fontFamily: font, gap: 0 } },
      h(Column, { style: { backgroundColor: "#111827", padding: [28, 64], gap: 8 } },
        h(Text, { style: { fontSize: 30, fontWeight: 700, color: "#FFFFFF", fontFamily: font } }, "Proven"),
        h(Text, { style: { fontSize: 18, color: "#F59E0B", fontFamily: font } }, "Sample notice")),
      h(Column, { style: { padding: [44, 64], gap: 18 } },
        h(Heading, { level: 1, style: { fontSize: 60, color: "#111827", fontFamily: font } }, v.headline),
        h(Text, { style: { fontSize: 26, color: "#111827", fontFamily: font } }, v.line),
        h(Column, { style: { gap: 6 } }, ...factRows(v.facts).map((node) => node)),
        h(Text, { style: { fontSize: 16, color: "#6B7280", fontFamily: font } }, SAMPLE_NOTE)),
    );
  },
});
