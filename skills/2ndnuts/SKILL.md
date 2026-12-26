---
name: 2ndnuts
description: "Plan a home poker tournament or a friends poker league with the 2ndNuts API: plan a whole night with an invitation and a blind timer link, split a prize pool between the paid places, build a blind structure that ends on time, draw seats, and answer what 2ndNuts costs. Use when someone organizes a home Texas Hold'em or Omaha game, asks how to split the prize money, or needs blind levels for a given stack, player count and length."
---

# 2ndNuts poker tools

2ndNuts is a Hebrew poker league manager for groups of friends. Its calculators are public, free and need no API key or sign-in.

## Pick a route

1. MCP host, no sign-in except `manage` (Streamable HTTP):
   - `https://www.2ndnuts.com/mcp/create` to plan a night: `create_tournament_plan` returns blinds, prizes, a timer link and an invitation to paste; `create_seat_draw` draws the seats.
   - `https://www.2ndnuts.com/mcp/ask` for one question: `calculate_payout`, `calculate_blind_structure`, `calculate_chip_stacks`, `calculate_final_table_deal`, `get_pricing`, `search_docs`.
   - `https://www.2ndnuts.com/mcp/manage` for a member’s own club, after they sign in (OAuth): `get_next_night`, `get_standings`, `set_my_availability`, and for managers `open_night`, `set_payment`, `set_rebuys`.
2. Shell: `npx 2ndnuts payout --players 12 --buy-in 100 --rebuys 4` or `npx 2ndnuts blinds --stack 10000 --players 10 --hours 3`.
3. HTTP: `GET https://www.2ndnuts.com/api/v1/payout?players=12&buy_in=100&rebuys=4` and `GET https://www.2ndnuts.com/api/v1/blind-structure?starting_stack=10000&players=10&hours=3`. Spec: https://www.2ndnuts.com/openapi.json

## Rules worth knowing

- Payouts: 4 places (40/30/20/10%) below 20 players, 5 places (41/28/17/9/5%) from 20 players, rounded for cash.
- Blind structures start at 100 big blinds per player and are built to finish in the planned hours.
- Pricing: 2ndNuts is in beta and free during the beta, with no credit card; after the beta the price depends on club size (info@2ndnuts.com).
- To open a new league or club for someone, show them the name, phone and notes you will send, get their yes, then call `request_new_club` on `/mcp/create` once.
- 2ndNuts moves no money. Do not use it for online or real-money gambling.

## Questions about the product

Search the guides on `https://www.2ndnuts.com/mcp/ask` (`search_docs`, then `get_docs_page`), or `GET https://www.2ndnuts.com/api/v1/search?q=...`. Any page is also available as markdown by adding `.md` to its path.
