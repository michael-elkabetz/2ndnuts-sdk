#!/usr/bin/env node
// 2ndnuts CLI: the public API from the terminal, plus `2ndnuts mcp` to run the MCP server over stdio.
import { parseArgs } from 'node:util';
import { createInterface } from 'node:readline';
import { calculatePayout, calculateBlindStructure, getPricing, searchSite } from './index.js';

const HELP = `2ndnuts: home poker tournament tools from https://www.2ndnuts.com

Usage:
  2ndnuts payout --players 12 --buy-in 100 [--rebuys 4] [--rebuy-amount 100] [--places 4|5] [--deductions 0]
  2ndnuts blinds --stack 10000 --players 10 --hours 3 [--level-minutes 15]
  2ndnuts pricing
  2ndnuts search <query> [--limit 5]
  2ndnuts mcp          run the 2ndNuts MCP server over stdio (proxies https://www.2ndnuts.com/mcp)

Output is JSON. No API key needed. Docs: https://www.2ndnuts.com/developers`;

const MCP_URL = 'https://www.2ndnuts.com/mcp';

// stdio <-> Streamable HTTP: each JSON-RPC line goes to the remote server, each answer comes back as a line.
function mcp() {
  const rl = createInterface({ input: process.stdin });
  rl.on('line', async (line) => {
    if (!line.trim()) return;
    try {
      const res = await fetch(MCP_URL, { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' }, body: line });
      if (res.status === 202) return;
      process.stdout.write(JSON.stringify(await res.json()) + '\n');
    } catch (e) {
      let id = null;
      try { id = JSON.parse(line).id ?? null; } catch {}
      process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, error: { code: -32603, message: `Could not reach ${MCP_URL}: ${e.message}` } }) + '\n');
    }
  });
}

const num = (v) => (v === undefined ? undefined : Number(v));

async function main() {
  const [cmd, ...rest] = process.argv.slice(2);
  if (cmd === 'mcp') return mcp();
  const { values: o, positionals } = parseArgs({
    args: rest, allowPositionals: true,
    options: {
      players: { type: 'string' }, 'buy-in': { type: 'string' }, rebuys: { type: 'string' }, 'rebuy-amount': { type: 'string' },
      places: { type: 'string' }, deductions: { type: 'string' }, stack: { type: 'string' }, hours: { type: 'string' },
      'level-minutes': { type: 'string' }, limit: { type: 'string' }, help: { type: 'boolean', short: 'h' },
    },
  });
  let out;
  if (cmd === 'payout') out = await calculatePayout({ players: num(o.players), buy_in: num(o['buy-in']), rebuys: num(o.rebuys), rebuy_amount: num(o['rebuy-amount']), places: num(o.places), deductions: num(o.deductions) });
  else if (cmd === 'blinds') out = await calculateBlindStructure({ starting_stack: num(o.stack), players: num(o.players), hours: num(o.hours), level_minutes: num(o['level-minutes']) });
  else if (cmd === 'pricing') out = await getPricing();
  else if (cmd === 'search' && positionals.length) out = await searchSite({ q: positionals.join(' '), limit: num(o.limit) });
  else { console.log(HELP); process.exitCode = cmd && !o.help && cmd !== 'help' ? 1 : 0; return; }
  console.log(JSON.stringify(out, null, 2));
}

main().catch((e) => { console.error(`2ndnuts: ${e.message}${e.hint ? `\n${e.hint}` : ''}`); process.exitCode = 1; });
