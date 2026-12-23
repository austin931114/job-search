# Crypto, order books and market data (writer `crypto`, 2026-12-23)

Working notes for the draft `crypto` of research note 52 (missing industry topics). The draft adds two subjects to the study map: `ind-crypto` "Crypto: keys, custody and onchain data" and `ind-market` "Order books and market data". All pages listed in these notes were read on 2026-12-23 unless a line says otherwise.

## Why these topics

Three open applications need them, by their interview cards in `career-data/interview-prep/`:

- Coinbase, Specialist, Custody Product Operations (tracker row 138, sheet `pm`): institutional custody, Prime Vault against Prime Custody, and asset changes (migrations, disablements, delistings). The posting names custody and asset lifecycle operations, and the card expects the work trial to be a Vault launch or a delisting plan.
- Dune, Solutions Engineer (row 59, sheet `solutions`): the posting makes blockchain data a must-have (transactions, logs, tokens, DEXs, stablecoins), and the card expects a DuneSQL exercise.
- Databento, Technical Support Engineer L1 (row 161, sheet `support`): the posting prefers market data familiarity, and the card expects API troubleshooting on market data.
- Not counted: Coinbase Data Analytics Engineer (row 51), posting closed. Its card item (how an exchange matches trades) is covered by `gi-mk-book` anyway.

Tags follow the owner's rule as corrected on 2026-12-23: where the evidence on rounds is thin, More important if the posting names the topic, otherwise Less important. Staking (`gi-cr-staking`) is Less important for `pm`, because posting 138 does not name it; everything else is More important for the roles listed.

## What the site already had (checked before writing)

- `ind-fin` (site/data/interview/industry-fin.js, topics fin-pay and fin-rules): how Coinbase earns from trading, USDC and staking; Coinbase's trust charters (the New York limited purpose trust company, the OCC national trust approval); the GENIUS Act; the Travel Rule; one line on what Dune sells. Not repeated; the new texts name the subject instead.
- `ind-sec`: what a SOC 2 audit proves. Not repeated; SOC 1 gets one or two lines.
- `market-databento` "Employer market: Databento" (site/data/guide/gaps-markets.js, section `mkt-databento`, added by another session at 18:15): Databento's business, prices and rivals, short definitions of the order book, the schemas, futures, options and equities, venues, datasets and publishers, live and historical, symbology, timestamps and the SIP; term cards `order-book`, `market-by-order`, `symbology`, `non-display-use`. The new market sections do not repeat these; they cover matching, choosing and reading schemas, and symbols in practice, and link to the primer.
- Greps of site/data (outside the cards) found no text on order types, matching, staking mechanics, custody tiers, multisig or MPC, delisting, varbinary, topic0 or DuneSQL. "address book", "best offer", "approval policy" and "sends and receives" exist in other senses (email, salary offers, DevSecOps, networking), so those term cards are `local`.

## Sections, questions and terms in the draft

- Sections: `gi-cr-basics`, `gi-cr-onchain`, `gi-cr-custody`, `gi-cr-assets`, `gi-cr-staking` (subject `ind-crypto`); `gi-mk-book`, `gi-mk-data`, `gi-mk-symbols` (subject `ind-market`).
- Questions: `gi-cr-01` to `gi-cr-06`, `gi-mk-01` to `gi-mk-06`.
- Terms: 30 for crypto (custody, staking, onchain data) and 15 for market data. No new card repeats a site card; `see` links to `order-book`, `market-by-order`, `symbology`, `soc-2-report` and `ip-allowlist`.

## Facts and sources

### Crypto basics (ethereum.org, Bitcoin developer guide)

- Accounts: key-controlled and contract accounts; the address is the last 20 bytes of the Keccak-256 hash of the public key; "an account is not a wallet". https://ethereum.org/en/developers/docs/accounts/
- Transactions: from, to, value in wei (1 ETH = 10^18 wei), nonce, gas limit, fees, signature; the pool, a block, then justified and finalized. https://ethereum.org/en/developers/docs/transactions/
- Gas: fee = gas used times (base fee + tip); the base fee is burned, the tip goes to the validator; 21,000 gas for a plain transfer; gwei = 10^-9 ETH. https://ethereum.org/en/developers/docs/gas/
- Proof of stake: 12-second slots, 32-slot epochs, checkpoints finalized by two thirds of staked ETH; 32 ETH per validator. https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/
- About 15 minutes to finalize; single slot finality is still research. https://ethereum.org/en/roadmap/single-slot-finality/
- Bitcoin: about 2,016 blocks in two weeks; each new block makes a change costlier; m of n multisig. https://developer.bitcoin.org/devguide/block_chain.html and https://developer.bitcoin.org/devguide/transactions.html
- USDC has 6 decimals: https://developers.circle.com/cpn/guides/transactions/grant-usdc-allowance-to-permit2 ; the Ethereum contract address: https://developers.circle.com/stablecoins/usdc-contract-addresses

