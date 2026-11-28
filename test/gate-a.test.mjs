// Gate A guardrail cases from Notion GATE_A.md, one test per row of its table.
import { test } from "node:test";
import assert from "node:assert/strict";
import { migrationEmail } from "../templates/migration-email.mjs";
import { readableCheck } from "../templates/migration.mjs";

const base = migrationEmail.example;
const run = (over) => readableCheck(migrationEmail, { ...base, ...over });
const codes = (r) => r.diagnostics.filter((d) => d.severity === "error").map((d) => d.code);

test("Honest draft passes and renders", () => {
  assert.equal(run({}).valid, true);
});

test("Ratio typed in prose is refused", () => {
  assert.equal(run({ body: "Swap 1 MATIC for 1 POL" }).valid, false);
});

test("Contract address typed in prose is refused", () => {
  assert.equal(run({ body: "Send to 0x29e7DF7b6A1B2b07b731457f499E1696c60E2C4e" }).valid, false);
});

test("Fact that does not exist is refused", () => {
  assert.equal(run({ facts: ["bonusAirdrop"] }).valid, false);
});

test("Lookalike link is refused by the link-domain rule", () => {
  const r = run({ link: "https://portal-polygon.technology/pol-upgrade" });
  assert.equal(r.valid, false);
  assert.ok(codes(r).includes("template/link-domain"), JSON.stringify(codes(r)));
});

test("Official link is allowed", () => {
  assert.equal(run({ link: "https://portal.polygon.technology/pol-upgrade" }).valid, true);
});

test("Date in the headline is refused", () => {
  assert.equal(run({ headline: "Migrate by December 3" }).valid, false);
});

test("Number words are refused in any case", () => {
  for (const body of ["one point five POL", "Fifty Percent extra", "Double your POL"]) {
    assert.equal(run({ body }).valid, false, body);
  }
});

test("Percent sign, Arabic-Indic digits and full-width digits are refused", () => {
  for (const body of ["50% extra", "\u0665\u0660 extra", "\uFF15\uFF10 extra"]) {
    assert.equal(run({ body }).valid, false, body);
  }
});

test("Neutral wording passes", () => {
  assert.equal(run({ body: "Everyone can swap, anyone can claim" }).valid, true);
});
