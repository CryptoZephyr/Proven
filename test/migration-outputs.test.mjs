import { test } from "node:test";
import assert from "node:assert/strict";
import { migrationPage } from "../templates/migration-page.mjs";
import { migrationPdf } from "../templates/migration-pdf.mjs";
import { migrationCard } from "../templates/migration-card.mjs";

for (const [name, t] of [["Page", migrationPage], ["PDF", migrationPdf], ["Card", migrationCard]]) {
  test(`${name}: honest example passes`, () => {
    const r = t.check(t.example);
    assert.equal(r.valid, true, JSON.stringify(r.diagnostics, null, 1));
  });
  test(`${name}: typed percent and urgency are refused`, () => {
    const bad = { ...t.example, headline: "Get 50% now" };
    assert.equal(t.check(bad).valid, false);
  });
  test(`${name}: invented fact is refused`, () => {
    assert.equal(t.check({ ...t.example, facts: ["bonusAirdrop"] }).valid, false);
  });
}
