/**
 * Official Command Code model catalog enrichment metadata.
 *
 * `GET https://api.commandcode.ai/provider/v1/models` returns live model IDs,
 * display names, context lengths and supported endpoints, and is prepared to
 * return `pricing`, `max_output_tokens`, `modalities` and `reasoning` in future
 * updates. Live API fields always take precedence; this snapshot supplies
 * published Command Code list pricing, MOAT member discounts, recurring peak
 * schedules, reasoning efforts, vision support and per-plan monthly credit
 * allowances (sourced from https://commandcode.ai/docs/resources/pricing-limits
 * and https://commandcode.ai/docs/plans/*) whenever the live row omits them.
 */
import type { CcModelPrice, CcPlan, CcPlanMonthlyUsage, InputModality } from './contracts.ts'
import type { PriceMultiplier } from './pricing.ts'
import type { ModelThinkingLevel } from './sdk-types.ts'

export interface CommandCodeKnownMetadata {
  readonly contextWindow?: number
  readonly maxTokens?: number
  readonly inputModalities?: readonly InputModality[]
  readonly reasoning?: boolean
  readonly efforts?: readonly ModelThinkingLevel[]
  readonly price?: CcModelPrice
  readonly moatPrice?: CcModelPrice
  readonly planMonthlyUsage?: CcPlanMonthlyUsage
  readonly minPlan?: CcPlan
  readonly freeDailyLimit?: number
  readonly pricingMultipliers?: readonly PriceMultiplier[]
  readonly releaseDate?: string
}

/** Official DeepSeek V4 / V4.1 recurring peak schedule: 01-04 & 06-10 UTC, Mon-Fri (2x). */
export const DEEPSEEK_PEAK_MULTIPLIERS: readonly PriceMultiplier[] = [
  {
    when: {
      all: [
        { utc_days: { in: ['mon', 'tue', 'wed', 'thu', 'fri'] } },
        {
          any: [
            { utc_hours: { gte: '01:00', lt: '04:00' } },
            { utc_hours: { gte: '06:00', lt: '10:00' } },
          ],
        },
      ],
    },
    factor: 2,
  },
]

function p(input: number, output: number, cacheRead = 0, cacheWrite = 0, hasMultipliers = false): CcModelPrice {
  return { input, output, cacheRead, cacheWrite, ...(hasMultipliers ? { multipliers: true } : {}) }
}

function scaled(price: CcModelPrice, factor: number): CcModelPrice {
  const round = (n: number): number => Math.round(n * 1_000_000) / 1_000_000
  return {
    input: round(price.input * factor),
    output: round(price.output * factor),
    cacheRead: round(price.cacheRead * factor),
    cacheWrite: round(price.cacheWrite * factor),
    ...(price.multipliers ? { multipliers: true } : {}),
  }
}

function allowances(entries: { go?: number; goat?: number; pro?: number; max10?: number; max20?: number; teamPro?: number }): CcPlanMonthlyUsage {
  const out: CcPlanMonthlyUsage = {}
  if (entries.go !== undefined) out.go = entries.go
  if (entries.goat !== undefined) out.goat = entries.goat
  if (entries.pro !== undefined) out.pro = entries.pro
  if (entries.max10 !== undefined) out['max-10x'] = entries.max10
  if (entries.max20 !== undefined) out['max-20x'] = entries.max20
  if (entries.teamPro !== undefined) out['team-pro'] = entries.teamPro
  return out
}

const ALL_EFFORTS: readonly ModelThinkingLevel[] = ['low', 'medium', 'high', 'xhigh', 'max']
const QUAD_EFFORTS: readonly ModelThinkingLevel[] = ['low', 'medium', 'high', 'xhigh']
const TRI_EFFORTS: readonly ModelThinkingLevel[] = ['low', 'medium', 'high']
const TEXT_IMAGE: readonly InputModality[] = ['text', 'image']
const TEXT_ONLY: readonly InputModality[] = ['text']

