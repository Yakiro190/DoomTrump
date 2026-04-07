import { describe, it, expect, vi } from 'vitest'
import { Orchestrator } from '../../src/agents/orchestrator.js'

describe('Orchestrator', () => {
  it('instantiates with config', () => {
    const orch = new Orchestrator({ model: 'claude-sonnet-4-6', maxSteps: 10 })
    expect(orch).toBeDefined()
  })
})
