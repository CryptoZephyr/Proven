import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createElement as h } from "react";
import { render } from "@hyper-elements/react";
import { recoverMessageAddress } from "viem";
import notice from "../brand/notice.json" with { type: "json" };
import { canonicalMessage, noticeId } from "../templates/notice.mjs";
import { migrationEmail } from "../templates/migration-email.mjs";
import { migrationPage } from "../templates/migration-page.mjs";
import { migrationPdf } from "../templates/migration-pdf.mjs";
import { migrationCard } from "../templates/migration-card.mjs";

function forgeContract(message) {
  return message.replace(/contract: (0x[0-9a-fA-F]{39})([0-9a-fA-F])/, (_, head, last) => {
    return `contract: ${head}${last.toLowerCase() === "a" ? "b" : "a"}`;
  });
}

test("committed signature recovers the published sample address", async () => {
  assert.equal(notice.message, canonicalMessage());
  assert.equal(notice.id, noticeId(notice.message));
  const recovered = await recoverMessageAddress({ message: notice.message, signature: notice.signature });
  assert.equal(recovered, notice.address);
});

test("a one-character change to the contract is not the signed notice", async () => {
  const forged = forgeContract(notice.message);
  assert.notEqual(forged, notice.message);
  const recovered = await recoverMessageAddress({ message: forged, signature: notice.signature });
  assert.notEqual(recovered.toLowerCase(), notice.address.toLowerCase());
});

test("email and page carry the notice id and the verify link", async () => {
  for (const t of [migrationEmail, migrationPage]) {
    const { html } = await render(h(t, t.example));
    assert.ok(html.includes(notice.id), `${t.id} lacks the notice id`);
    assert.ok(html.includes("Verify this notice"), `${t.id} lacks the verify line`);
    assert.ok(html.includes(notice.verifyUrl), `${t.id} lacks the verify url`);
  }
});

test("pdf and card examples still pass check and name the notice", () => {
  for (const t of [migrationPdf, migrationCard]) {
    assert.equal(t.check(t.example).valid, true, t.id);
  }
  const pdf = readFileSync(new URL("../templates/migration-pdf.mjs", import.meta.url), "utf8");
  const card = readFileSync(new URL("../templates/migration-card.mjs", import.meta.url), "utf8");
  assert.match(pdf, /NOTICE_ID/);
  assert.match(pdf, /VERIFY_URL/);
  assert.match(card, /NOTICE_ID/);
  assert.match(card, /verify\.html/);
});

test("verify page checks the committed notice and has a forged-copy path", () => {
  const page = readFileSync(new URL("../site/verify.html", import.meta.url), "utf8");
  assert.match(page, /notice\.json/);
  assert.match(page, /recoverMessageAddress/);
  assert.match(page, /Show a forged copy/);
  assert.match(page, /matic/);
  const siteCopy = readFileSync(new URL("../site/notice.json", import.meta.url), "utf8");
  assert.equal(siteCopy, readFileSync(new URL("../brand/notice.json", import.meta.url), "utf8"));
});
