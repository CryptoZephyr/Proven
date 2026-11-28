// Agent demo: brief, refused draft, fixed draft, render. Run with `npm run demo`.
import { writeFile, mkdir } from "node:fs/promises";
import { createElement as h } from "react";
import { render } from "@hyper-elements/react";
import { migrationEmail } from "../templates/migration-email.mjs";
import { explainProse, readableCheck } from "../templates/migration.mjs";

const brief = {
  audience: "MATIC holders",
  goal: "Tell holders how to migrate MATIC to POL, with the verified ratio and the official page",
  facts: ["ratio", "migratedTotal", "officialPage"],
};

const say = (step, text) => console.log(`\n== ${step}\n${text}`);

say("1. Brief", JSON.stringify(brief, null, 2));

// The agent's first draft. It types a number and an urgency phrase, the mistakes Gate A is about.
const refusedDraft = {
  subject: "Your MATIC can move to POL",
  preview: "The migration contract is verified and the official page is linked below",
  headline: "Migrate your MATIC to POL",
  body: "Swap 1 MATIC for 1 POL. Migrate before Friday, last chance.",
  facts: brief.facts,
};
const first = readableCheck(migrationEmail, refusedDraft);
const lines = [];
for (const [field, text] of Object.entries(refusedDraft)) {
  if (typeof text !== "string") continue;
  // Every banned thing in the field, not only the first one the template reports.
  let rest = text;
  for (let why = explainProse(rest); why; why = explainProse(rest)) {
    lines.push(`- ${field}: refused, it contains ${why.kind} "${why.found}".`);
    rest = rest.replace(why.found, " ");
  }
}
say("2. Refused draft", first.valid ? "UNEXPECTED: draft passed" : lines.join("\n"));

// Two more refusals from the demo flow: a lookalike link, and a fact that does not exist.
const lookalike = readableCheck(migrationEmail, { ...refusedDraft, body: "Read the notice.", link: "https://portal-polygon.technology/pol-upgrade" });
const invented = readableCheck(migrationEmail, { ...refusedDraft, body: "Migrate with the extra bonus.", facts: ["ratio", "bonusAirdrop"] });
const errors = (r) => r.diagnostics.filter((d) => d.severity === "error").map((d) => `- ${d.code}: ${d.message}`).join("\n");
say("2b. Lookalike link and invented fact", `link:\n${errors(lookalike) || "UNEXPECTED: passed"}\nfact:\n${errors(invented) || "UNEXPECTED: passed"}`);

// The agent's second draft: the same notice with the numbers taken from the verified facts and no urgency.
const fixedDraft = {
  ...refusedDraft,
  body: "Holders can migrate MATIC to POL through the migration contract at any time they choose.",
};
const second = readableCheck(migrationEmail, fixedDraft);
say("3. Fixed draft", second.valid ? "passes all checks" : `STILL REFUSED:\n${second.diagnostics.map((d) => d.message).join("\n")}`);
if (!second.valid) process.exitCode = 1;

if (second.valid) {
  const { html, diagnostics } = await render(h(migrationEmail, fixedDraft));
  await mkdir("out/demo", { recursive: true });
  await writeFile("out/demo/migration-email.html", html);
  say("4. Render", `wrote out/demo/migration-email.html (${html.length} bytes), ${diagnostics.length} render notes`);
}
