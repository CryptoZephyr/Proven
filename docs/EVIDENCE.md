# Evidence

Every claim the project makes, with its source. A claim not on this page is not made. Copied from the project's EVIDENCE page.

## Migrations hinge on ratios, contracts and deadlines

- Polygon MATIC to POL started on 2024-09-04. MATIC held on Ethereum had to use Polygon's official migration contract. [KuCoin](https://www.kucoin.com/news/articles/polygon-labs-announces-token-migration-from-matic-to-pol-on-september-4-2024), [CryptoPotato](https://cryptopotato.com/polygon-begins-transition-from-matic-to-pol-heres-what-you-need-to-know/)
- Sky MKR to SKY: 1 MKR = 24,000 SKY, with a penalty for late conversion from 2025-09-22. [CoinJar](https://www.coinjar.com/en-nl/learn/maker-mkr-dai-usds)
- Sonic FTM to S: the Fantom Opera network stops on 2026-07-01. Holders must use the official upgrade portal. [imToken](https://support.token.im/hc/en-us/articles/59433262218265-Fantom-Migration-Deadline-Approaching)

## Each of those migrations was targeted by fake sites

- A phishing alert about a fake site impersonating Polygon's migration. [UBITQUITY](https://ubitquity.medium.com/ubitquity-x-phishing-scam-alert-fake-website-impersonating-polygon-matic-to-pol-migra-a947bbddab42)
- CoinJar warns that scammers buy search ads for terms like "Swap MATIC to POL". [CoinJar](https://www.coinjar.com/learn/matic-to-pol)
- CoinJar says large migrations like MKR to SKY are a common target, and tells users to type sky.money directly. [CoinJar](https://www.coinjar.com/en-nl/learn/maker-mkr-dai-usds)
- imToken warns about fake migration sites, fake support and fake approval pages for Sonic. [imToken](https://support.token.im/hc/en-us/articles/59433262218265-Fantom-Migration-Deadline-Approaching)

## Wallets and exchanges republish the same facts

- imToken's Sonic deadline notice, CoinJar's guides for all three migrations and KuCoin's Polygon article each restate the project's facts. Sources above.

## Mistakes are permanent

- A user lost about $226,000 sending ANSEM tokens to the token's own contract address. [CryptoRank](https://cryptorank.io/news/feed/b5a4d-user-loses-226k-ansem-token-contract-address)
- Tokens sent to a wrong address are generally unrecoverable. [CoinGecko](https://www.coingecko.com/learn/what-happens-when-crypto-is-sent-to-the-wrong-address)

## The sample migration (MATIC to POL)

- Polygon's official route for MATIC on Ethereum is portal.polygon.technology/pol-upgrade. [Polygon support](https://support.polygon.technology/support/solutions/articles/82000912953-how-can-i-migrate-my-matic-tokens-to-pol-)
- Polygon warns that sending MATIC to the smart contract address results in loss of funds. [Polygon blog](https://polygon.technology/blog/matic-to-pol-migration-is-now-live-everything-you-need-to-know)
- The contract is 1:1 with no deadline, read from its verified source. A real migration transaction is `0x85ad50ffd592016dc2bd84f8cbf5660f59e6e166f935d3f7a624dd866bbb1d43` (block 26488487, `migrate(uint256)`, status success on Blockscout). Re-read with `npm run facts`.

## Scale

- About $84M lost to tracked wallet-drainer phishing on EVM chains in 2025, down 83% from 2024. [Scam Sniffer](https://drops.scamsniffer.io/scam-sniffer-2025-crypto-phishing-losses-fall-83-to-84-million/)

## Sponsor

- Hyper Elements describes itself as "the content engine for agents". [hyperelements.dev](https://hyperelements.dev/)
- Its docs recommend a values file where AI-written content is rendered unreviewed. The `brand-templates` skill is in `skills/brand-templates/SKILL.md`, from [the upstream repo](https://github.com/hyper-elements/hyper-elements).

## Claims dropped

- "Protocols publish wrong contract addresses." No confirmed case found.
- "Teams write these notices with AI." No evidence found. The guardrail works for any writer.
- A count of exchange swap notices. Not verified, so no number.

## Not known, and not claimed

- Who pays.
- Whether projects, wallets or exchanges adopt it.
