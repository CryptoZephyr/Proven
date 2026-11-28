import { defineTheme } from "@hyper-elements/react";

// Proven design system: the Notary's proof. Paper 60%, Ink 30%, Seal under 10%.
// Redline is for refusals and the address warning only. Contrast pairs are in docs/DESIGN_SYSTEM.md.
export const color = {
  paper: "#F4F1EA",
  paperDim: "#E9E4D8",
  ink: "#16181D",
  graphite: "#5B5F68",
  rule: "#D9D4C7",
  seal: "#1D4ED8",
  sealDeep: "#173EA6",
  redline: "#B42318",
  verified: "#14663A",
  white: "#FFFFFF",
};

// Email clients may not load web fonts, so every stack ends in a system font.
export const font = {
  sans: "Inter Tight, Arial, Helvetica, sans-serif",
  mono: "Geist Mono, Menlo, Consolas, Courier New, monospace",
};

export const proven = defineTheme({
  colors: {
    background: color.paper,
    foreground: color.ink,
    primary: color.ink,
    primaryForeground: color.white,
    accent: color.seal,
    muted: color.graphite,
    border: color.rule,
  },
  fonts: { body: font.sans, heading: font.sans },
  fontSizes: { body: 16 },
  lineHeights: { body: 1.55 },
  radii: { md: 6 },
  elements: {
    Button: { borderRadius: 6, hover: { backgroundColor: "#2A2D35" } },
  },
});

// Brand facts that links and templates may use. Links may only point to these domains.
export const brand = {
  name: "Proven",
  domains: ["proven-rust.vercel.app"],
  theme: proven,
};

// Font files for the outputs that need bytes (Canvas and PDF), relative to the templates folder.
export const fontFiles = [
  { family: "Inter Tight", src: "../assets/fonts/InterTight-400.woff", weight: 400, style: "normal" },
  { family: "Inter Tight", src: "../assets/fonts/InterTight-600.woff", weight: 600, style: "normal" },
  { family: "Inter Tight", src: "../assets/fonts/InterTight-700.woff", weight: 700, style: "normal" },
  { family: "Geist Mono", src: "../assets/fonts/GeistMono-400.woff", weight: 400, style: "normal" },
  { family: "Geist Mono", src: "../assets/fonts/GeistMono-600.woff", weight: 600, style: "normal" },
];
