# Architecture Overview

## Components

### Orchestrator
Central loop that manages the agent lifecycle. Receives a task, maintains message history, dispatches tool calls, and terminates when the LLM signals completion (`stop_reason: end_turn`).

### Tool Layer
Stateless functions exposed to the LLM via the tools API. Each tool has:
- A Zod input schema (validated at runtime)
- A typed `execute()` function
- An entry in `src/tools/index.ts`

### Memory
Pluggable storage for long-term and episodic memory. Default: in-process JSON. Production: swap for Pinecone or Chroma via env var `MEMORY_BACKEND`.

### Config
Single source of truth parsed from env vars via Zod at startup. Fails fast if required vars are missing.

## Data flow

```
User task → Orchestrator → LLM (Claude)
                              ↓
                         tool_use block
                              ↓
                         Tool executor (parallel)
                              ↓
                         tool_result → back to LLM
                              ↓
                         end_turn → return final text
```

## ADRs

| # | Decision |
|---|----------|
| 001 | Use Anthropic SDK natively over LangChain — fewer abstractions, easier to debug |
| 002 | TypeScript ESM — native module system, no transpilation quirks |
| 003 | Zod for all schemas — runtime validation at system boundaries |