### Staking

- Slashing (two proposals in one slot, contradictory votes), 1/4096 first penalty, a larger penalty when many are slashed in the same period, removal; missed votes cost about the rewards. https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/rewards-and-penalties/
- Withdrawals since April 2023; Pectra (May 2025) allows validators of up to 2,048 ETH; exit time varies. https://ethereum.org/en/staking/withdrawals/
- SEC Division of Corporation Finance, statement on protocol staking, 2025-05-29 (solo, delegated and custodial staking; liquid staking and restaking left out). https://www.sec.gov/newsroom/speeches-statements/statement-certain-protocol-staking-activities-052925
- Commission interpretation of 2026-03-17 with the CFTC (press release 2026-30). https://www.sec.gov/newsroom/press-releases/2026-30-sec-clarifies-application-federal-securities-laws-crypto-assets
- Crypto@SEC list of actions, updated 2026-12-18 (liquid staking statement 2025-08-05; custody proposal 2026-10-01). https://www.sec.gov/featured-topics/crypto-task-force/cryptosec
- Coinbase 10-K for 2025: customers keep ownership; staked assets cannot be sold or moved while staked; slashing losses Coinbase may bear. https://www.sec.gov/Archives/edgar/data/1679788/000167978826000015/coin-20251231.htm
- Prime unbonding periods (ATOM and TIA 21 days, KSM 7, ETH about 9 to 10 days for a full unstake): Coinbase Help Center, read only as search summaries. https://help.coinbase.com/en/prime/staking/unbonding

### Custody

- Custody rule, 17 CFR 275.206(4)-2: qualified custodians, separate accounts, internal control report when the custodian is related to the adviser. https://www.law.cornell.edu/cfr/text/17/275.206(4)-2
- Advisers Act 202(a)(2): a supervised state trust company counts as a bank. https://www.law.cornell.edu/uscode/text/15/80b-2
- SEC IM no-action letter (Simpson Thacher, 2025-09-30): state trust companies as banks for crypto, with conditions (key management policies, audited statements, a SOC 1 or SOC 2 type report, segregation, no lending without consent). https://www.sec.gov/rules-regulations/no-action-interpretive-exemptive-letters/division-investment-management-staff-no-action-interpretive-letters/simpsonthacherbartlett093025
- SEC proposal of 2026-10-01 (File S7-2026-35, comments due 2026-12-07): still a proposal on Crypto@SEC as of 2026-12-18. https://www.sec.gov/rules-regulations/2026/10/s7-2026-35
- NYDFS custody guidance of 2025-09-30: segregation, omnibus wallets with only customer assets, no use for the custodian's own purposes. https://www.dfs.ny.gov/industry-guidance/industry-letters/il20250930-updated-guidance-custodial-structures
- Coinbase 10-K for 2025: hot and cold wallets; generally no more than 2% of custody assets in hot wallets; several human approvers to decrypt a key; a distributed release team for cold wallets; New York limited purpose trust company.
- Prime withdrawals: consensus approval by default; address book entries need consensus. https://docs.cdp.coinbase.com/prime/concepts/transactions/withdrawals
- Vault against Prime Custody, sweeps, omnibus wallet without staking, SOC 1 and SOC 2 Type II, up to 24 hours for Vault withdrawals, queued withdrawals in order, the onchain wallet's split key: Coinbase Help Center, read only as search summaries (pages under https://help.coinbase.com/en/prime/).
- AICPA on SOC 1: https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-1
- Threshold signing: NIST project page, updated 2026-12-22. https://csrc.nist.gov/projects/threshold-cryptography
- Cold, standby and hot tiers: BitGo developer docs (undated). https://developers.bitgo.com/docs/custody-starter-architecture-overview

### Asset changes

- Coinbase Prime status history: Blast network shutdown (trading suspended 2026-10-20, assets inaccessible if not moved by 2026-10-26); Aerodrome and Velodrome migration (notice 2026-10-28; November 2 to 6; legacy AERO 1 for 1, VELO about 0.044 AERO; Prime Vault not converted automatically); STG and PYR trading suspended 2026-11-20 with funds reachable; ATOM sends and receives paused 2026-11-30, back 2026-12-01; ZetaChain migration (notice 2026-12-04; no deposits from 2026-12-07). https://status.prime.coinbase.com/history.rss
- NYDFS listing and delisting guidance, 2023-11-15: covers BitLicensees and New York limited purpose trust companies; a delisting policy approved by the governing body; generally at least 30 calendar days' written notice to customers; NYDFS told at least 10 business days before customers. https://www.dfs.ny.gov/industry_guidance/industry_letters/il20231115_listing_virtual_currencies
- Posting 138 (saved 2026-12-22): https://www.coinbase.com/careers/positions/8477722?gh_jid=8477722

### Onchain data and DuneSQL

