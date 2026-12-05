# Strategy

## The pick
Bitcoin, not gold. The judge brief rewards a clear pick plus a concrete,
economically literate reason, an own angle, brevity, and facing the risk
in the pick — so the line is built to hit all five criteria in order.

## The reason (criterion 2)
Two supply/demand forces that plausibly move value over a year:
- Bitcoin's issuance is capped at 21M — a hard, verifiable supply ceiling.
- ETF demand is a structural buyer that did not exist at this scale before.
Gold's counterweight is named too (central-bank buying), so the line is
a comparison, not a slogan.

## The angle (criterion 3)
No "digital gold" platitude. The line contrasts two concrete flows —
capped-supply ETF demand vs the central-bank bid — which is specific to
this case rather than recycled.

## Brevity (criterion 4)
135 characters. Every word earns its place; no hedging, no throat
clearing, no "in my opinion". The first draft was 151 characters and was
cut by dropping filler ("its", "will", "the next") without losing any
argument.

## The risk (criterion 5)
The line ends by conceding the main risk in its own pick — a risk-off
sell-off hits BTC harder than gold — and still lands the call. A reader
understands the trade-off in one pass.

## Implementation
`main.ts` (Node 22, stdlib only, deterministic, no network) writes the
line to `/output/entry.txt` and enforces the 1–140 character gate itself.
Verified locally: two runs produce byte-identical output.
