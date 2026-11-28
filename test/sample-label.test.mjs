import { test } from "node:test";
import assert from "node:assert/strict";
import { render } from "@hyper-elements/react";
import { createElement as h } from "react";
import { migrationEmail } from "../templates/migration-email.mjs";
import { migrationPage } from "../templates/migration-page.mjs";
import { SAMPLE_NOTE } from "../templates/migration-shared.mjs";
import { FACTS } from "../templates/migration.mjs";

for (const [name, t] of [["Email", migrationEmail], ["Page", migrationPage]]) {
  test(`${name}: says it is a sample, not a live notice`, async () => {
    const { html } = await render(h(t, t.example));
    assert.ok(html.includes(SAMPLE_NOTE.replace(/'/g, "&#x27;")) || html.includes(SAMPLE_NOTE), `${name} lacks the sample note`);
  });
}

test("migrated total states the block it was read at", () => {
  assert.match(FACTS.facts.migratedTotal, /block 26516497/);
});
