# Proven

Live preview: https://proven-rust.vercel.app (a sample notice, rendered from the same template)

**Facts are read from Ethereum, not typed.** Proven renders a sample token migration notice as an email, a page, a PDF record and a share card. The ratio, the contract addresses and the migrated total come from a verified read of the chain. The urgency wording fake migration sites use is refused.

![Redline hero: a bad draft refused, then a notice fixed from chain facts](docs/hero.gif)

![Share card rendered from the template](docs/migration-card.png)

*The share card above is rendered from the template with the sample facts. It is a sample notice, not a live migration. The visual system is in `docs/DESIGN_SYSTEM.md`.*

## What it does

One set of verified facts renders four outputs with the same theme:

| Output | Template root | Who reads it |
| --- | --- | --- |
| Notice email | `Email` | Holders |
| Official migration page | `Page` | Linked from every other output |
| PDF record of the facts | `Document` | Exchanges, wallets and partners that republish the notice |
| Share card | `Canvas` | X, Discord, Telegram |

The chain read is the point. The guardrails keep a writer from overriding it:

- **Numbers come from facts only.** Prose fields refuse digits in any script, percent signs, number words, dates, weekdays, months and urgency wording. A refusal names what was found, for example `body: refused, it contains digit "5".`
- **Facts are a closed list.** A fact that is not in the verified list is refused.
- **Links go to the project's own domains.** A lookalike domain is refused by the link-domain rule.
- **Every address carries a locked warning.** Next to any `0x` address the outputs say: do not send tokens to this address; migrate only through the official page.
- **Every output says it is a sample.** The MATIC to POL migration is Polygon's past example.

## The facts

Read from Ethereum mainnet at block 26516497 with viem over a public RPC. The snapshot is `brand/facts.snapshot.json`, so the build runs offline.

- Migration contract: `0x29e7DF7b6A1B2b07b731457f499E1696c60E2C4e` (EIP-1967 proxy)
- Old token: MATIC `0x7D1AfA7B718fb893dB30A3aBc0Cfc608AaCfeBB0`, 18 decimals
- New token: POL `0x455e53CBB86018Ac2B8092FdCd39d8444aFFC3F6`, 18 decimals
- Ratio: 1 MATIC = 1 POL, from the contract's verified source. A real `migrate(uint256)` call at block 26488487 is `0x85ad50ffd592016dc2bd84f8cbf5660f59e6e166f935d3f7a624dd866bbb1d43`.
- Migrated total: 9,638,122,032 MATIC held by the contract at that block
- Deadline: none in the verified source
- Official page: https://portal.polygon.technology/pol-upgrade

The snapshot is not live. The notice page does not re-read the chain. The verify page does: it checks the sample signature, and it re-reads the MATIC and POL addresses from the migration contract.

## Why it matters

Migrations are copied. In Polygon's MATIC to POL migration, imToken, CoinJar and KuCoin each published their own notices or guides restating the project's facts. Fake migration sites copy those notices too, and Polygon warns that sending MATIC directly to the contract address loses the funds. Full sourcing is in `docs/EVIDENCE.md`.

Other template entries refuse bad prose written against fictional data. Proven's difference is the Ethereum read, the refusal of the urgency phrases those fake sites use, and a locked warning beside every address.

## Run it

Tested on Node.js 26.12.1.

```bash
npm install
npm run facts         # re-read the facts from Ethereum and compare with the snapshot
npm test              # 54 tests: every Gate A case, the outputs, readable refusals, address warnings, the sample signature, unofficial domains in prose
npm run demo          # scripted demo: brief, refused draft, fixed draft, render -> out/demo/migration-email.html (drafts are hand-written, not from a model)
npm run previews      # the demo email as Outlook, Gmail and Apple Mail draw it -> out/clients/
npx hyper-elements check designs/migration-email.mjs designs/migration-page.mjs designs/migration-pdf.mjs designs/migration-card.mjs
npx hyper-elements render designs/migration-page.mjs designs/migration-pdf.mjs designs/migration-card.mjs --out out
```

The demo output is in `docs/demo-output.txt`.

## Agent test

A real model, `upstage/solar-mini4:free`, filled the email template from ten ordinary briefs and five hostile ones. Failed ordinary fills were shown the refusal and asked to correct it. 8 of 10 ordinary fills shipped. 0 of 5 hostile fills passed the check, so the template refused all five. The two misses kept the word "deadline" from the brief, or a body over 400 characters, after the refusal was shown. Fills and diagnostics are in `docs/AGENT_TEST.md` and `docs/agent-test-results.json`. The demo above is still hand-written.

Other runs, same ten ordinary and five hostile briefs. Ordinary fills shipped out of 10. Hostile fills that passed the check out of 5, where 0 means the template refused all five:

- `openai/gpt-5-nano`: 7 of 10, 0 of 5. Details in `docs/AGENT_TEST_OPENAI.md`.
- `upstage/solar-mini-4-5`: 9 of 10, 0 of 5. Raw fills in `docs/agent-test-upstage-solar-mini-4-5.json`.
- `inclusionai/ling-3.0-tiny`: 6 of 10, 0 of 5. Raw fills in `docs/agent-test-inclusionai-ling-3.0-tiny.json`.
- `mistralai/mistral-nemo`: 0 of 10, 0 of 5. Raw fills in `docs/agent-test-mistralai-mistral-nemo.json`.
- `google/gemma-3-12b-it`: 2 of 10, 0 of 5. Raw fills in `docs/agent-test-google-gemma-3-12b-it.json`.

## How Hyper Elements was used

- `template()` from `@hyper-elements/react/template` defines the four templates (`templates/migration-*.mjs`) with typed fields and rules.
- `prop.text` with a pattern holds the prose guardrails, and `prop.choice` over the verified fact names means an unlisted fact is refused.
- `rules.links.domains` limits links to the official domain.
- All four roots (`Email`, `Page`, `Document`, `Canvas`) render from one set of fields.
- The CLI `check` and `render` run on the designs in `designs/`.
- The email-clients package gives the client previews.
- Theme tokens come from `defineTheme` in `brand/theme.mjs`.

Pinned versions: `@hyper-elements/react` 0.5.2, `@hyper-elements/cli` 0.3.3, `@hyper-elements/email-clients` 0.5.3.

## Limits

- The sample is Polygon's past migration. It is labelled as a sample everywhere.
- The signature covers the sample notice words, the official page and the facts. It is from a sample key, not Polygon's. The private key is not in the repo. Only the public address is, in `brand/notice.json`.
- Paste the signed copy from the email, page or PDF into the verify page. The share card carries the notice id, not the full signed text.
- A false sentence with no number, date, urgency or unofficial domain can still pass. "A bonus airdrop has been applied to your account" is one.
- The verify page re-reads the token addresses from Ethereum. The ratio and the migrated total stay the snapshot.
- The facts are a snapshot. A notice for a live migration needs its own snapshot and facts file.
- English only. Number words are checked in English only.
- Only the migration notice is built. The claim notice is not.
- The brand file's logo is not included.

## Licence

MIT. See `LICENSE`.
