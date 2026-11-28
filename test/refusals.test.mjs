import { test } from "node:test";
import assert from "node:assert/strict";
import { migrationEmail } from "../templates/migration-email.mjs";
import { explainProse, readableCheck } from "../templates/migration.mjs";

const honest = migrationEmail.example;
const refusals = (body) => readableCheck(migrationEmail, { ...honest, body }).diagnostics.filter((d) => d.code === "template/value");

test("digit is named", () => {
  const [d] = refusals("Get 50% now");
  assert.equal(d.message, 'body: refused, it contains digit or numeral "5".');
});

test("percent sign is named", () => {
  assert.equal(explainProse("up 50%")?.kind, "digit or numeral");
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
  assert.equal(explainProse("Last Chance")?.kind, "urgency phrase");
  assert.equal(explainProse("Don't  miss this")?.kind, "urgency phrase");
});

test("clean prose is not explained", () => {
  assert.equal(explainProse("Everyone can migrate whenever they choose"), null);
});

test("readable message never prints the regex", () => {
  for (const d of refusals("Migrate before Friday")) {
    assert.ok(!d.message.includes("^(?!"), d.message);
    assert.match(d.message, /date or time word "Friday"/);
  }
});

test("numerals in any form are refused: fractions, roman, circled, plurals", () => {
  for (const body of ["½ of the MATIC", "Ⅻ months", "① for ②", "Millions of holders", "Hundreds of wallets", "a quarter more", "a dozen tokens", "Migrate by Xmas"]) {
    assert.ok(explainProse(body), `should refuse: ${body}`);
  }
});

test("plain wording with now, last and before passes", () => {
  for (const body of ["Migration is now live", "Read the last step", "Check this before you start"]) {
    assert.equal(explainProse(body), null, `should pass: ${body}`);
  }
});

test("loss threats are refused as phrases, plain now, last and before still pass", async () => {
  const { PROSE_PATTERN, explainProse } = await import("../templates/migration.mjs");
  const re = new RegExp(PROSE_PATTERN, "u");
  const threats = ["Migrate now or lose it", "Swap or you'll lose your MATIC", "Swap or you’ll lose access",
    "Your tokens will be burned", "Your MATIC will be deleted", "Migrate right now", "Do it while you can",
    "Before it's too late", "Now or never", "Your balance will be frozen", "MATIC becomes worthless"];
  for (const t of threats) {
    assert.equal(re.test(t), false, t);
    assert.ok(explainProse(t), t);
  }
  for (const t of ["Migration is now live", "Read the last step", "Check this before you start",
    "Holders do not lose anything by waiting", "Everyone can migrate whenever they choose"]) {
    assert.equal(re.test(t), true, t);
  }
});
