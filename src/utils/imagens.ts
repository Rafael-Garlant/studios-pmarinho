import type { ImageMetadata } from 'astro';

const arquivos = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/{fotos,capas}/**/*.{webp,jpg,jpeg,png,avif}',
  { eager: true },
);

/** Caminho sem "/src/assets/" e sem extensão → imagem */
const imagens = new Map(
  Object.entries(arquivos)
    .map(([caminho, m]) => [caminho.replace('/src/assets/', '').replace(/\.\w+$/, ''), m.default] as const)
    .sort(([a], [b]) => a.localeCompare(b, 'pt-BR', { numeric: true })),
);

/** Uma foto. Ex.: foto('home/card-eventos') */
export function foto(caminho: string, raiz: 'fotos' | 'capas' = 'fotos') {
  const imagem = imagens.get(`${raiz}/${caminho}`);
  if (!imagem) throw new Error(`Imagem não encontrada: src/assets/${raiz}/${caminho}`);
  return imagem;
}

/** Capa de um vídeo, se existir. */
export const capa = (video: string) => imagens.get(`capas/${video}`);

/** Todas as fotos de uma pasta, em ordem alfabética/numérica. */
export function pasta(caminho: string) {
  const inicio = `fotos/${caminho}/`;
  return [...imagens]
    .filter(([c]) => c.startsWith(inicio) && !c.slice(inicio.length).includes('/'))
    .map(([, imagem]) => imagem);
}
