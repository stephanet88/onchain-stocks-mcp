# Changelog

## 0.3.4

- Token list refreshed 2026-12-21 by the weekly job.
- Listed in the official MCP registry as `io.github.stephanet88/onchain-stocks-mcp`.

## 0.3.3

- Token list refreshed 2026-11-02 by the weekly job: Visa, AppLovin, Vertiv, MP Materials and more issuers for Alphabet, MicroStrategy and SpaceX added; Moderna, Novo Nordisk and UnitedHealth dropped below the liquidity bar.

## 0.3.2

- No type casts in the tool layer: each tool validates its own arguments.
- Token list is `src/catalog.json`, validated at startup, so a broken file fails loudly.
- `npm run build` cleans `dist/` first (0.3.0 and 0.3.1 shipped a leftover `dist/tools.js`, unused).

## 0.3.1

- Each tool call has a 30 s deadline: in-flight requests and retry waits are cancelled, and the tool returns what arrived in time, labelling the rest "tool time limit reached".

## 0.3.0

- Requests time out after 10 s and come back as a labelled error ("timed out", "rate limited", "no route") instead of hanging.
- Each tool is defined once: its zod input is both the MCP schema and the validation.
- Tools split into `keyless.ts` and `keyed.ts`; issuer names read from the last " - " of the token name.
- Quotes are cached for 15 s, so agents repeating a question do not hit Jupiter again.
- Token list refreshed weekly by a GitHub Action that opens a pull request.

## 0.2.2

- `compare_issuers` shows each token against the real share price when a key is set.

## 0.2.1

- Keyless mode: `list_tokens`, `compare_issuers`, `quote_sizes` work without an API key.
- First release published from CI with npm provenance.

The `v0.2.0` tag exists but was never published to npm (trusted publishing was not set up yet).

## 0.1.0

- `search_stocks`, `quote_buy`, `risk_score` with a tokens.xyz key.
