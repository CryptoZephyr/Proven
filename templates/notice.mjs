// Canonical notice text and id. Signing lives in scripts/sign-notice.mjs so the private key never enters this module.
import { keccak256, toBytes, toHex } from "viem";
import facts from "../brand/facts.snapshot.json" with { type: "json" };

export const VERIFY_URL = "https://proven-rust.vercel.app/verify.html";

// Words plus facts. A scam copy with the right numbers and a fake link or rewritten sentence will not match.
export function canonicalMessage(snapshot = facts, words) {
  if (!words?.subject || !words?.headline || !words?.body) throw new Error("canonicalMessage needs subject, headline and body");
  const f = snapshot.facts;
  return [
    "Proven sample notice",
    "Signed with a sample key, not Polygon's key.",
    `subject: ${words.subject}`,
    `headline: ${words.headline}`,
    `body: ${words.body}`,
    `officialPage: ${f.officialPage}`,
    `block: ${snapshot.block}`,
    `contract: ${f.contract}`,
    `oldToken: ${f.oldToken}`,
    `newToken: ${f.newToken}`,
    `ratio: ${f.ratio}`,
    `migratedTotal: ${f.migratedTotal}`,
  ].join("\n");
}

export function noticeId(message) {
  return keccak256(toHex(toBytes(message))).slice(2, 10);
}

export function signedCopy(message, signature) {
  return `${message}\nSignature: ${signature}`;
}

// The signature line is what a holder pastes. Recovery uses that signature, not a signature the page already trusts.
export function parseSignedCopy(text) {
  const sig = String(text).match(/Signature:\s*(0x[0-9a-fA-F]{130})/);
  const message = String(text).replace(/\n?Signature:\s*0x[0-9a-fA-F]{130}\s*$/i, "").trim();
  return { message, signature: sig ? sig[1] : null };
}

export function changedFields(pasted, signed) {
  const a = pasted.split("\n");
  const b = signed.split("\n");
  const changed = [];
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (a[i] === b[i]) continue;
    changed.push((b[i] || a[i] || "line").split(":")[0]);
  }
  return changed;
}
