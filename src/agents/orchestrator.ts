import Anthropic from '@anthropic-ai/sdk'
import { tools } from '../tools/index.js'
import { Memory } from '../memory/index.js'

export interface OrchestratorConfig {
  model: string
  maxSteps: number
}

export interface RunOptions {
  task: string
  context?: string
}

export class Orchestrator {
  private client: Anthropic
  private memory: Memory
  private config: OrchestratorConfig

  constructor(config: OrchestratorConfig) {
    this.config = config
    this.client = new Anthropic()
    this.memory = new Memory()
  }

  async run({ task, context }: RunOptions): Promise<string> {
    const systemPrompt = await this.buildSystemPrompt(context)
    const messages: Anthropic.MessageParam[] = [{ role: 'user', content: task }]

    let steps = 0
    while (steps < this.config.maxSteps) {
      const response = await this.client.messages.create({
        model: this.config.model,
        max_tokens: 8192,
        system: systemPrompt,
        tools,
        messages,
      })

      if (response.stop_reason === 'end_turn') {
        const text = response.content.find((b) => b.type === 'text')
        return text?.text ?? ''
      }

      // Tool use loop — append assistant turn, execute tools, append results
      messages.push({ role: 'assistant', content: response.content })

      const toolResults = await this.executeToolUses(response.content)
      messages.push({ role: 'user', content: toolResults })

      steps++
    }

    return 'Max steps reached.'
  }

  private async executeToolUses(
    content: Anthropic.ContentBlock[],
  ): Promise<Anthropic.ToolResultBlockParam[]> {
    const uses = content.filter((b): b is Anthropic.ToolUseBlock => b.type === 'tool_use')
    const results = await Promise.all(
      uses.map(async (use) => ({
        type: 'tool_result' as const,
        tool_use_id: use.id,
        content: await this.executeTool(use.name, use.input),
      })),
    )
    return results
  }

  private async executeTool(name: string, input: unknown): Promise<string> {
    // Tool dispatch — import dynamically per tool name
    try {
      const mod = await import(`../tools/${name}.js`)
      return JSON.stringify(await mod.execute(input))
    } catch {
      return JSON.stringify({ error: `Tool "${name}" not found or failed` })
    }
  }

  private async buildSystemPrompt(context?: string): Promise<string> {
    const memories = await this.memory.retrieve(context ?? '')
    return [
      `You are DoomTrump, an autonomous AI agent. You reason step-by-step and use tools to complete tasks.`,
      memories.length > 0 ? `\n## Relevant memory\n${memories.join('\n')}` : '',
      context ? `\n## Context\n${context}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  }
}
