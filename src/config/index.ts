import { z } from 'zod'

const ConfigSchema = z.object({
  model: z.string().default('claude-opus-4-6'),
  fallbackModel: z.string().default('claude-sonnet-4-6'),
  maxTokens: z.coerce.number().default(8192),
  temperature: z.coerce.number().default(0.7),
  maxAgentSteps: z.coerce.number().default(50),
  maxParallelAgents: z.coerce.number().default(5),
  agentTimeoutMs: z.coerce.number().default(300_000),
  logLevel: z.enum(['debug', 'info', 'warn', 'error']).default('info'),
})

export const config = ConfigSchema.parse({
  model: process.env['DEFAULT_MODEL'],
  fallbackModel: process.env['FALLBACK_MODEL'],
  maxTokens: process.env['MAX_TOKENS'],
  temperature: process.env['TEMPERATURE'],
  maxAgentSteps: process.env['MAX_AGENT_STEPS'],
  maxParallelAgents: process.env['MAX_PARALLEL_AGENTS'],
  agentTimeoutMs: process.env['AGENT_TIMEOUT_MS'],
  logLevel: process.env['LOG_LEVEL'],
})

export type Config = z.infer<typeof ConfigSchema>
