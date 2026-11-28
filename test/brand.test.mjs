import { test } from "node:test";
import assert from "node:assert/strict";
import { brand } from "../brand/theme.mjs";

test("brand file names Proven and lists its verified official domain", () => {
  assert.equal(brand.name, "Proven");
  assert.deepEqual(brand.domains, ["proven-rust.vercel.app"]);
});
