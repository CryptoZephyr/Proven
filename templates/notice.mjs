// Canonical notice text and id. Signing lives in scripts/sign-notice.mjs so the private key never enters this module.
import { keccak256, toBytes, toHex } from "viem";
import facts from "../brand/facts.snapshot.json" with { type: "json" };

export const VERIFY_URL = "https://proven-rust.vercel.app/verify.html";

export function canonicalMessage(snapshot = facts) {
  const f = snapshot.facts;
  return [
    "Proven sample notice",
    "Signed with a sample key, not Polygon's key.",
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
