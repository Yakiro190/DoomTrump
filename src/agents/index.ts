import 'dotenv/config'
import { Orchestrator } from './orchestrator.js'

const orchestrator = new Orchestrator({
  model: process.env['DEFAULT_MODEL'] ?? 'claude-opus-4-6',
  maxSteps: Number(process.env['MAX_AGENT_STEPS'] ?? 50),
})

const result = await orchestrator.run({
  task: process.argv[2] ?? 'Hello, I am DoomTrump agent. What can I help you with?',
})

console.log(result)
