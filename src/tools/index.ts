import type Anthropic from '@anthropic-ai/sdk'

export const tools: Anthropic.Tool[] = [
  {
    name: 'web_search',
    description: 'Search the web for up-to-date information on any topic.',
    input_schema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Search query' },
        limit: { type: 'number', description: 'Max results to return', default: 5 },
      },
      required: ['query'],
    },
  },
  {
    name: 'code_execute',
    description: 'Execute Python or JavaScript code in a sandboxed environment.',
    input_schema: {
      type: 'object',
      properties: {
        code: { type: 'string', description: 'Code to execute' },
        language: { type: 'string', enum: ['python', 'javascript'], default: 'python' },
      },
      required: ['code'],
    },
  },
  {
    name: 'memory_store',
    description: 'Store a piece of information in long-term memory.',
    input_schema: {
      type: 'object',
      properties: {
        content: { type: 'string', description: 'Information to store' },
        tags: { type: 'array', items: { type: 'string' }, description: 'Tags for retrieval' },
      },
      required: ['content'],
    },
  },
  {
    name: 'memory_retrieve',
    description: 'Retrieve relevant memories by semantic query.',
    input_schema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Semantic search query' },
        limit: { type: 'number', default: 5 },
      },
      required: ['query'],
    },
  },
]
