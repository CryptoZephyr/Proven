// Signs the sample notice. The private key stays in PROVEN_SIGNING_KEY (default /opt/data/proven-demo-signing-key) and is never printed or committed.
import { mkdir, readFile, writeFile, chmod } from "node:fs/promises";
import { dirname } from "node:path";
import { generatePrivateKey, privateKeyToAccount } from "viem/accounts";
import { canonicalMessage, noticeId, VERIFY_URL } from "../templates/notice.mjs";
import { migrationEmail } from "../templates/migration-email.mjs";

const keyPath = process.env.PROVEN_SIGNING_KEY ?? "/opt/data/proven-demo-signing-key";

async function loadOrCreateKey() {
  try {
    const existing = (await readFile(keyPath, "utf8")).trim();
    if (!/^0x[0-9a-fA-F]{64}$/.test(existing)) throw new Error("signing key file is not a private key");
    return existing;
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
    const created = generatePrivateKey();
    await mkdir(dirname(keyPath), { recursive: true });
    await writeFile(keyPath, created + "\n", { mode: 0o600 });
    await chmod(keyPath, 0o600);
    return created;
  }
}

const privateKey = await loadOrCreateKey();
const account = privateKeyToAccount(privateKey);
const message = canonicalMessage(undefined, {
  subject: migrationEmail.example.subject,
  headline: migrationEmail.example.headline,
  body: migrationEmail.example.body,
});
const signature = await account.signMessage({ message });
const notice = {
  id: noticeId(message),
  address: account.address,
  message,
  signature,
  verifyUrl: VERIFY_URL,
  label: "Sample signing key. Not Polygon's key.",
};
const body = JSON.stringify(notice, null, 2) + "\n";
await writeFile(new URL("../brand/notice.json", import.meta.url), body);
await writeFile(new URL("../site/notice.json", import.meta.url), body);
console.log(`signed notice ${notice.id} by ${notice.address}`);
console.log(`key file ${keyPath} (not in the repo)`);
