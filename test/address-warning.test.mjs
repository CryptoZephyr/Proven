import { test } from "node:test";
import assert from "node:assert/strict";
import { render, Email, Page } from "@hyper-elements/react";
import { createElement as h } from "react";
import { migrationEmail } from "../templates/migration-email.mjs";
import { migrationPage } from "../templates/migration-page.mjs";
import { ADDRESS_WARNING } from "../templates/migration-shared.mjs";
import { FACTS } from "../templates/migration.mjs";

const all = ["ratio", "migratedTotal", "newToken", "oldToken", "contract", "implementation", "officialPage"];
const addressRe = /0x[0-9a-fA-F]{40}/g;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

for (const [name, t] of [["Email", migrationEmail], ["Page", migrationPage]]) {
  test(`${name}: every address is followed by the locked warning`, async () => {
    const { html } = await render(h(t, { ...t.example, facts: all }));
    const factsHtml = html.split("Signed copy")[0];
    const addresses = factsHtml.match(addressRe) ?? [];
    assert.ok(addresses.length >= 3, `expected addresses in output, got ${addresses.length}`);
    for (const addr of addresses) {
      const after = factsHtml.slice(factsHtml.indexOf(addr));
      assert.match(after.slice(0, 2000), new RegExp(esc(ADDRESS_WARNING)), `no warning after ${addr}`);
    }
  });
}

test("the warning text is fixed in the template, not a field", () => {
  assert.equal(Object.keys(migrationEmail.fields).includes("warning"), false);
  assert.equal(FACTS.facts.contract.startsWith("0x"), true);
});
