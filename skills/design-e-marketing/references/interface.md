# Interface: site, app, painel

## Antes do layout
- **A tarefa principal da tela** em uma frase. Ela ocupa o melhor lugar.
- **Conteúdo real.** Escreva os textos antes de desenhar as caixas. Nome comprido, lista vazia e número grande fazem parte do projeto.
- **Os estados:** carregando, vazio, erro, sem permissão, sucesso, sem internet, fora do horário.
- **O que já existe** no projeto: componentes, tokens, ícones. Reaproveite.

## A primeira tela
Mostra o que é, para quem e o próximo passo, sem rolar. De preferência com o problema da pessoa nas palavras dela: "A cliente chamou. Você está no meio do corte." Se há públicos diferentes, deixe a pessoa escolher o dela e mude a tela junto.

Uma página de venda responde, nesta ordem: isto é para mim? o que muda? como funciona? é verdade? quanto custa? e se der ruim? o que faço agora? Cada parte tem um desenho próprio. Seções iguais empilhadas cansam.

## Regras de uso
- Diga o que está acontecendo com a palavra da pessoa: "ainda é massa", não "indisponível".
- Uma ação principal por tela; o botão diz o que acontece: "Ver horários", não "Enviar".
- Erro explica o que houve e como resolver, ao lado do campo, sem apagar o que foi digitado.
- Reconhecer é melhor que lembrar. Consistência é melhor que surpresa.
- Ícone leva rótulo, salvo os óbvios.
- Endereço técnico, âncora, código e texto provisório nunca aparecem para o público.

## Medidas mínimas
| Item | Mínimo |
|---|---|
| Contraste | 4,5 em texto; 3 em texto grande e borda de campo |
| Toque | 44 px de preferência, 24 no limite |
| Larguras | 320, 390, 768 e 1280 px sem rolagem para os lados |
| Texto a 200% | nada cortado |
| Teclado | tudo alcançável, foco visível, ordem lógica |
| Movimento | respeita `prefers-reduced-motion` |

`python3 scripts/pagina.py arquivo.html` mede larguras, texto a 200% e espaçamento ampliado em arquivo local, e salva capturas. Em projeto com servidor, faça o mesmo no navegador.

Saber a regra não é testar. Abra a página, clique em tudo, veja o console, teste no celular.

## Movimento
Anime para explicar de onde algo veio, dar resposta ao toque ou marcar uma mudança. 150 a 300 ms na maioria, saída mais curta que a entrada, só `transform` e `opacity`. Um momento bonito por página vale mais que tudo se mexendo.

## Painel e dados
A pergunta que a tela responde vem no título. Número importante grande, com comparação e período. Cor de alerta só para alerta. Tabela alinha número à direita. Escolha o gráfico pela pergunta: comparar, evoluir, compor.
