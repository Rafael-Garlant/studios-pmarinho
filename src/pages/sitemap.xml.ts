import type { APIRoute } from 'astro';
import { paginasForaDaBusca } from '@/dados/site';
import { link } from '@/utils/link';

/** Mapa do site para os buscadores. Páginas novas entram sozinhas. */
const paginas = Object.keys(import.meta.glob('./*.astro'))
  .map((arquivo) => arquivo.replace('./', '').replace('.astro', ''))
  .filter((pagina) => !paginasForaDaBusca.includes(pagina))
  .map((pagina) => (pagina === 'index' ? '' : pagina));

export const GET: APIRoute = ({ site }) => {
  const urls = paginas.map((p) => `  <url><loc>${new URL(link(p), site ?? 'http://localhost:4321').href}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