- DuneSQL is a Trino fork; varbinary addresses and hashes; UINT256 and INT256. https://dune.com/docs/query-engine/overview and https://dune.com/docs/query-engine/datatypes.md
- Varbinary functions (varbinary_to_uint256, varbinary_to_decimal, varbinary_ltrim, varbinary_substring). https://dune.com/docs/query-engine/Functions-and-operators/varbinary.md
- Efficient queries: time filters, blockchain filters, needed columns, curated tables first. https://dune.com/docs/query-engine/writing-efficient-queries
- ethereum.logs (topic0 is the event signature hash) and ethereum.traces (internal transactions). https://dune.com/docs/data-catalog/evm/ethereum/raw/logs.md and https://dune.com/docs/data-catalog/evm/ethereum/raw/traces.md
- tokens.transfers and dex.trades: https://dune.com/docs/data-catalog/curated/token-transfers/overview.md and https://dune.com/docs/data-catalog/curated/dex-trades/overview.md
- EIP-20 (Transfer event, optional decimals): https://eips.ethereum.org/EIPS/eip-20 ; Solidity ABI spec (topics, padding): https://docs.soliditylang.org/en/latest/abi-spec.html ; Uniswap v3 Swap event: https://raw.githubusercontent.com/Uniswap/v3-core/main/contracts/interfaces/pool/IUniswapV3PoolEvents.sol
- Trino types (BIGINT 64 bits, DECIMAL up to 38 digits, binary literals): https://trino.io/docs/current/language/types.html

### Order books and market data

- Order types: SEC investor bulletin "Trading Basics" (Pub. No. 141), https://www.sec.gov/files/investor/alerts/trading101basics.pdf ; FINRA, https://www.finra.org/investors/investing/investment-products/stocks/order-types
- Matching: Coinbase Exchange matching engine (price-time priority, trades at the resting price), https://docs.cdp.coinbase.com/exchange/concepts/matching-engine ; CME client wiki on FIFO and pro rata (updated 2025-02-11), https://cmegroupclientsite.atlassian.net/wiki/spaces/EPICSANDBOX/pages/457218479/Supported+Matching+Algorithms
- Databento docs: schemas, https://databento.com/docs/schemas-and-data-formats ; MBO, https://databento.com/docs/schemas-and-data-formats/mbo ; common fields (timestamps, prices, flags, trade and fill records do not change the book), https://databento.com/docs/standards-and-conventions/common-fields-enums-types ; timestamping guide, https://databento.com/docs/architecture/timestamping-guide ; live API, https://databento.com/docs/api-reference-live ; errors and rate limits, https://databento.com/docs/api-historical/basics/errors ; dataset condition, https://databento.com/docs/api-reference-historical/metadata/metadata-get-dataset-condition ; symbology, https://databento.com/docs/standards-and-conventions/symbology ; FAQs on MBP-1 against TBBO and BBO, streaming against batch, pricing, and instruments and products, https://databento.com/docs/faqs ; GLBX.MDP3, https://databento.com/docs/datasets/glbx-mdp3 ; futures introduction, https://databento.com/docs/examples/futures/futures-introduction
- ESZ6 expired 2026-12-18 and ESH7 is next: Databento's ES catalog page, read only as a search summary (https://databento.com/catalog/cme/GLBX.MDP3/futures/ES). 2026-12-18 is the third Friday of December 2026, which fits.
- CFTC glossary (futures, front month, open interest, options): https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/CFTCGlossary/index.htm

## What could not be confirmed, and doubts

- help.coinbase.com and coinbase.com refused direct reads (HTTP 403), and the Wayback Machine could not be used, so every Prime Help Center fact is from search summaries, dated as of 2026-12-23. The 10-K, the developer docs and the status page were read in full.
- The pattern of MBO records after a fill differs by venue: Databento's docs say fills come with cancels, its order tracking example shows modifies after fills, and one user report says one venue sends a modify to size 0. The texts say "cancel or modify" and tell the reader to check the dataset's notes.
- dex.trades: only the columns its overview page shows are named (blockchain, project, block_month, block_time, token symbols, amount_usd).
- The SEC custody proposal's text was not read; the texts say only that it is still a proposal (Crypto@SEC, 2026-12-18).
- CME's own education pages timed out twice and were not retried.

## Left out, and why

- Data delivery by warehouse share, DBN, hex dumps, gdb, perf, eBPF and community work: other writers' topics, per the prompt.
- Control audits in general: another writer's topic. The term card `soc-1-report` may overlap with that writer's cards.
- Databento's business, prices, rivals and US equities market structure: in the primer "Employer market: Databento".
- Travel Rule, OFAC screening, Form 1099-DA, liquid staking, restaking, MEV, bridges, layer 2 chains and DeFi lending: no open posting names them.
- Databento client library code: not checked this session, so the examples use request fields and tables.
- No analytics engineer sheet placement: the only such job here (row 51) is closed.
