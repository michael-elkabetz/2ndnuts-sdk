// Official 2ndNuts SDK: a thin client for the public REST API (https://www.2ndnuts.com/openapi.json). No API key.
const DEFAULT_BASE = 'https://www.2ndnuts.com/api/v1';

export class TwoNutsError extends Error {
  constructor(status, body) {
    super(body?.error?.message ?? `HTTP ${status}`);
    this.status = status;
    this.code = body?.error?.code;
    this.hint = body?.error?.hint;
  }
}

export function createClient({ baseUrl = DEFAULT_BASE, fetch: f = globalThis.fetch } = {}) {
  async function get(path, params = {}) {
    const url = new URL(baseUrl + path);
    for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== null) url.searchParams.set(k, String(v));
    const res = await f(url, { headers: { accept: 'application/json', 'user-agent': '2ndnuts-sdk/1.0.0' } });
    const body = await res.json().catch(() => null);
    if (!res.ok) throw new TwoNutsError(res.status, body);
    return body;
  }
  return {
    /** Split a prize pool: { players, buy_in, rebuys?, rebuy_amount?, places?, deductions? } */
    calculatePayout: (input) => get('/payout', input),
    /** Blind levels: { starting_stack, players, hours, level_minutes? } */
    calculateBlindStructure: (input) => get('/blind-structure', input),
    /** 2ndNuts pricing. */
    getPricing: () => get('/pricing'),
    /** Search the pages and guides: { q, limit?, cursor? } */
    searchSite: (input) => get('/search', input),
  };
}

const client = createClient();
export const { calculatePayout, calculateBlindStructure, getPricing, searchSite } = client;
