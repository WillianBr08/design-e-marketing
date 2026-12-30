# design-e-marketing

Skill para o Claude Code que cuida da ideia, do visual e do texto de tudo que um público vai ver: site, app, logo, marca, post, campanha, cartaz, embalagem, mockup. Em português do Brasil.

## Instalar

```bash
npx --allow-git=root github:WillianBr08/design-e-marketing --automatico
```

Depois, abra uma conversa nova no Claude Code e peça o que precisa, sem citar a skill: "preciso de uma página para a minha barbearia".

O `--automatico` acrescenta um aviso curto ao seu `CLAUDE.md`, para o Claude usar a skill sozinho mesmo quando há muitas instaladas. Sem ele, só a skill é copiada. O `--allow-git=root` é exigido pelo npm 12, que bloqueia pacotes do GitHub por padrão, e vale só para esse comando.

Também dá para usar o instalador [skills](https://www.npmjs.com/package/skills), sem o aviso:

```bash
npx skills add WillianBr08/design-e-marketing -g -a claude-code
```

Precisa de Node 18 ou mais novo e de Git.

## Opções

| Opção | O que faz |
|---|---|
| (nenhuma) | instala ou atualiza para todos os projetos, em `~/.claude/skills` |
| `--projeto` | instala só na pasta atual, em `.claude/skills` |
| `--automatico` | acrescenta o aviso ao `CLAUDE.md` |
| `--remover` | apaga os arquivos da skill e o aviso; o que você criou na pasta fica |

Atualizar substitui os arquivos da skill. Se você mudou algum, guarde uma cópia antes.

## Como ela trabalha

1. Entende o negócio, quem vai ver e o que a pessoa faz depois.
2. Procura uma ideia, e não só um tema, e a testa contra o concorrente.
3. Define cores, letra, luz e jeito de falar.
4. Faz a peça, abrindo só o guia de que precisa.
5. Critica o resultado aberto como imagem, pequeno e ampliado.
6. Entrega dizendo o que falta confirmar.

Em ajuste pequeno, ela segue a identidade que o projeto já tem e não abre os guias.

## O que vem dentro

| Guia | Assunto |
|---|---|
| `marca.md` | logo, identidade, voz e lista de entregas |
| `visual.md` | cor, letra, composição e formatos |
| `imagem.md` | foto, recorte, cena, imagem gerada por IA e mockup |
| `interface.md` | site, app, painel e acessibilidade |
| `marketing.md` | público, texto, carrossel, campanha e medição |
| `humor.md` | como a piada funciona e quando ficar sério |
| `regras-brasil.md` | preço, oferta, publicidade, sorteio e dados pessoais |
| `critica.md` | o que reprova uma peça |
| `producao.md` | como gerar PNG, SVG, PDF e 3D |

Há também duas ferramentas em Python 3, sem dependências: `contraste.py` mede o contraste entre cores, e `pagina.py` confere uma página local em quatro larguras (precisa de Chromium ou Chrome).

As regras do Brasil são um resumo de estudo de dezembro de 2026, não consultoria jurídica.

## Desenvolver

```bash
npm test
```

## Licença

[MIT](LICENSE): pode usar, mudar e redistribuir, mantendo o aviso de autoria.
