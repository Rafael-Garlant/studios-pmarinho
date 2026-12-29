import { calmo, todos } from './util';

/** Vídeos de fundo: só baixam e tocam quando estão na tela.
 *  A espera evita baixar os vídeos por onde a pessoa só passou rolando.
 *  No modo de economia de dados do aparelho, fica só a imagem de capa. */
const ESPERA = 300;
const economizar = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
const esperas = new Map<Element, number>();

const observador = new IntersectionObserver((itens) => itens.forEach(({ isIntersecting, target }) => {
  const video = target as HTMLVideoElement;
  clearTimeout(esperas.get(video));
  if (isIntersecting) esperas.set(video, window.setTimeout(() => video.play().catch(() => {}), ESPERA));
  else video.pause();
}), { threshold: 0.1 });
if (!calmo && !economizar) todos('video.fundo').forEach((v) => observador.observe(v));

/** Botão de som dos storys. Na primeira vez, troca o trecho curto pelo vídeo completo, desde o começo. */
todos('.som').forEach((botao) => botao.addEventListener('click', () => {
  const video = botao.parentElement!.querySelector('video')!;
  const { completo, completoCelular } = botao.dataset;
  if (completo) {
    video.src = matchMedia('(max-width:750px)').matches ? completoCelular! : completo;
    delete botao.dataset.completo;
  }
  video.muted = !video.muted;
  botao.setAttribute('aria-pressed', String(!video.muted));
  if (!video.muted) video.play().catch(() => {});
}));
