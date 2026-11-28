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
  assert.match(html, /#FAF7F0/i);
  assert.match(html, /#111827/i);
});
