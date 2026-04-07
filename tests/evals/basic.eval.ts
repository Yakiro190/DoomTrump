/**
 * Basic eval suite — run with: npm run eval
 * Each case has an expected output pattern or assertion function.
 */
export const evals = [
  {
    id: 'math-basic',
    task: 'What is 17 * 23?',
    assert: (output: string) => output.includes('391'),
  },
  {
    id: 'reasoning-chain',
    task: 'List 3 reasons why autonomous agents need memory.',
    assert: (output: string) => output.split('\n').length >= 3,
  },
]
