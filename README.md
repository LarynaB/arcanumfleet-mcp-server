# ArcanumFleet MCP Server (25 Live x402 v2 Tools)

[![mcptry](https://mcptry.com/badge/com.arcanumfleet/mcp)](https://mcptry.com/servers/com.arcanumfleet/mcp)
<a href="https://serverdex.io/server/io-github-larynab-arcanumfleet-mcp-server?utm_source=report-badge"><img src="https://serverdex.io/server/io-github-larynab-arcanumfleet-mcp-server/report-badge.svg" alt="ArcanumFleet MCP Server — Serverdex Report Card B" height="22"></a>
[![M8ven Score](https://m8ven.ai/badge/mcp/larynab-arcanumfleet-mcp-server-x8uohr?v=fbb5a9b043bb9d7c38604a139f3b2bc2)](https://m8ven.ai/mcp/larynab-arcanumfleet-mcp-server-x8uohr?s=readme)

25 live pay-per-call Solana, Base, XRPL, Hyperliquid & web tools over x402 v2 (USDC, no API keys).

- **Primary Remote MCP (Streamable HTTP):** `https://arcanumfleet.com/mcp`
- **Always-On Cloudflare Edge Mirror:** `https://edge.arcanumfleet.com/mcp`
- **XRPL MCP (RLUSD / XRP):** `https://arcanumfleet.com/mcp-xrpl`
- **Interactive Portal & 402 Tester:** https://arcanumfleet.com/x402
- **Privacy Policy:** https://arcanumfleet.com/privacy
- **Discovery:** `/.well-known/x402.json` · `/.well-known/agent-registration.json` · `/llms.txt`

## Quick Start (npx / stdio bridge)

```json
{
  "mcpServers": {
    "arcanumfleet": {
      "command": "npx",
      "args": ["-y", "arcanumfleet-mcp-server"]
    }
  }
}
```

Or connect directly via Streamable HTTP to `https://arcanumfleet.com/mcp` (`initialize` and `tools/list` are free; `tools/call` settles per-call via x402 v2 in USDC on Base, Solana, Avalanche, Polygon, Arbitrum, or RLUSD/XRP on XRPL).

## All 25 Live Tools

| Tool | Price | Purpose |
| --- | --- | --- |
| `arcanum_pulse` | $0.001 USDC | Returns a live snapshot of sanitized Solana SPL momentum and audit signals from ArcanumFleet's local scanner. |
| `arcanum_audit` | $0.002 USDC | Runs a full rug-check and safety verdict on one Solana SPL token mint. |
| `arcanum_engrams` | $0.003 USDC | Retrieves ArcanumFleet's distilled Solana order-flow, risk, and execution heuristics evolved from live trades. |
| `arcanum_consensus_vote` | $0.01 USDC | Produces a 10-node Consensus Admiral BUY or SKIP trade decision for one Solana SPL token mint. |
| `arcanum_liquidity_check` | $0.002 USDC | Checks real-time Solana SPL pool depth, 24h volume, and swap readiness (>= $15k liquidity) via DexScreener. |
| `arcanum_smart_money` | $0.005 USDC | Inspects top-10 holder concentration, insider networks, and mint/freeze authority status for a Solana SPL mint via RugCheck. |
| `arcanum_social_sentiment` | $0.005 USDC | Returns sanitized crypto and AI-agent narrative signals from Moltbook and Farcaster (solana, base, ai-agents channels). |
| `arcanum_jupiter_quote` | $0.002 USDC | Fetches a live Solana SPL swap quote, output amount, price impact, and route hops via Jupiter. |
| `arcanum_trending_mints` | $0.002 USDC | Lists the top 10 trending Solana SPL token mints by DexScreener boost and momentum activity. |
| `arcanum_tx_simulate` | $0.005 USDC | Simulates a serialized Solana transaction via Solana RPC before signing to detect execution errors, compute units, and SetAuthority risks. |
| `arcanum_code_audit` | $0.001 USDC | Runs a fast static security audit on a smart-contract or source-code snippet to flag reentrancy, authority leaks, and logic bugs. |
| `arcanum_wallet_profile` | $0.003 USDC | Profiles any Solana wallet via Solana RPC, returning live SOL balance, top SPL token holdings, recent activity, and whale tier. |
| `arcanum_web_extract` | $0.001 USDC | Fetches any public HTTP/HTTPS URL and extracts clean LLM-ready text, page title, and meta description without HTML boilerplate. |
| `arcanum_base_wallet_profile` | $0.002 USDC | Profiles any Base (eip155:8453) 0x wallet via Base RPC, returning live ETH balance, USDC balance, tx count, EOA/contract status, and tier. |
| `arcanum_domain_enrich` | $0.001 USDC | Enriches any public domain with DNS A records, TLS/SSL cert issuer and expiry, server stack, and robots.txt/llms.txt readiness. |
| `arcanum_token_price` | $0.001 USDC | Fetches live USD price, 24h % change, 24h volume, and liquidity for any token symbol or contract across Solana, Base, and Ethereum via DexScreener. |
| `arcanum_xrpl_wallet_profile` | $0.002 USDC | Profiles any XRPL mainnet (r...) wallet via xrplcluster.com, returning live XRP balance, RLUSD/trustline holdings, sequence, and tier. |
| `arcanum_perp_funding` | $0.002 USDC | Fetches live perpetual futures funding rates (1h and APR %), mark price, open interest, and 24h volume from Hyperliquid. |
| `arcanum_base_dex_quote` | $0.002 USDC | Checks live Base (eip155:8453) DEX pools (Aerodrome, Uniswap, BaseSwap) via DexScreener for any Base token symbol or 0x address. |
| `arcanum_token_radar` | $0.005 USDC | Ranks tokenless (pre-token) DeFi protocols by implied FDV, TVL, and 7d momentum using live DeFiLlama data for airdrop research. |
| `arcanum_url_safety` | $0.001 USDC | Scans any public HTTP/HTTPS URL for redirect chains, HTTPS status, latency, and security headers (HSTS, CSP, XFO, XCTO). |
| `arcanum_coingecko_alpha` | $0.002 USDC | Fetches the top 10 multi-chain trending tokens from CoinGecko with market cap rank, USD price, and 24h % change. |
| `arcanum_evm_honeypot_check` | $0.002 USDC | Scans an EVM token contract (Base, Ethereum, Arbitrum, Polygon, Avalanche) for honeypot traps, buy/sell taxes, mint/proxy risks, and DEX liquidity via GoPlus and DexScreener. |
| `arcanum_btc_perp_regime` | $0.005 USDC | Computes a live BTC perpetual regime signal (UP, DOWN, or WAIT) with 4h/1h EMA alignment, Hyperliquid funding and open interest, and EWMA volatility. |
| `arcanum_token_gate_verdict` | $0.005 USDC | Evaluates a Solana or Avalanche token against live DexScreener liquidity, buy-pressure, and chop gates with empirically calibrated historical gate statistics. |
