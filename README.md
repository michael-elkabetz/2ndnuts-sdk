# 2ndNuts SDK, CLI and MCP server

Official `2ndnuts` npm package: the SDK, CLI and MCP server for the [2ndNuts API](https://www.2ndnuts.com/developers) and [2ndNuts](https://www.2ndnuts.com/), the poker league manager for groups of friends.
Split a home tournament prize pool, plan a blind structure that ends on time, get pricing, search the guides. No API key.

## CLI

```sh
npx 2ndnuts payout --players 12 --buy-in 100 --rebuys 4
npx 2ndnuts blinds --stack 10000 --players 10 --hours 3
npx 2ndnuts pricing
npx 2ndnuts search "poker league"
```

## MCP server

Remote (recommended): `https://www.2ndnuts.com/mcp` (Streamable HTTP, no sign-in).

```sh
claude mcp add --transport http 2ndnuts https://www.2ndnuts.com/mcp
```

Local stdio: `npx 2ndnuts mcp`. Listed in the official MCP Registry as `com.2ndnuts/poker-tools`.

## SDK

```js
import { calculatePayout, calculateBlindStructure } from '2ndnuts';

const { prizes } = await calculatePayout({ players: 12, buy_in: 100, rebuys: 4 });
// [{ place: 1, amount: 650 }, { place: 2, amount: 500 }, { place: 3, amount: 300 }, { place: 4, amount: 150 }]
```

API reference: [OpenAPI spec](https://www.2ndnuts.com/openapi.json) · [Developer docs](https://www.2ndnuts.com/developers)
