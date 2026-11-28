import { test } from "node:test";
import assert from "node:assert/strict";
import { migrationEmail } from "../templates/migration-email.mjs";
import { explainProse, readableCheck } from "../templates/migration.mjs";

const honest = migrationEmail.example;
const refusals = (body) => readableCheck(migrationEmail, { ...honest, body }).diagnostics.filter((d) => d.code === "template/value");

test("digit is named", () => {
  const [d] = refusals("Get 50% now");
  assert.equal(d.message, 'body: refused, it contains digit "5".');
});

test("percent sign is named", () => {
  assert.equal(explainProse("up 50%")?.kind, "digit");
  assert.equal(explainProse("a % fee")?.found, "%");
});

test("number word is named in any case", () => {
  assert.equal(explainProse("Double your POL")?.found, "Double");
  assert.equal(explainProse("One point five POL")?.found, "One");
});

test("date word is named", () => {
  assert.equal(explainProse("Migrate before Friday")?.found, "Friday");
});

test("urgency word and phrase are named", () => {
  assert.equal(explainProse("Urgent: act now")?.found, "Urgent");
  assert.equal(explainProse("Last Chance")?.found, "Last");
  assert.equal(explainProse("Don't  miss this")?.kind, "urgency phrase");
});

test("clean prose is not explained", () => {
  assert.equal(explainProse("Everyone can migrate whenever they choose"), null);
});

test("readable message never prints the regex", () => {
  for (const d of refusals("Migrate before Friday")) {
    assert.ok(!d.message.includes("^(?!"), d.message);
    assert.match(d.message, /urgency word "before"|date or time word "Friday"/);
  }
});
