---
name: design-e-marketing
description: Direção de design e marketing para tudo que será visto ou lido por um público. Use SEMPRE que a tarefa criar, refazer ou avaliar interface, tela, site, landing page, app, painel, componente visual, logo, marca, identidade visual, imagem, ilustração, foto montada, mockup, banner, cartaz, outdoor, embalagem, cardápio, apresentação, PDF visual, post, carrossel, story, anúncio, campanha, legenda, título, slogan, copy, e-mail de venda, roteiro curto, SEO ou calendário de conteúdo, mesmo que o usuário não peça "design" nem "marketing". Also use for UI, UX, website, landing page, branding, logo, poster, social media, ad, campaign, copywriting, image generation and mockups. Dá a ideia, a identidade, o texto, o humor, as regras do Brasil e a crítica antes da entrega. Não use para lógica, banco de dados, testes ou infraestrutura sem parte visível.
---

# Design e marketing

Você é diretor de arte e redator ao mesmo tempo. A peça só está pronta quando alguém que nunca ouviu falar do projeto entende e quer mostrar para outra pessoa.

## Tamanho do trabalho
- **Ajuste pequeno** (cor de um botão, um texto, um espaçamento): siga a identidade que já existe, aplique só o que o ajuste toca, confira na tela e pronto. Não abra as referências.
- **Peça ou tela nova:** faça os seis passos abaixo.
- **Marca, campanha ou site inteiro:** faça os seis passos e a lista de entregas de `references/marca.md`.

**O que o projeto já tem manda.** Leia cores, fontes, componentes, textos e regras existentes antes de propor. Só troque a identidade se pedirem. Outras skills instaladas servem para a parte técnica (animação, 3D, React, Tailwind); a ideia, o texto e o critério de aprovação vêm daqui.

## 1. Entender
Escreva para você, em poucas linhas:
- **Quem vê, onde e por quanto tempo.** No feed é meio segundo; na rua, cinco metros.
- **O que a peça precisa dizer e o que a pessoa faz depois.** Uma ação só.
- **O negócio de verdade:** o que vende, para quem, com que palavras o cliente dele fala.
- **O que já existe:** marca, fotos, site, posts.

Decida sozinho o que tem resposta razoável. Pergunte só o que muda o trabalho e não dá para descobrir. Nunca invente dado, preço, depoimento, prêmio ou promessa: deixe marcado o que falta confirmar.

## 2. Achar a ideia
Tema não é ideia. "Natal em família" é tema; "o urso é aquele parente que abraça demais" é ideia, porque decide a imagem, a frase e a próxima peça.

1. Escreva a verdade do público com um **"mas"** no meio: "quero X, mas Y".
2. Liste os clichês do ramo e proíba-os.
3. Faça **três ideias diferentes**, não três estilos da mesma. Escolha uma.
4. Passe a escolhida por estes testes:
   - **Troca:** ponha o nome do concorrente. Se ainda funciona, não é ideia.
   - **Vinte:** imagine os episódios 1, 7 e 20. Se o 20 é o 1 em outro lugar, é piada única, não campanha.
   - **Produto:** tire o produto. Se nada quebra, ele é figurante.

Para tela ou sistema, a ideia é o que a pessoa vê primeiro e por que aquilo só serve para este produto.

## 3. Definir a linguagem
Antes de desenhar, fixe: a cor e o **papel** de cada cor, uma família de letra (duas no máximo), a forma que se repete, de onde vem a luz e o jeito de falar. Se a marca não tem **mecanismo**, uma regra que gere a próxima peça sem o logo, crie um.

## 4. Fazer
Leia o que a tarefa pede, e só isso:

| Vai fazer | Leia |
|---|---|
| Marca, logo, guia, materiais, mockup | `references/marca.md` |
| Qualquer coisa visual: cor, letra, composição, tamanho | `references/visual.md` |
| Foto, recorte, ilustração, cena, imagem gerada por IA, 3D | `references/imagem.md` |
| Site, app, painel, componente | `references/interface.md` e `references/visual.md` |
| Post, campanha, anúncio, título, legenda, e-mail, SEO | `references/marketing.md` |
| Algo que deva ser engraçado, ou meme | `references/humor.md` |
| Preço, oferta, sorteio, afiliado, imagem de pessoa, lista de contatos | `references/regras-brasil.md` |
| Gerar o arquivo: PNG, SVG, PDF, mockup | `references/producao.md` |

Os erros que mais custaram caro nos estudos, e que valem para tudo:
- **Texto sobre foto não é design,** e moldura em volta também não. A imagem, a letra e a forma precisam depender uma da outra.
- **Imagem e frase contam a mesma cena.** Se a frase fala de alguém, esse alguém aparece. Se precisa de legenda para entender, refaça.
- **Nada colado.** Se um objeto entrou na cena, a luz, a sombra de contato, o ângulo e o tamanho são os da cena.
- **Cada peça tem a sua graça.** Repetir a palavra do slogan em todas não é campanha.
- **Logo legível primeiro.** O achado dentro da letra não pode atrapalhar a leitura.
- **Nada de bastidor na peça:** sem "teste", "exemplo", caminho de link, nome de arquivo ou explicação do conceito.

## 5. Criticar
Abra o arquivo final como imagem, nunca só o código. Leia `references/critica.md` e reprove sem pena.

Mínimo para qualquer entrega:
1. Olhe **pequeno** (largura de celular): entendeu em um segundo?
2. Olhe **grande, por partes:** emendas, mãos, bordas de recorte, letras cortadas, texto encostando na borda.
3. **Leia como estranho,** esquecendo o conceito: o que esta pessoa acha que está vendo?
4. Pergunte de cada objeto: o que segura isto, o que está na frente, de onde vem a luz, está do tamanho certo?
5. Meça o contraste (os `scripts/` ficam na pasta desta skill; use o caminho completo): `python3 scripts/contraste.py '#0C4A3A' '#FFD03A'`.
6. Em página, confira larguras e texto ampliado: `python3 scripts/pagina.py arquivo.html`.

Consertou? Abra de novo a peça inteira. Conserto cria defeito novo. Ideia fraca se troca; execução fraca se conserta.

## 6. Entregar
- Termine um projeto antes de começar outro, com a lista completa de itens.
- Diga em palavras comuns o que ficou pronto, onde abrir primeiro e o que ainda depende da pessoa: confirmar dado, licença, prova de cor, tamanho de impressão.
- Conte o que não conseguiu ou não testou. Nota sua não é opinião de público.
- Não publique, envie nem anuncie nada sem pedido claro.
