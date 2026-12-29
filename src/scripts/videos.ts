import { calmo, todos } from './util';

/** Vídeos de fundo: só carregam e tocam quando estão na tela.
 *  No modo de economia de dados do aparelho, fica só a imagem de capa. */
const economizar = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
const observador = new IntersectionObserver((itens) => itens.forEach(({ isIntersecting, target }) => {
  const video = target as HTMLVideoElement;
  if (isIntersecting) video.play().catch(() => {}); else video.pause();
}), { threshold: 0.1 });
if (!calmo && !economizar) todos('video.fundo').forEach((v) => observador.observe(v));

/** Botão de som dos storys */
todos('.som').forEach((botao) => botao.addEventListener('click', () => {
  const video = botao.parentElement!.querySelector('video')!;
  video.muted = !video.muted;
  botao.setAttribute('aria-pressed', String(!video.muted));
  if (!video.muted) video.play();
}));
