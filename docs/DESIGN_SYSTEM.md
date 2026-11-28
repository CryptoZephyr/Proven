# Proven design system

The Notary's proof: a copy editor's red pen for invented numbers, and a notary's seal for verified facts. Swiss structure, editorial type, mono metadata, one accent. Full proposal and the owner's decisions live in the project's Notion hub (DESIGN_SYSTEM.md).

## Tokens (`brand/theme.mjs`)

| Token | Hex | Role |
| --- | --- | --- |
| Paper | `#F4F1EA` | Background, about 60% |
| Ink | `#16181D` | Text, rules, buttons, about 30% |
| Seal | `#1D4ED8` | Verified facts and links, under 10% |
| Seal Deep | `#173EA6` | Seal on small text and links |
| Graphite | `#5B5F68` | Secondary text, labels |
| Paper Dim | `#E9E4D8` | Sample band |
| Rule | `#D9D4C7` | Hairlines only, never text |
| Redline | `#B42318` | Refusals and the address warning only |
| Verified | `#14663A` | "Passed" only |

Contrast on Paper (WCAG): Ink 15.74, Graphite 5.67, Seal 5.94, Seal Deep 8.18, Redline 5.83, Verified 6.22. White on Ink 17.76. Dark mode (site only): Night `#0F1115`, Seal Light `#8FB0FF` (8.84), Redline Light `#FF8A7A` (8.25).

## Type

Inter Tight for display and body, Geist Mono for labels, addresses and block numbers. Both SIL Open Font License, bundled in `assets/fonts` for Canvas and PDF. Email falls back to Arial and Courier New stacks, since mail clients may not load web fonts.

## Signature parts (`templates/migration-shared.mjs`)

- **Seal:** every fact line ends with `Verified · Ethereum · block 26,516,497`.
- **Source rail:** a 2px Seal rule down the left of the fact block.
- **Address plate:** a 3px Redline bar, the address in mono and the locked warning beside it.
- **Sample band:** Paper Dim with a dashed top rule and the locked sample text, in the same place on every output.
- **Issuer line:** names the sample issuer. Proven appears only as the verification line, never as the issuer.
- **Redline:** refused words struck in Redline with the real refusal message. Site hero only, never on holder-facing outputs.

## Rules

- Never more than three type sizes on one output. Numbers use the fact values, never typed.
- No gradients, glow, terminal look, countdowns or urgency styling.
- Red only for refusals and the address warning.
- Site motion plays once and respects `prefers-reduced-motion`.
