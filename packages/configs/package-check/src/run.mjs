import { execFileSync } from 'node:child_process'

export const run = (command, args, cwd) =>
  execFileSync(command, args, { cwd, stdio: 'inherit' })

export const capture = (command, args, cwd) =>
  execFileSync(command, args, { cwd, encoding: 'utf-8' }).trim()
