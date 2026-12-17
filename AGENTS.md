# AGENTS.md

Guide for AI coding agents working in this repository or calling 2ndNuts from code.

## What this repo is

The official `2ndnuts` npm package: a zero-dependency JavaScript SDK (`index.js`, types in `index.d.ts`), a CLI (`cli.js`, run with `npx 2ndnuts`) and a stdio MCP server (`npx 2ndnuts mcp`). Every call goes to the public REST API at https://www.2ndnuts.com/api/v1 (OpenAPI: https://www.2ndnuts.com/openapi.json). No API key.

It is also an Agent Plugin (`plugin.json`, `mcp.json`) with one agent skill in `skills/2ndnuts/SKILL.md`.

## Working on the code

- Node 18+, ES modules, no dependencies. Keep it that way: use `fetch` and the standard library.
- Try a change with `node cli.js payout --players 12 --buy-in 100` before committing.
- The SDK mirrors the API one function per endpoint. When the API gains a field, add it to `index.d.ts` too.
- Bump `version` in `package.json` and `plugin.json` together.

## Calling 2ndNuts from an agent

- Prefer the remote MCP server `https://www.2ndnuts.com/mcp` (tools: `calculate_payout`, `calculate_blind_structure`, `get_pricing`).
- For product questions use `https://www.2ndnuts.com/docs/mcp` or read https://www.2ndnuts.com/llms.txt.
- All endpoints are read-only and side-effect-free; production is the sandbox. Rate limit: 120 requests per minute.

Docs: https://www.2ndnuts.com/developers · Questions: info@2ndnuts.com
