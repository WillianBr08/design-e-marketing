# Produção de arquivos

Confira antes o que está instalado e o que o usuário prefere usar. Não instale programa, crie conta ou gaste cota paga sem avisar.

## Arte parada (PNG, SVG)
SVG gerado por código (Python ou JS) e fotografado pelo Chromium dá texto nítido, medida exata e correção rápida:

```bash
chromium --headless=new --hide-scrollbars --allow-file-access-from-files \
  --user-data-dir="$TMP/u1" --window-size=1080,1350 --force-device-scale-factor=2 \
  --virtual-time-budget=5000 --screenshot=saida.png "file://$PWD/arte.html"
```

- Um `--user-data-dir` por processo, para rodar várias em paralelo.
- Fontes por `@font-face` com arquivo local. Meça a largura do texto (Pillow `getlength`) e ajuste o tamanho para caber.
- Uma função por elemento da marca (logo, balão, pote, pessoa) e uma por peça. Corrigir a função corrige todas.
- Foto com fundo branco sobre papel claro: `mix-blend-mode:multiply` mantém o vidro transparente. Sobre cor forte, a foto escurece: ponha um fundo claro atrás.
- Entregue 2x o tamanho de uso.

## PDF
Uma página por `div`, `@page` do mesmo tamanho, `print-color-adjust: exact`, imagens em JPEG a cerca de 1,7x do tamanho impresso. `--print-to-pdf` com `--no-pdf-header-footer`. Junte partes com `pdfunite`. Depois converta para imagem e olhe **todas** as páginas:

```bash
pdftoppm -r 60 -png final.pdf pag && magick montage pag-*.png -tile 3x -geometry 760x+6+6 folha.png
```

Impressão: PDF em milímetros com sangria de 3 mm, texto em curvas ou fonte embutida, prova de cor. Embalagem depende do molde da gráfica.

## Fotos
Recorte automático (rembg ou parecido) erra em cabelo, vidro e objeto parecido com o fundo: complete com máscara traçada à mão. `magick in.png -filter Lanczos -resize 200% -unsharp 0x1.4` para ampliar pouco.

## Mockup em 3D
O Blender roda sem janela, como programa ou módulo Python (`bpy`). Teste com 12 amostras e metade do tamanho; o final com 48 a 64. Uma luz de sol ou janela, céu suave, materiais com leve textura, bordas chanfradas. A arte entra como imagem na superfície.

## Organização
Arquivos finais na raiz da pasta do projeto, com nome que diz o que são; código e rascunho em `_fonte/`; `LEIA-ME.md` curto, com por onde começar, legendas e o que falta confirmar. Temporários fora do projeto. Apague só o que você criou.
