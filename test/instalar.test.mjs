import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { afterEach, beforeEach, test } from 'node:test'

const script = resolve('bin/instalar.mjs')
let casa
const roda = (...args) => spawnSync(process.execPath, [script, ...args], { cwd: casa, encoding: 'utf8', env: { ...process.env, CLAUDE_CONFIG_DIR: join(casa, 'conf') } })
const skill = (...p) => join(casa, 'conf', 'skills', 'design-e-marketing', ...p)
const memoria = () => join(casa, 'conf', 'CLAUDE.md')

beforeEach(() => { casa = mkdtempSync(join(tmpdir(), 'skill-')) })
afterEach(() => rmSync(casa, { recursive: true, force: true }))

test('instala, atualiza e não toca no CLAUDE.md sem pedir', () => {
  assert.equal(roda().status, 0)
  assert.ok(existsSync(skill('SKILL.md')) && existsSync(skill('references', 'humor.md')))
  assert.ok(!existsSync(memoria()))
  writeFileSync(skill('SKILL.md'), 'velho')
  assert.match(roda().stdout, /atualizada/)
  assert.notEqual(readFileSync(skill('SKILL.md'), 'utf8'), 'velho')
})

test('--automatico acrescenta uma vez só e --remover devolve o texto original', () => {
  roda()
  writeFileSync(memoria(), '# Minhas regras\n')
  roda('--automatico'); roda('--automatico')
  assert.equal(readFileSync(memoria(), 'utf8').split('DESIGN_E_MARKETING_START').length, 2)
  roda('--remover')
  assert.equal(readFileSync(memoria(), 'utf8'), '# Minhas regras\n')
  assert.ok(!existsSync(skill()))
})

test('--remover preserva arquivo criado pela pessoa', () => {
  roda()
  writeFileSync(skill('meu.md'), 'meu')
  roda('--remover')
  assert.ok(existsSync(skill('meu.md')) && !existsSync(skill('SKILL.md')))
})

test('--projeto instala na pasta atual e opção errada falha', () => {
  assert.equal(roda('--projeto').status, 0)
  assert.ok(existsSync(join(casa, '.claude', 'skills', 'design-e-marketing', 'SKILL.md')))
  assert.equal(roda('--nada').status, 1)
})
