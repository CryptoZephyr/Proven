import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { render, Email, Text } from "@hyper-elements/react";

test("toolchain renders a minimal Email", async () => {
  const { html } = await render(h(Email, { previewText: "smoke" }, h(Text, null, "Hello Proven")));
  assert.match(html, /Hello Proven/);
});
