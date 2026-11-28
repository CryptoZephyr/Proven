import { createElement as h } from "react";
import { Canvas, Heading, Text } from "@hyper-elements/react";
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
    return h(
      Canvas,
      { width: 1200, height: 630, theme: proven.theme ?? proven, fonts: [{ family: "DejaVu Sans", src: "../assets/fonts/DejaVuSans.ttf", weight: 400, style: "normal" }, { family: "DejaVu Sans", src: "../assets/fonts/DejaVuSans-Bold.ttf", weight: 700, style: "normal" }], style: { padding: 64, gap: 24, backgroundColor: "#FAF7F0", justifyContent: "center", fontFamily: "DejaVu Sans" } },
      h(Heading, { level: 1, style: { fontSize: 64, color: "#111827", fontFamily: "DejaVu Sans" } }, v.headline),
      h(Text, { style: { fontSize: 28, color: "#111827", fontFamily: "DejaVu Sans" } }, v.line),
      h(Text, null, SAMPLE_NOTE), ...factRows(v.facts),
    );
  },
});