/** Standard plan pools for open models without special boosted caps. */
const STD_OPEN = allowances({ go: 6, goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 })
const PRO_STANDARD = allowances({ pro: 30, max10: 150, max20: 300, teamPro: 40 })
const MAX_PREMIUM = allowances({ max10: 100, max20: 200 })

/**
 * Curated official metadata indexed by lowercase canonical Command Code model ID.
 */
const METADATA_ROWS: Record<string, CommandCodeKnownMetadata> = {
  // ---- Free models ($0, 1,000 requests/day per account) ----
  'recursive/flint-v1.0:free': {
    contextWindow: 262_144, maxTokens: 32_768, inputModalities: TEXT_ONLY, reasoning: false,
    price: p(0, 0, 0, 0), minPlan: 'go', freeDailyLimit: 1000, releaseDate: '2026-11-16',
  },
  'stealth/glyph-cluster:free': {
    contextWindow: 256_000, maxTokens: 65_536, inputModalities: TEXT_ONLY, reasoning: true,
    efforts: QUAD_EFFORTS, price: p(0, 0, 0, 0), minPlan: 'go', freeDailyLimit: 1000, releaseDate: '2026-10-07',
  },
  'thinkingmachines/inkling-2-small:free': {
    contextWindow: 1_048_576, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ['low', 'medium', 'high', 'max'], price: p(0, 0, 0, 0), minPlan: 'go', freeDailyLimit: 1000,
  },

  // ---- DeepSeek ----
  'deepseek/deepseek-v4-pro': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_ONLY, reasoning: true,
    efforts: ['off', 'high', 'max'], price: p(0.66, 1.98, 0.022, 0, true),
    pricingMultipliers: DEEPSEEK_PEAK_MULTIPLIERS,
    planMonthlyUsage: allowances({ go: 6, goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'deepseek/deepseek-v4-flash': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_ONLY, reasoning: true,
    efforts: ['off', 'high', 'max'], price: p(0.15, 0.6, 0.003, 0, true),
    pricingMultipliers: DEEPSEEK_PEAK_MULTIPLIERS,
    planMonthlyUsage: allowances({ go: 6, goat: 60, pro: 70, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'deepseek/deepseek-v4-flash-vision-exp': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ['off', 'high', 'max'], price: p(0.15, 0.6, 0.003, 0, true),
    pricingMultipliers: DEEPSEEK_PEAK_MULTIPLIERS, planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'deepseek/deepseek-v4-flash-fast': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_ONLY, reasoning: true,
    efforts: ['low', 'high', 'max'], price: p(0.28, 0.56, 0.07),
    planMonthlyUsage: allowances({ go: 8, goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'deepseek/deepseek-v4.1-flash': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ['off', 'low', 'high', 'max'], price: p(0.15, 0.6, 0.003, 0, true),
    moatPrice: scaled(p(0.15, 0.6, 0.003, 0, true), 0.4),
    pricingMultipliers: DEEPSEEK_PEAK_MULTIPLIERS,
    planMonthlyUsage: allowances({ go: 10, goat: 100, pro: 110, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'deepseek/deepseek-v4.1-flash-fast': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ['off', 'low', 'high', 'max'], price: p(0.16, 0.58, 0.016, 0, true),
    pricingMultipliers: DEEPSEEK_PEAK_MULTIPLIERS,
    planMonthlyUsage: allowances({ go: 6, goat: 60, pro: 70, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'deepseek/deepseek-v4.1-flash-ultrafast': {
    contextWindow: 1_048_576, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ['off', 'low', 'high', 'max'], price: p(2.4, 9.6, 0.048),
    planMonthlyUsage: allowances({ goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'goat',
  },

  // ---- Moonshot / Kimi ----
  'moonshotai/kimi-k3.1-pro': {
    contextWindow: 1_048_576, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ['low', 'high', 'max'], price: p(2, 10, 0.2), moatPrice: p(1.4, 7, 0.14),
    planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'moonshotai/kimi-k3': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ['low', 'high', 'max'], price: p(3, 15, 0.3), moatPrice: p(1.8, 9, 0.18),
    planMonthlyUsage: allowances({ go: 8, goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'moonshotai/kimi-k2.7-code': {
    contextWindow: 256_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    price: p(0.95, 4, 0.19),
    planMonthlyUsage: allowances({ go: 9, goat: 60, pro: 70, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'moonshotai/kimi-k2.7-code-highspeed': {
    contextWindow: 262_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    price: p(1.9, 8, 0.38), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'moonshotai/kimi-k2.6': {
    contextWindow: 256_000, maxTokens: 32_768, inputModalities: TEXT_IMAGE, reasoning: true,
    price: p(0.95, 4, 0.16), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'moonshotai/kimi-k2.5': {
    contextWindow: 256_000, maxTokens: 32_768, inputModalities: TEXT_IMAGE, reasoning: true,
    price: p(0.6, 3, 0.1), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },

  // ---- Zhipu / GLM ----
  'z-ai/glm-5.3-flash': {
    contextWindow: 1_048_576, maxTokens: 65_536, inputModalities: TEXT_ONLY, reasoning: true,
    efforts: ['low', 'high', 'max'], price: p(0.15, 0.5, 0.03), moatPrice: p(0.045, 0.15, 0.009),
    planMonthlyUsage: allowances({ go: 10, goat: 100, pro: 110, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'z-ai/glm-5.3-flashx': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_ONLY, reasoning: true,
    efforts: ['low', 'high', 'max'], price: p(0.37, 1.25, 0.075), moatPrice: p(0.222, 0.75, 0.045),
    planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'zai-org/glm-5.3': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_ONLY, reasoning: true,
    efforts: ['low', 'high', 'max'], price: p(1.4, 4.4, 0.26), moatPrice: p(0.49, 1.54, 0.091),
    planMonthlyUsage: allowances({ go: 10, goat: 70, pro: 80, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'zai-org/glm-5.2': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_ONLY, reasoning: true,
    efforts: ['high', 'max'], price: p(1.4, 4.4, 0.26),
    planMonthlyUsage: allowances({ go: 10, goat: 70, pro: 80, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'zai-org/glm-5.2-fast': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_ONLY, reasoning: true,
    price: p(3, 10.25, 0.5),
    planMonthlyUsage: allowances({ go: 9, goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'zai-org/glm-5.1': {
    contextWindow: 200_000, maxTokens: 32_768, inputModalities: TEXT_ONLY, reasoning: true,
    price: p(1.4, 4.4, 0.26), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'zai-org/glm-5': {
    contextWindow: 200_000, maxTokens: 32_768, inputModalities: TEXT_ONLY, reasoning: true,
    price: p(1, 3.2, 0.2), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },

  // ---- MiniMax ----
  'minimax/minimax-m3.1-flash': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(0.15, 0.6, 0.015), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'minimaxai/minimax-m3': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: TRI_EFFORTS, price: p(0.3, 1.2, 0.06), moatPrice: p(0.3, 1.2, 0.06),
    planMonthlyUsage: allowances({ go: 8, goat: 47, pro: 57, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'minimaxai/minimax-m2.7': {
    contextWindow: 200_000, maxTokens: 32_768, inputModalities: TEXT_ONLY, reasoning: true,
    price: p(0.3, 1.2, 0.06), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'minimaxai/minimax-m2.5': {
    contextWindow: 200_000, maxTokens: 32_768, inputModalities: TEXT_ONLY, reasoning: true,
    price: p(0.3, 1.2, 0.03), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },

  // ---- Qwen ----
  'qwen/qwen4-max': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ['off', 'low', 'high', 'xhigh'], price: p(1.5, 4.5, 0.075, 1.875),
    planMonthlyUsage: allowances({ go: 6, goat: 15, pro: 25, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'qwen/qwen3.8-omni-flash': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ['low', 'medium', 'xhigh'], price: p(0.15, 0.47, 0.016), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'qwen/qwen3.8-max-prime': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ['low', 'medium', 'xhigh'], price: p(4, 12, 0.5, 5),
    planMonthlyUsage: allowances({ goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'goat',
  },
  'qwen/qwen3.8-max-0902': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ['low', 'medium', 'xhigh'], price: p(2, 6, 0.25),
    planMonthlyUsage: allowances({ go: 7, goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'qwen/qwen3.8-max': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ['low', 'medium', 'xhigh'], price: p(2, 6, 0.25, 2.5),
    planMonthlyUsage: allowances({ go: 7, goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'qwen/qwen3.8-27b': {
    contextWindow: 262_144, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ['low', 'medium', 'xhigh'], price: p(0.4, 3, 0.04),
    planMonthlyUsage: allowances({ go: 10, goat: 70, pro: 80, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'qwen/qwen3.8-flash': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ['low', 'medium', 'xhigh'], price: p(0.16, 0.47, 0.016), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'qwen/qwen3.7-max': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    price: p(2.5, 7.5, 0.5, 3.13),
    planMonthlyUsage: allowances({ go: 10, goat: 33, pro: 43, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'qwen/qwen3.7-plus': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    price: p(0.4, 1.6, 0.08, 0.5),
    planMonthlyUsage: allowances({ go: 10, goat: 33, pro: 43, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'qwen/qwen3.7-flash': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    price: p(0.03, 0.13, 0.006, 0.038), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'qwen/qwen3.6-max-preview': {
    contextWindow: 200_000, maxTokens: 32_768, inputModalities: TEXT_ONLY, reasoning: true,
    price: p(1.3, 7.8, 0.26, 1.63), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'qwen/qwen3.6-plus': {
    contextWindow: 200_000, maxTokens: 32_768, inputModalities: TEXT_IMAGE, reasoning: true,
    price: p(0.5, 3, 0.1),
    planMonthlyUsage: allowances({ go: 10, goat: 33, pro: 43, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },

  // ---- Other Open Models ----
  'ornith/ornith-1.5-122b': {
    contextWindow: 262_144, maxTokens: 32_768, inputModalities: TEXT_ONLY, reasoning: true,
    price: p(0.16, 0.64, 0.02), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'xiaomi/mimo-v2.6-pro': {
    contextWindow: 1_048_576, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    price: p(0.435, 0.87, 0.0036), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'xiaomi/mimo-v2.6-pro-ultraspeed': {
    contextWindow: 1_048_576, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    price: p(4.35, 8.7, 0.036),
    planMonthlyUsage: allowances({ goat: 10, pro: 20, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'goat',
  },
  'xiaomi/mimo-v2.6-flash': {
    contextWindow: 1_048_576, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    price: p(0.14, 0.28, 0.0028), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'meituan/longcat-2.0': {
    contextWindow: 1_048_576, maxTokens: 65_536, inputModalities: TEXT_ONLY, reasoning: true,
    price: p(0.3, 1.2, 0.006),
    planMonthlyUsage: allowances({ go: 10, goat: 50, pro: 60, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'stepfun/step-5': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: TRI_EFFORTS, price: p(1, 2.7, 0.1), moatPrice: p(0.9, 2.43, 0.09),
    planMonthlyUsage: allowances({ goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'goat',
  },
  'stepfun/step-5-preview': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: TRI_EFFORTS, price: p(1, 2.7, 0.05), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'stepfun/step-3.7-flash': {
    contextWindow: 256_000, maxTokens: 32_768, inputModalities: TEXT_IMAGE, reasoning: true,
    price: p(0.2, 1.15, 0.04), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'stepfun/step-3.5-flash': {
    contextWindow: 262_144, maxTokens: 32_768, inputModalities: TEXT_ONLY, reasoning: true,
    price: p(0.09, 0.3, 0.02), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'tencent/hy3-paid': {
    contextWindow: 262_144, maxTokens: 32_768, inputModalities: TEXT_ONLY, reasoning: true,
    price: p(0.14, 0.58, 0.035),
    planMonthlyUsage: allowances({ go: 10, goat: 70, pro: 80, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'tencent/hy4': {
    contextWindow: 1_024_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: TRI_EFFORTS, price: p(0.834, 2.501, 0.042), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'tencent/hy4-flash': {
    contextWindow: 1_024_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ['off', 'high'], price: p(0.07, 0.281, 0.003),
    planMonthlyUsage: allowances({ go: 6, goat: 15, pro: 25, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
    releaseDate: '2026-11-16',
  },
  'tencent/hy4-preview': {
    contextWindow: 1_048_576, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: TRI_EFFORTS, price: p(0.834, 2.501, 0.042), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'nvidia/nemotron-3-ultra-550b-a55b': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_ONLY, reasoning: true,
    price: p(0.6, 2.4, 0.12), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'nvidia/nemotron-3.5-super-vl': {
    contextWindow: 262_144, maxTokens: 32_768, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: TRI_EFFORTS, price: p(0.2, 0.5, 0.04), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'thinkingmachines/inkling': {
    contextWindow: 256_000, maxTokens: 32_768, inputModalities: TEXT_IMAGE, reasoning: true,
    price: p(1, 4.05, 0.17), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'thinkingmachines/inkling-small': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    price: p(0.5, 1.2, 0.1), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'thinkingmachines/inkling-2-mini': {
    contextWindow: 1_048_576, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: TRI_EFFORTS, price: p(0.075, 0.3, 0.015),
    planMonthlyUsage: allowances({ go: 6, goat: 15, pro: 25, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'inclusionai/ling-3.1-flash': {
    contextWindow: 262_144, maxTokens: 65_536, inputModalities: TEXT_ONLY, reasoning: true,
    efforts: TRI_EFFORTS, price: p(0.3, 0.9, 0.06), moatPrice: p(0.15, 0.45, 0.03),
    planMonthlyUsage: allowances({ go: 6, goat: 100, pro: 110, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'inclusionai/ling-3.1-flash-1019': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_ONLY, reasoning: true,
    efforts: TRI_EFFORTS, price: p(0.3, 0.9, 0.06), moatPrice: p(0.12, 0.36, 0.024),
    planMonthlyUsage: allowances({ go: 6, goat: 100, pro: 110, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'go',
  },
  'mistral/mistral-large-4': {
    contextWindow: 524_288, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: TRI_EFFORTS, price: p(1.36, 4.18, 0.14), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },

  // ---- Anthropic ----
  'claude-sonnet-5-5': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(2, 10, 0.1, 2.5),
    planMonthlyUsage: allowances({ goat: 10, pro: 30, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'goat',
  },
  'claude-sonnet-5': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(2, 10, 0.2, 2.5), planMonthlyUsage: PRO_STANDARD, minPlan: 'pro',
  },
  'claude-sonnet-4-6': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(3, 15, 0.3, 3.75), planMonthlyUsage: PRO_STANDARD, minPlan: 'pro',
  },
  'claude-fable-5-2': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(8, 40, 0.2, 10), planMonthlyUsage: MAX_PREMIUM, minPlan: 'max-10x',
  },
  'claude-fable-5-1': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(10, 50, 0.25, 12.5), planMonthlyUsage: MAX_PREMIUM, minPlan: 'max-10x',
  },
  'claude-fable-5': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(10, 50, 1, 12.5), planMonthlyUsage: MAX_PREMIUM, minPlan: 'max-10x',
  },
  'claude-opus-5-5': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(4, 20, 0.2, 5), planMonthlyUsage: MAX_PREMIUM, minPlan: 'max-10x',
  },
  'claude-opus-5': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(5, 25, 0.5, 6.25), planMonthlyUsage: MAX_PREMIUM, minPlan: 'max-10x',
  },
  'claude-opus-4-8': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(5, 25, 0.5, 6.25), planMonthlyUsage: MAX_PREMIUM, minPlan: 'max-10x',
  },
  'claude-opus-4-7': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(5, 25, 0.5, 6.25), planMonthlyUsage: MAX_PREMIUM, minPlan: 'max-10x',
  },
  'claude-haiku-5-5': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(0.1, 0.5, 0.01, 0.125),
    planMonthlyUsage: allowances({ goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'goat',
  },
  'claude-haiku-4-5-20251001': {
    contextWindow: 200_000, maxTokens: 32_768, inputModalities: TEXT_IMAGE, reasoning: false,
    price: p(1, 5, 0.1, 1.25), planMonthlyUsage: PRO_STANDARD, minPlan: 'pro',
  },

  // ---- OpenAI ----
  'gpt-6-astra': {
    contextWindow: 1_050_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(10, 50, 1, 12.5), planMonthlyUsage: MAX_PREMIUM, minPlan: 'max-10x',
  },
  'gpt-6.2-astra': {
    contextWindow: 1_050_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(8, 40, 0.4, 10), planMonthlyUsage: MAX_PREMIUM, minPlan: 'max-10x',
  },
  'gpt-6.2-sol': {
    contextWindow: 1_050_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(2, 10, 0.1, 2.5), planMonthlyUsage: PRO_STANDARD, minPlan: 'pro',
  },
  'gpt-6.1-sol': {
    contextWindow: 1_050_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(2, 10, 0.1, 2.5), planMonthlyUsage: MAX_PREMIUM, minPlan: 'max-10x',
  },
  'gpt-6.1-terra': {
    contextWindow: 1_050_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(1, 5, 0.05, 1.25), planMonthlyUsage: PRO_STANDARD, minPlan: 'pro',
  },
  'gpt-6-sol': {
    contextWindow: 1_050_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(2, 10, 0.2, 2.5), planMonthlyUsage: PRO_STANDARD, minPlan: 'pro',
  },
  'gpt-6-luna': {
    contextWindow: 1_050_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(0.1, 0.5, 0.01, 0.125), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'gpt-5.6-sol': {
    contextWindow: 1_050_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(5, 30, 0.5, 6.25),
    planMonthlyUsage: allowances({ goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'goat',
  },
  'gpt-5.6-terra': {
    contextWindow: 1_050_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(2, 12, 0.2, 2.5), planMonthlyUsage: PRO_STANDARD, minPlan: 'pro',
  },
  'gpt-5.6-luna': {
    contextWindow: 1_050_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(0.2, 1.2, 0.02, 0.25), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'gpt-5.5': {
    contextWindow: 400_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: QUAD_EFFORTS, price: p(5, 30, 0.5), planMonthlyUsage: PRO_STANDARD, minPlan: 'pro',
  },
  'gpt-5.4': {
    contextWindow: 400_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: QUAD_EFFORTS, price: p(2.5, 15, 0.25), planMonthlyUsage: PRO_STANDARD, minPlan: 'pro',
  },
  'gpt-5.3-codex': {
    contextWindow: 400_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: QUAD_EFFORTS, price: p(2, 8, 0.5), planMonthlyUsage: PRO_STANDARD, minPlan: 'pro',
  },
  'gpt-5.4-mini': {
    contextWindow: 400_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: TRI_EFFORTS, price: p(0.75, 4.5, 0.075), planMonthlyUsage: PRO_STANDARD, minPlan: 'pro',
  },

  // ---- Google ----
  'google/gemini-4-carbon': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: TRI_EFFORTS, price: p(2, 10, 0.1), planMonthlyUsage: PRO_STANDARD, minPlan: 'pro',
  },
  'google/gemini-4-neon': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: TRI_EFFORTS, price: p(3, 15, 0.15), planMonthlyUsage: PRO_STANDARD, minPlan: 'pro',
  },
  'google/gemini-4-argon': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: TRI_EFFORTS, price: p(2, 10, 0.1), planMonthlyUsage: PRO_STANDARD, minPlan: 'pro',
  },
  'google/gemini-3.8-flash': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: TRI_EFFORTS, price: p(1.5, 7.5, 0.15),
    planMonthlyUsage: allowances({ goat: 40, pro: 50, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'goat',
  },
  'google/gemini-3.7-flash': {
    contextWindow: 1_048_576, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: TRI_EFFORTS, price: p(1.5, 7.5, 0.15, 0.08334),
    planMonthlyUsage: allowances({ goat: 40, pro: 50, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'goat',
  },
  'google/gemini-3.6-flash': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: TRI_EFFORTS, price: p(1.5, 7.5, 0.15), planMonthlyUsage: PRO_STANDARD, minPlan: 'pro',
  },
  'google/gemini-3.5-flash': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: TRI_EFFORTS, price: p(1.5, 9, 0.15), planMonthlyUsage: PRO_STANDARD, minPlan: 'pro',
  },
  'google/gemini-3.5-flash-lite': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: TRI_EFFORTS, price: p(0.3, 2.5, 0.03), planMonthlyUsage: PRO_STANDARD, minPlan: 'pro',
  },
  'google/gemini-3.1-flash-lite': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: TRI_EFFORTS, price: p(0.25, 1.5, 0.03), planMonthlyUsage: PRO_STANDARD, minPlan: 'pro',
  },

  // ---- Sakana ----
  'sakana/fugu-ultra': {
    contextWindow: 1_000_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ['high', 'xhigh'], price: p(5, 30, 0.5), planMonthlyUsage: MAX_PREMIUM, minPlan: 'max-10x',
  },

  // ---- Meta ----
  'meta/muse-spark-1.1': {
    contextWindow: 1_048_576, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: QUAD_EFFORTS, price: p(1.25, 4.25, 0.15), planMonthlyUsage: PRO_STANDARD, minPlan: 'pro',
  },
  'meta/muse-spark-1.2': {
    contextWindow: 1_048_576, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: QUAD_EFFORTS, price: p(1.25, 4.25, 0.15),
    planMonthlyUsage: allowances({ goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'goat',
  },
  'meta/muse-spark-1.2-contributor': {
    contextWindow: 1_048_576, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: QUAD_EFFORTS, price: p(0.1, 0.2, 0.002), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'meta/muse-spark-1.3': {
    contextWindow: 1_048_576, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(1.25, 4.25, 0.15),
    planMonthlyUsage: allowances({ goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'goat',
  },
  'meta/muse-spark-1.3-contributor': {
    contextWindow: 1_048_576, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: QUAD_EFFORTS, price: p(0.1, 0.2, 0.002), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'meta/muse-spark-open': {
    contextWindow: 1_048_576, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: TRI_EFFORTS, price: p(1.25, 4.25, 0.15), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'meta/muse-wonder-1.0': {
    contextWindow: 1_048_576, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: QUAD_EFFORTS, price: p(4, 20, 0.2), planMonthlyUsage: MAX_PREMIUM, minPlan: 'max-10x',
  },
  'meta/muse-ember': {
    contextWindow: 1_048_576, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: ALL_EFFORTS, price: p(0.1, 0.5, 0.004), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },

  // ---- xAI ----
  'xai/grok-4.5': {
    contextWindow: 500_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: TRI_EFFORTS, price: p(2, 6, 0.5), planMonthlyUsage: STD_OPEN, minPlan: 'go',
  },
  'xai/grok-4.6': {
    contextWindow: 500_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: QUAD_EFFORTS, price: p(2, 6, 0.5),
    planMonthlyUsage: allowances({ goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'goat',
  },
  'xai/grok-4.7': {
    contextWindow: 500_000, maxTokens: 65_536, inputModalities: TEXT_IMAGE, reasoning: true,
    efforts: QUAD_EFFORTS, price: p(2, 6, 0.5),
    planMonthlyUsage: allowances({ goat: 20, pro: 30, max10: 150, max20: 300, teamPro: 40 }), minPlan: 'goat',
  },
}

/** True when a model ID explicitly carries Command Code's `:free` suffix. */
export function isFreeModelId(id: string): boolean {
  return /:free$/i.test(id.trim())
}

/** Look up curated official Command Code metadata by model ID (case-insensitive). */
export function lookupCommandCodeMetadata(id: string): CommandCodeKnownMetadata | undefined {
  const key = id.trim().toLowerCase()
  const direct = METADATA_ROWS[key]
  if (direct) return direct
  if (isFreeModelId(key)) {
    return {
      maxTokens: 32_768,
      inputModalities: TEXT_ONLY,
      reasoning: true,
      price: p(0, 0, 0, 0),
      minPlan: 'go',
      freeDailyLimit: 1000,
    }
  }
  return undefined
}
