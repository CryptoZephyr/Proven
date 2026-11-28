import { defineTheme } from "@hyper-elements/react";

// Proven brand: Ink and amber. Navy text and buttons on warm cream, amber for accents.
export const proven = defineTheme({
  colors: {
    background: "#FAF7F0",
    foreground: "#111827",
    primary: "#111827",
    primaryForeground: "#FFFFFF",
    accent: "#F59E0B",
    muted: "#6B7280",
    border: "#E7E2D6",
  },
  fonts: { body: "Inter, Arial, sans-serif", heading: "Inter, Arial, sans-serif" },
  fontSizes: { body: 16 },
  lineHeights: { body: 1.5 },
  radii: { md: 8 },
  elements: {
    Button: { borderRadius: 8, hover: { backgroundColor: "#374151" } },
  },
});

// Brand facts that links and templates may use. Links may only point to these domains.
export const brand = {
  name: "Proven",
  domains: ["proven-rust.vercel.app"],
  theme: proven,
};
