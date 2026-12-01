#!/usr/bin/env node
/**
 * Fails if development-only code or sample data ended up in the production bundle.
 * Run after `NODE_ENV=production pnpm build`. The labelled landing-page preview sample is allowed.
 */
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const dir = 'dist/assets'
const forbidden = ['Resume_v3', 'mock-resume', 'Preview User', 'Sample course', 'mock-suggestion', 'mock-app', 'Sample University', 'session-current']
const allowedFiles = /^Landing-/

const offenders = []
for (const file of readdirSync(dir).filter((f) => f.endsWith('.js'))) {
  const code = readFileSync(join(dir, file), 'utf8')
  for (const needle of forbidden.filter(Boolean)) if (code.includes(needle)) offenders.push(`${file}: ${needle}`)
  if (!allowedFiles.test(file) && code.includes('Sample Company')) offenders.push(`${file}: Sample Company`)
}
if (offenders.length) {
  console.error('Development-only code or sample data found in the production bundle:\n  ' + offenders.join('\n  '))
  process.exit(1)
}
console.log('Production bundle contains no mock services or sample data (landing preview excepted).')
