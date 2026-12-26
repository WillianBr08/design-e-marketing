#!/usr/bin/env node
// Instala, atualiza ou remove a skill design-e-marketing no Claude Code.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, rmdirSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

const NOME = 'design-e-marketing'
const AJUDA = `Uso: npx --allow-git=root github:WillianBr08/${NOME} [opções]

  (sem opção)    instala ou atualiza para todos os seus projetos
  --projeto      instala só na pasta atual (.claude/skills)
  --automatico   acrescenta um aviso ao CLAUDE.md, para a skill entrar sozinha
  --remover      apaga os arquivos da skill e o aviso
  --ajuda        mostra esta mensagem`

const INICIO = '<!-- DESIGN_E_MARKETING_START -->'
const FIM = '<!-- DESIGN_E_MARKETING_END -->'
const AVISO = `${INICIO}
## Design e marketing

Quando a tarefa criar, refazer ou avaliar algo que um público vai ver ou ler (interface, site, app, logo, marca, imagem, mockup, cartaz, embalagem, PDF visual, post, campanha, anúncio, título, copy), carregue a skill \`${NOME}\` com a ferramenta Skill ANTES de começar, mesmo sem o usuário citar. Ela dá a ideia, o texto e a crítica; as outras skills visuais entram só para a parte técnica. A identidade que o projeto já tem manda. Não use em lógica, banco, testes ou infraestrutura.
${FIM}`

function opcoes() {
  try {
    return parseArgs({
      options: {
        projeto: { type: 'boolean' },
        automatico: { type: 'boolean' },
        remover: { type: 'boolean' },
        ajuda: { type: 'boolean', short: 'h' },
      },
    }).values
  } catch (erro) {
    console.error(`${erro.message}\n\n${AJUDA}`)
    process.exit(1)
  }
}

function arquivos(pasta, base = '') {
  return readdirSync(join(pasta, base), { withFileTypes: true }).flatMap((item) => {
    const caminho = join(base, item.name)
    return item.isDirectory() ? arquivos(pasta, caminho) : [caminho]
  })
}

function apagarSeVazia(pasta) {
  if (existsSync(pasta) && readdirSync(pasta).length === 0) rmdirSync(pasta)
}

// Devolve o texto sem o aviso; null quando o aviso não existe ou está incompleto.
function semAviso(texto) {
  const de = texto.indexOf(INICIO)
  const ate = texto.indexOf(FIM, de)
  if (de < 0 || ate < 0) return null
  return [texto.slice(0, de).trimEnd(), texto.slice(ate + FIM.length).trim()].filter(Boolean).join('\n\n')
}

const op = opcoes()
if (op.ajuda) {
  console.log(AJUDA)
  process.exit(0)
}

const origem = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'skills', NOME)
const raiz = op.projeto ? resolve('.claude') : process.env.CLAUDE_CONFIG_DIR || join(homedir(), '.claude')
const destino = join(raiz, 'skills', NOME)
const memoria = op.projeto ? resolve('CLAUDE.md') : join(raiz, 'CLAUDE.md')

if (op.remover) {
  // Só apaga o que este pacote instalou: arquivos criados por você ficam.
  for (const arquivo of arquivos(origem)) rmSync(join(destino, arquivo), { force: true })
  for (const pasta of ['references', 'scripts', '']) apagarSeVazia(join(destino, pasta))
  const limpo = existsSync(memoria) ? semAviso(readFileSync(memoria, 'utf8')) : null
  if (limpo !== null) writeFileSync(memoria, limpo ? `${limpo}\n` : '')
  console.log(`Skill removida de ${destino}`)
  if (existsSync(destino)) console.log('Sobraram arquivos que não são deste pacote; não mexi neles.')
  process.exit(0)
}

const atualizacao = existsSync(join(destino, 'SKILL.md'))
mkdirSync(destino, { recursive: true })
cpSync(origem, destino, { recursive: true, force: true })
console.log(`Skill ${atualizacao ? 'atualizada' : 'instalada'} em ${destino}`)

const texto = existsSync(memoria) ? readFileSync(memoria, 'utf8') : ''
if (texto.includes(INICIO)) {
  console.log(`O aviso automático já está em ${memoria}`)
} else if (op.automatico) {
  mkdirSync(dirname(memoria), { recursive: true })
  writeFileSync(memoria, `${texto.trimEnd()}${texto.trim() ? '\n\n' : ''}${AVISO}\n`)
  console.log(`Aviso automático acrescentado a ${memoria}`)
} else {
  console.log('Tem muitas skills? Rode de novo com --automatico para ela não passar despercebida.')
}
console.log('Abra uma conversa nova no Claude Code para usar.')
