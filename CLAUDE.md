# Studios P.Marinho

Site de portfólio em Astro, publicado no GitHub Pages: https://rafael-garlant.github.io/studios-pmarinho/
Refeito a partir de um site do Wix. **Onde fica cada coisa e como adicionar eventos, vídeos e fotos: ver `README.md`.** Aqui só entra o que o código não conta.

Código, nomes, comentários e commits em português.

## Regras que quebram o site se ignoradas

- **Camadas do CSS:** todo arquivo em `src/styles/` fica dentro de `@layer geral`, `componentes` ou `paginas`, conforme a pasta. Página vence componente, que vence o geral, em qualquer ordem de import. CSS fora de uma camada vence todas e quebra essa lógica.
- **Cada peça importa o próprio CSS:** o componente importa `styles/componentes/x.css`, e a página, `styles/paginas/x.css`. Ajuste de um componente numa página só vai no CSS da página.
- **Links internos:** sempre `link('pagina')`, de `src/utils/link.ts`. O site fica na subpasta `/studios-pmarinho/`, então `href="/pagina"` funciona no `npm run dev` e quebra no ar.
- **Fotos:** sempre pelos componentes `Foto` ou `FotoAmpliavel`, com o arquivo em `src/assets/fotos/`. Uma `<img>` direta baixa a foto inteira no celular.
- **Vídeos de fundo:** sempre pelo `VideoFundo`, que só carrega o vídeo quando ele aparece na tela. Vídeo é o que mais pesa no site, não foto.
- **Enviar para a `main` publica o site na hora.** Não há etapa de revisão.

## Imports

Use `@/` para `src/`: `import Foto from '@/components/midia/Foto.astro'`.

## Medidas

`--u` (em `src/styles/geral/variaveis.css`) equivale a 1px do layout original: base de 1440px no computador e de 390px no celular (até 750px). Por isso os tamanhos aparecem como `calc(80*var(--u))`. Mantenha esse padrão nos elementos que acompanham a largura da tela.

O **Full HD (1920px) é a referência no computador**. Nos outros monitores:

- **Acima de 1920px**, a página inteira é ampliada por igual (`zoom` no `<html>`, com `--escala` calculada em `Base.astro`). Por isso, nunca use `100vw`, `100vh` ou `100dvh` direto: use `var(--tela-larga)`, `var(--tela-alta)` ou divida por `var(--escala, 1)`.
- **De 1001 a 1919px**, o que deve manter a proporção do Full HD usa `--p` (1px em Full HD), com um piso legível: `max(15px, calc(17*var(--p)))`. Já é assim no cabeçalho, na Home, nos Microprogramas, na seção de talento e no formulário.

## Decisões e motivos

- **Astro fixo na 7.3.8:** a 7.5 exige Node 22.23, e o computador de desenvolvimento tem o 22.20. Atualize o Node primeiro, depois o Astro. Isso também resolve os alertas do `npm audit`, que são de ferramentas de montagem.
- **Fontes:** TeX Gyre Heros e Inter Tight substituem a Helvetica, que é paga e estava licenciada só para o Wix. Não copie as fontes do Wix.
- **Vídeos em `public/`:** o Astro não processa vídeo. A versão `nome-480.mp4`, para celular, é opcional e detectada sozinha.
- **Vídeos dos eventos no Vimeo:** estão na conta da Agência HGM. Se ela apagar, somem do site. A página mostra só a capa (`src/assets/capas/vimeo/ID.webp`) e carrega o player no toque.
- **Player do Vimeo pequeno no canto:** é defeito do simulador de celular do Chrome (F12) com iframes. Num aparelho de verdade ocupa a caixa toda.
- **`originais/`:** mídia do Wix na qualidade máxima, só no computador de desenvolvimento. Não versionar: há arquivos acima do limite de 100 MB do GitHub.
- **Integração `sem-fotos-sobrando`** (`astro.config.mjs`): remove da versão final as fotos-base que nenhuma página cita.

## Busca e acessibilidade

- **O site pede ao Google para não ser listado** (`listarNoGoogle`, em `src/dados/site.ts`). Só mude para `true` no lançamento, com o conteúdo de exemplo fora. Páginas em `paginasForaDaBusca` nunca são listadas.
- **Contraste:** `--cinza` é o tom mais escuro que ainda passa sobre preto e sobre branco (4,5:1). Não escureça.
- **Texto:** nada abaixo de 12px. Tamanho que acompanha a tela leva um piso: `max(13px, calc(20*var(--u)))`.
- **Página Tecnologia:** não mexer nem remover por enquanto. Decisão do estúdio.

## Antes de enviar

1. `npm run check` e `npm run build`, sem erros.
2. `npm run preview` e conferir as páginas alteradas em 2560px, 1920px, 1366px e 390px de largura. Mudança em `Base.astro`, `styles/geral/`, `titulos.css` ou `botoes.css` afeta todas as páginas.
3. Depois de publicar, abrir a página no endereço real: erro de subpasta só aparece lá.

## Conteúdo ainda falso

Não trate como verdade nem reaproveite em textos novos. Ao substituir um item, apague a linha.

- Rodapé: e-mail, telefone e endereço (`src/dados/site.ts`).
- Formulário: sem destino, não envia (`destinoFormulario`, no mesmo arquivo).
- Sobre nós e Tecnologia: textos e fotos da empresa fictícia "Volaso".
- Políticas de cookies e de privacidade: texto-modelo do Wix.
- Campanhas: fotos da Cazinha Bistrô.
- Social Midia: em Microprogramas (`src/dados/microprogramas.ts`), são reais só os nomes e números dos três primeiros; o "Programa 4" e todos os textos, fotos e vídeos são exemplos.
- Social Midia: o quadro de fundo branco usa os fundos da Capriata (`fundo-capriata-*`) com celulares e números da Nina Doces. Faltam os da Capriata.
- Social Midia: no painel de `Crescimento.astro`, "77 mil" foi calculado (7 mil + 1.002%), falta o estúdio confirmar. Os outros valores são reais, dos textos e prints da página.
- Projetos: três dos quatro itens.
