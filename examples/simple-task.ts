/**
 * Example: run a single task with the orchestrator
 * Usage: tsx examples/simple-task.ts
 */
import 'dotenv/config'
import { Orchestrator } from '../src/agents/orchestrator.js'

const orch = new Orchestrator({
  model: 'claude-opus-4-6',
  maxSteps: 20,
})

const result = await orch.run({
  task: 'Search for the latest news about AI agents and summarize the top 3 stories.',
})

console.log(result)
