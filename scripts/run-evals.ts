import 'dotenv/config'
import { evals } from '../tests/evals/basic.eval.js'
import { Orchestrator } from '../src/agents/orchestrator.js'

const quick = process.argv.includes('--quick')
const suite = quick ? evals.slice(0, 2) : evals

const orch = new Orchestrator({ model: 'claude-sonnet-4-6', maxSteps: 10 })

let passed = 0
let failed = 0

for (const { id, task, assert } of suite) {
  try {
    const output = await orch.run({ task })
    if (assert(output)) {
      console.log(`✅ ${id}`)
      passed++
    } else {
      console.log(`❌ ${id}\n   Output: ${output.slice(0, 120)}`)
      failed++
    }
  } catch (err) {
    console.log(`💥 ${id} — threw: ${err}`)
    failed++
  }
}

console.log(`\n${passed}/${passed + failed} passed`)
process.exit(failed > 0 ? 1 : 0)
