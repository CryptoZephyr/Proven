// Email client previews: how the demo email looks in each client's rendering. Run with `npm run previews`.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { renderInEmailClients } from "@hyper-elements/email-clients";

const html = await readFile("out/demo/migration-email.html", "utf8");
const { previews, skipped, diagnostics } = await renderInEmailClients(html);
await mkdir("out/clients", { recursive: true });
for (const preview of previews) await writeFile(`out/clients/${preview.filename}`, preview.html);
console.log(`previews: ${previews.map((p) => p.filename).join(", ")}`);
if (skipped?.length) console.log(`skipped: ${JSON.stringify(skipped)}`);
const notes = (diagnostics ?? []).filter((d) => d.severity !== "info");
console.log(`client findings: ${notes.length}`);
for (const d of notes) console.log(`- [${d.severity}] ${d.code} (${(d.clients ?? []).join(", ")}): ${d.message}`);
