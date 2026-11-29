import { test } from "node:test";
import assert from "node:assert/strict";
import { readableCheck } from "../templates/migration.mjs";
import { migrationEmail } from "../templates/migration-email.mjs";

const base = {
  ...migrationEmail.example,
  link: "https://portal.polygon.technology/pol-upgrade",
  facts: ["ratio", "officialPage"],
};

test("a lookalike domain typed in prose is refused", () => {
  const r = readableCheck(migrationEmail, {
    ...base,
    body: "A lookalike page exists at portal-polygon.technology so be careful.",
  });
  assert.equal(r.valid, false);
  assert.match(r.diagnostics.map((d) => d.message).join(" "), /unofficial domain "portal-polygon.technology"/);
});

test("the official domain typed in prose still passes", () => {
  const r = readableCheck(migrationEmail, {
    ...base,
    body: "Read the notice at portal.polygon.technology before you migrate.",
  });
  assert.equal(r.valid, true, JSON.stringify(r.diagnostics));
});

test("a false sentence with no number and no domain still passes", () => {
  const r = readableCheck(migrationEmail, {
    ...base,
    body: "A bonus airdrop has been applied to your account.",
  });
  assert.equal(r.valid, true);
});
