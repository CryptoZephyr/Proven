import { test } from "node:test";
import assert from "node:assert/strict";
import { migrationEmail } from "../templates/migration-email.mjs";

const honest = migrationEmail.example;

test("honest notice with real facts passes", () => {
  const r = migrationEmail.check(honest);
  assert.equal(r.valid, true, JSON.stringify(r.diagnostics, null, 1));
});

test("typed ratio, digits and percent are refused", () => {
  assert.equal(migrationEmail.check({ ...honest, body: "Swap 1 MATIC for 1 POL." }).valid, false);
  assert.equal(migrationEmail.check({ ...honest, body: "Get a 50% bonus." }).valid, false);
});

test("number words are refused in any case", () => {
  for (const body of ["One point five POL per MATIC", "Fifty Percent extra", "Double your POL", "Everyone gets a Double"]) {
    assert.equal(migrationEmail.check({ ...honest, body }).valid, false, body);
  }
});

test("invented fact name is refused", () => {
  assert.equal(migrationEmail.check({ ...honest, facts: ["ratio", "bonusAirdrop"] }).valid, false);
});

test("deadline and urgency wording is refused", () => {
  assert.equal(migrationEmail.check({ ...honest, body: "Migrate before Friday" }).valid, false);
  assert.equal(migrationEmail.check({ ...honest, body: "This closes in December" }).valid, false);
  assert.equal(migrationEmail.check({ ...honest, headline: "Urgent: act now" }).valid, false);
  assert.equal(migrationEmail.check({ ...honest, headline: "Last Chance" }).valid, false);
});

test("neutral wording passes", () => {
  assert.equal(migrationEmail.check({ ...honest, body: "Everyone can migrate whenever they choose" }).valid, true);
});
