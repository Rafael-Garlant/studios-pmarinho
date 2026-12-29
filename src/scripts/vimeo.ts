import { todos } from './util';

/** Abre o player do Vimeo sobre a capa no primeiro toque. A capa continua atrás, para não
 *  aparecer uma caixa vazia enquanto o player carrega. Sem JavaScript, o link abre o Vimeo. */
todos('[data-vimeo]').forEach((capa) => capa.addEventListener('click', (e) => {
  e.preventDefault();
  const player = document.createElement('iframe');
  player.src = `${capa.dataset.vimeo}&autoplay=1`;
  player.title = capa.dataset.titulo!;
  player.allow = 'autoplay; fullscreen; picture-in-picture';
  player.allowFullscreen = true;
  capa.inert = true;
  capa.after(player);
  player.focus();
}, { once: true }));
