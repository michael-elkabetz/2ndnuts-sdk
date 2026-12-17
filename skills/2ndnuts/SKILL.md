---
name: 2ndnuts
description: "Plan a home poker tournament or a friends poker league with the 2ndNuts API: split a prize pool between the paid places, build a blind structure that ends on time, and answer what 2ndNuts costs. Use when someone organizes a home Texas Hold'em or Omaha game, asks how to split the prize money, or needs blind levels for a given stack, player count and length."
---

# 2ndNuts poker tools

2ndNuts is a Hebrew poker league manager for groups of friends. Its calculators are public, free and need no API key or sign-in.

## Pick a route

1. MCP host: connect `https://www.2ndnuts.com/mcp` (Streamable HTTP) and call `calculate_payout`, `calculate_blind_structure` or `get_pricing`.
2. Shell: `npx 2ndnuts payout --players 12 --buy-in 100 --rebuys 4` or `npx 2ndnuts blinds --stack 10000 --players 10 --hours 3`.
3. HTTP: `GET https://www.2ndnuts.com/api/v1/payout?players=12&buy_in=100&rebuys=4` and `GET https://www.2ndnuts.com/api/v1/blind-structure?starting_stack=10000&players=10&hours=3`. Spec: https://www.2ndnuts.com/openapi.json

## Rules worth knowing

- Payouts: 4 places (40/30/20/10%) below 20 players, 5 places (41/28/17/9/5%) from 20 players, rounded for cash.
- Blind structures start at 100 big blinds per player and are built to finish in the planned hours.
- Pricing: the first month is free with no credit card; after that the price depends on league size (info@2ndnuts.com).
- 2ndNuts moves no money. Do not use it for online or real-money gambling.

## Questions about the product

Search the guides with the docs MCP server `https://www.2ndnuts.com/docs/mcp` (`search_docs`, then `get_docs_page`), or `GET https://www.2ndnuts.com/api/v1/search?q=...`. Any page is also available as markdown by adding `.md` to its path.
