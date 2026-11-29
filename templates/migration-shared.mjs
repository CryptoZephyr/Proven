import { createElement as h } from "react";
import { Column, Link, Span, Text } from "@hyper-elements/react";
import { FACTS } from "./migration.mjs";
import { color, font } from "../brand/theme.mjs";
import notice from "../brand/notice.json" with { type: "json" };

export const NOTICE_ID = notice.id;
export const VERIFY_URL = notice.verifyUrl;
export const NOTICE_LINE = `Notice ${NOTICE_ID}. Sample signature, not Polygon's.`;
export const SIGNED_COPY = `${notice.message}\nSignature: ${notice.signature}`;

const labels = {
  ratio: "Ratio",
  migratedTotal: "Migrated so far",
  newToken: "New token",
  oldToken: "Old token",
  officialPage: "Official page",
  contract: "Migration contract",
  implementation: "Implementation",
};

// Locked: every output says it is a sample. The MATIC to POL migration is Polygon's past example.
export const SAMPLE_NOTE = "Sample notice: Polygon's past MATIC to POL migration, shown as a template example. Not a notice for a live migration.";

// Locked: fixed text in the template, not a field. Shown beside every address.
export const ADDRESS_WARNING = "Warning: do not send tokens to this address. Migrate only through the official page.";
const ADDRESS = /0x[0-9a-fA-F]{40}/;

// The Seal: where a fact came from. Every fact line carries it.
export const SEAL = `Verified · Ethereum · block ${Number(FACTS.block).toLocaleString("en-US")}`;

// The issuer line. It names the sample issuer, not Proven: Proven only signs the verification.
export const ISSUER = "Sample issuer · Polygon's past migration";

// Small mono caps for labels, metadata and the Seal.
// Pass { mobile: undefined } for a PDF or Canvas, which have no phone styles.
export const label = (text, style = {}) => {
  const s = { fontFamily: font.mono, fontSize: 12, letterSpacing: 1.4, textTransform: "uppercase", color: color.graphite, lineHeight: 1.4, mobile: { fontSize: 14 }, ...style };
  if (!s.mobile) delete s.mobile;
  return h(Text, { style: s }, text);
};

// The Sample band: same place on every output, so nothing is mistaken for a live notice.
export const sampleBand = (style = {}, size = 14) =>
  h(Column, { style: { backgroundColor: color.paperDim, border: { top: { width: 1, style: "dashed", color: color.graphite } }, padding: [12, 16], ...style } },
    h(Text, { style: { fontSize: size, color: color.graphite, lineHeight: 1.45 } }, SAMPLE_NOTE));

const seal = (mono) => label(SEAL, { color: color.seal, ...(mono ? { fontSize: mono, mobile: undefined } : {}) });

// One fact line: label, value, Seal. An address gets the Address plate: Redline bar and the locked warning.
function factLine(name, size, mono) {
  const small = mono ? { fontSize: mono, mobile: undefined } : {};
  const value = FACTS.facts[name];
  if (name === "officialPage") {
    return h(Column, { key: name, style: { gap: 2 } }, label(labels[name], small),
      h(Text, { style: { fontSize: size } }, h(Link, { href: value, style: { color: color.sealDeep } }, value)), seal(mono));
  }
  if (ADDRESS.test(value)) {
    return h(Column, { key: name, style: { gap: 4, padding: [2, 0, 2, 12], border: { left: { width: 3, style: "solid", color: color.redline } } } },
      label(labels[name], small),
      h(Text, { style: { fontFamily: font.mono, fontSize: size - 2 } }, `${value} `,
        h(Span, { style: { fontFamily: font.sans, fontWeight: 700, color: color.redline } }, ADDRESS_WARNING)),
      seal(mono));
  }
  return h(Column, { key: name, style: { gap: 2 } }, label(labels[name], small),
    h(Text, { style: { fontSize: size + 2, fontWeight: 600 } }, value), seal(mono));
}

export function factRows(names, { size = 16, mono } = {}) {
  return names.map((name) => factLine(name, size, mono));
}

// The Source rail: a thin Seal rule down the left of the fact block.
export const factBlock = (names, opts) =>
  h(Column, { style: { gap: 18, padding: [4, 0, 4, 20], border: { left: { width: 2, style: "solid", color: color.seal } } } },
    label("Verified facts · read from the chain, not typed"), ...factRows(names, opts));

export const signedStamp = (size = 12) =>
  h(Column, { style: { gap: 2 } },
    label("Signed copy. Paste this on the verify page.", { fontSize: size, mobile: undefined }),
    ...SIGNED_COPY.split("\n").map((line, i) =>
      h(Text, { key: i, style: { fontFamily: font.mono, fontSize: size - 1, lineHeight: 1.35, mobile: undefined } }, line)));
