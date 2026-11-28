import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { render, Email, Heading, Text, Button } from "@hyper-elements/react";
import { proven } from "../brand/theme.mjs";

test("Proven theme applies its colors to a rendered Email", async () => {
  const { html } = await render(
    h(Email, { theme: proven, previewText: "theme" },
      h(Heading, { level: 1 }, "Migration notice"),
      h(Text, null, "Body copy"),
      h(Button, { href: "https://example.com" }, "Check")),
  );
  assert.match(html, /#F4F1EA/i);
  assert.match(html, /#16181D/i);
});

test("design system: palette, fonts and the Seal reach every output", async () => {
  const { color, fontFiles } = await import("../brand/theme.mjs");
  const { readFileSync, existsSync } = await import("node:fs");
  const { SEAL } = await import("../templates/migration-shared.mjs");
  assert.equal(color.paper, "#F4F1EA");
  assert.equal(color.redline, "#B42318");
  for (const f of fontFiles) assert.ok(existsSync(new URL(f.src, new URL("../templates/", import.meta.url))), f.src);
  const { migrationEmail } = await import("../templates/migration-email.mjs");
  const { migrationPage } = await import("../templates/migration-page.mjs");
  for (const t of [migrationEmail, migrationPage]) {
    const { html } = await render(h(t, t.example));
    assert.ok(html.includes(SEAL), `${t.id} shows the Seal`);
    assert.ok(!html.includes("Proven template example (sample)"), `${t.id} no longer brands the notice as Proven`);
  }
  assert.ok(readFileSync(new URL("../assets/fonts/LICENSE-InterTight.txt", import.meta.url), "utf8").includes("Open Font License"));
});
