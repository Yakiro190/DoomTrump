# DoomTrump 🤖

An autonomous AI agent framework built for high-stakes decision-making, multi-step reasoning, and tool-augmented execution.

## Features

- **Multi-agent orchestration** — spawn, coordinate, and terminate subagents dynamically
- **Tool-augmented reasoning** — web search, code execution, memory retrieval, API calls
- **Persistent memory** — vector-backed long-term and episodic memory layers
- **Eval harness** — built-in evaluation suite for agent benchmarking
- **Streaming support** — real-time output with token-level streaming
- **Observability** — structured logging, traces, and cost tracking

## Architecture

```
┌─────────────────────────────────────────────┐
│                 Orchestrator                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │  Planner │  │ Executor │  │ Reviewer │  │
│  └──────────┘  └──────────┘  └──────────┘  │
│         ↓            ↓            ↓          │
│  ┌─────────────────────────────────────┐    │
│  │              Tool Layer              │    │
│  │  search │ code │ memory │ browser   │    │
│  └─────────────────────────────────────┘    │
└─────────────────────────────────────────────┘
```

## Quick Start

```bash
# Install dependencies
npm install

# Copy environment config
cp .env.example .env

# Run the agent
npm run agent
```

## Project Structure

```
├── src/
│   ├── agents/       # Agent definitions and orchestration
│   ├── tools/        # Tool implementations
│   ├── memory/       # Memory backends (vector, episodic)
│   ├── config/       # Runtime configuration
│   └── prompts/      # System and few-shot prompts
├── tests/
│   ├── unit/         # Unit tests per module
│   ├── integration/  # End-to-end agent tests
│   └── evals/        # Benchmark evaluations
├── docs/
│   ├── architecture/ # Design docs and ADRs
│   └── guides/       # Setup and usage guides
├── examples/         # Example agent configs and runs
├── scripts/          # Dev and deployment scripts
└── data/schemas/     # JSON schemas for tool I/O
```

## Configuration

All configuration lives in `.env`. See `.env.example` for required variables.

## Evaluation

```bash
npm run eval          # Run full eval suite
npm run eval:quick    # Fast smoke test
```

## Contributing

1. Open an issue describing your change
2. Fork and create a feature branch
3. Submit a PR — CI must pass before review

## License

MIT
