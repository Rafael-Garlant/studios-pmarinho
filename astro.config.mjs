import { readdir, readFile, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

/** O Astro copia as fotos-base para a versão publicada mesmo quando só os tamanhos
 *  menores são usados. Isto apaga as que nenhuma página cita (cerca de 60 MB). */
const semFotosSobrando = {
  name: 'sem-fotos-sobrando',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      const pasta = fileURLToPath(dir);
      const arquivos = await readdir(pasta, { recursive: true });
      const textos = await Promise.all(
        arquivos.filter((a) => /\.(html|css|js)$/.test(a)).map((a) => readFile(pasta + a, 'utf8')),
      );
      const tudo = textos.join('\n');
      const nome = (a) => a.split(/[\\/]/).pop();
      const sobrando = arquivos.filter((a) => /^_astro[\\/].*\.(webp|jpe?g|png|avif)$/.test(a) && !tudo.includes(nome(a)));
      await Promise.all(sobrando.map((a) => rm(pasta + a)));
      logger.info(`${sobrando.length} fotos sem uso removidas`);
    },
  },
};

// O endereço final (site e base) é informado pelo GitHub na hora de publicar:
// veja .github/workflows/publicar.yml. Aqui não precisa mudar nada.
export default defineConfig({
  build: { format: 'file' },
  cacheDir: './.cache',
  devToolbar: { enabled: false },
  integrations: [semFotosSobrando],
});
