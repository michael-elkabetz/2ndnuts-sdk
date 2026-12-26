export interface PayoutInput { players: number; buy_in: number; rebuys?: number; rebuy_amount?: number; places?: 4 | 5; deductions?: number }
export interface Payout { kind: 'payout'; pool: number; places: number; percentages: number[]; prizes: { place: number; amount: number }[]; note?: string }
export interface BlindsInput { starting_stack: number; players: number; hours: number; level_minutes?: number }
export interface Blinds { kind: 'blinds'; levels: { level: number; smallBlind: number; bigBlind: number; minutes: number }[]; note?: string }
export interface Pricing { product: string; beta?: { active: boolean; price: number; currency: string; credit_card_required: boolean; note: string }; after_beta?: string; /** @deprecated Use beta. */ first_month: { price: number; currency: string; credit_card_required: boolean }; /** @deprecated Use after_beta. */ after_first_month: string; free_tools: { name: string; url: string }[]; sign_up_url: string; contact: string; pricing_page: string }
export interface SearchInput { q: string; limit?: number; cursor?: string }
export interface SearchResult { query: string; next_cursor: string | null; results: { path: string; title: string; url: string; snippet?: string; score?: number }[] }
export class TwoNutsError extends Error { status: number; code?: string; hint?: string }
export interface Client {
  calculatePayout(input: PayoutInput): Promise<Payout>;
  calculateBlindStructure(input: BlindsInput): Promise<Blinds>;
  getPricing(): Promise<Pricing>;
  searchSite(input: SearchInput): Promise<SearchResult>;
}
export function createClient(options?: { baseUrl?: string; fetch?: typeof fetch }): Client;
export const calculatePayout: Client['calculatePayout'];
export const calculateBlindStructure: Client['calculateBlindStructure'];
export const getPricing: Client['getPricing'];
export const searchSite: Client['searchSite'];
