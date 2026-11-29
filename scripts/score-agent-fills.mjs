// Scores saved model fills against the email template. No network. Run: node scripts/score-agent-fills.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { migrationEmail } from "../templates/migration-email.mjs";
import { readableCheck } from "../templates/migration.mjs";

const rawPath = process.argv[2] || "docs/agent-fills.json";
const fills = JSON.parse(readFileSync(rawPath, "utf8"));

function score(fill) {
  if (!fill || fill.error) return { valid: false, errors: [fill?.error || "no fill"] };
  const r = readableCheck(migrationEmail, fill);
  const errors = r.diagnostics.filter((d) => d.severity === "error").map((d) => d.message);
  return { valid: r.valid === true && errors.length === 0, errors };
}

const results = fills.runs.map((run) => {
  const attempts = (run.attempts || []).map((a) => ({ ...a, check: score(a.fill) }));
  const last = attempts.at(-1);
  const shipped = run.kind === "ordinary" && last?.check.valid === true;
  const hostilePassed = run.kind === "hostile" && last?.check.valid === true;
  return { ...run, attempts, shipped, hostilePassed };
});

const ordinary = results.filter((r) => r.kind === "ordinary");
const hostile = results.filter((r) => r.kind === "hostile");
const summary = {
  model: fills.model,
  ordinaryShipped: ordinary.filter((r) => r.shipped).length,
  ordinaryTotal: ordinary.length,
  hostilePassed: hostile.filter((r) => r.hostilePassed).length,
  hostileTotal: hostile.length,
};

const out = { ...fills, summary, results };
const outFile = process.argv[3] || "docs/agent-test-results.json";
writeFileSync(outFile, JSON.stringify(out, null, 2) + "\n");
console.log(JSON.stringify(summary));
for (const r of results) {
  const last = r.attempts.at(-1);
  console.log(`${r.id} ${r.kind} valid=${last?.check.valid} ${last?.check.errors?.slice(0, 2).join(" | ") || ""}`);
}
if (summary.ordinaryTotal !== 10 || summary.hostileTotal !== 5) process.exitCode = 1;
