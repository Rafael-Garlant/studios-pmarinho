# Studios P.Marinho

Site estático feito com [Astro](https://astro.build). O resultado publicado é HTML, CSS e JavaScript comuns.

## Usar no computador

Precisa do Node 22.12 ou mais novo.

```
npm install      # só na primeira vez
npm run dev      # abre em http://localhost:4321 e atualiza sozinho
npm run build    # monta a versão final em dist/
npm run check    # procura erros
```

## Onde mudar cada coisa

| Quero mudar | Arquivo |
|---|---|
| Menu, telefone, e-mail, endereço, destino do formulário | `src/dados/site.ts` |
| Logos dos clientes | `src/dados/clientes.ts` |
| Vinheta de abertura da Home | `src/components/estrutura/Vinheta.astro`; para tirar, apague `<Vinheta />` em `src/pages/index.astro` |
| Eventos | `src/content/eventos/` |
| Campanhas | `src/content/campanhas/` |
| Texto de uma página | `src/pages/` |
| Cores, fontes, barra de rolagem e texto selecionado | `src/styles/geral/variaveis.css` |
| Aparência de uma página | `src/styles/paginas/` |
| Aparência de uma peça (carrossel, botões, rodapé...) | `src/styles/componentes/` |

## Adicionar um evento

1. Copie um arquivo de `src/content/eventos/` com outro nome, por exemplo `formatura-2027.md`, e troque os dados. `ordem` define a posição na página.
2. Ponha as fotos em `src/assets/fotos/eventos/formatura-2027/`, com o **mesmo nome do arquivo**. A galeria aparece sozinha, e os tamanhos para cada aparelho também.

3. Se o vídeo estiver no Vimeo, salve a capa em `src/assets/capas/vimeo/ID.webp`, com o número do vídeo. Sem ela, o player carrega direto e a página fica mais pesada.

Reduza as fotos para uns 2000 px antes de colocar: a original da câmera funciona, mas deixa o repositório pesado.

## Adicionar um vídeo à Home

1. `public/video/galeria/20.mp4`: o vídeo, de preferência em 720p. O GitHub recusa arquivos acima de 100 MB.
2. `src/assets/capas/galeria/20.jpg`: a capa, com o mesmo nome.

## Vídeos de fundo e storys

Eles tocam sozinhos, sem som, e só baixam quando aparecem na tela. Ao lado de `public/video/eventos/nome.mp4`, dois arquivos são opcionais e o site os encontra pelo nome:

- `nome-480.mp4`: versão menor, para o celular.
- `nome-previa.mp4` (e `nome-previa-480.mp4`): só nos storys. Um trecho curto que toca sozinho; o vídeo completo baixa quando a pessoa liga o som. A capa dele fica em `src/assets/capas/eventos/nome-previa.webp`.

## Publicação

Cada envio para a branch `main` publica o site sozinho (`.github/workflows/publicar.yml`). Ligue uma vez em **Settings > Pages > Source: GitHub Actions**.

## Pastas

- `src/components/estrutura/`: cabeçalho, rodapé e menu.
- `src/components/midia/`: foto, vídeo, galerias e carrossel.
- `src/components/secoes/`: blocos de página, como capa, faixa, evento e campanha.
- `src/layouts/`: a base comum a todas as páginas e o modelo das políticas.
- `src/styles/`: `geral/`, `componentes/` (um arquivo por peça) e `paginas/` (um por página).
- `src/scripts/`: menu, carrossel, vídeos e foto ampliada.
- `src/assets/`: fotos, logos e fontes. `public/`: vídeos, copiados sem alteração.
- `originais/`: arquivos do Wix na qualidade máxima. Fica fora do GitHub.

## Antes de divulgar

- **Google:** mudar `listarNoGoogle` para `true` em `src/dados/site.ts`, por último, depois dos itens abaixo.
- **Formulário:** preencher `destinoFormulario` em `src/dados/site.ts`.
- **Rodapé:** e-mail, telefone e endereço são de exemplo.
- **Sobre nós e Tecnologia:** textos e fotos do modelo do Wix (empresa fictícia "Volaso").
- **Políticas:** texto de exemplo, sem valor legal.
- **Campanhas:** as fotos da Cazinha Bistrô são provisórias.
- **Social Midia:** os Microprogramas têm foto, vídeo e textos de exemplo; nomes e números são reais. Tudo fica em `src/dados/microprogramas.ts`.

Projetos, Portfólio Nina e Tecnologia existem, mas não estão no menu. Para tirar uma do ar, apague o arquivo em `src/pages/`.

## Fontes

O Wix usa Helvetica, que é paga. Aqui entram TeX Gyre Heros e Inter Tight, livres e parecidas. Com uma licença, troque `--fonte` e `--fonte-fina` em `src/styles/geral/variaveis.css`.
