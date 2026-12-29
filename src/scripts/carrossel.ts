import { calmo, todos } from './util';

todos('.carrossel').forEach((carrossel) => {
  const trilho = carrossel.querySelector<HTMLElement>('.trilho')!;
  const anterior = carrossel.querySelector<HTMLElement>('.anterior')!;
  const proxima = carrossel.querySelector<HTMLElement>('.proxima')!;
  const itens = trilho.children as HTMLCollectionOf<HTMLElement>;

  const fim = () => trilho.scrollWidth - trilho.clientWidth - 2;
  const atualizarSetas = () => {
    anterior.hidden = trilho.scrollLeft < 2;
    proxima.hidden = trilho.scrollLeft >= fim();
  };
  const andar = (direcao: number) => trilho.scrollBy({
    left: direcao * (itens[1].offsetLeft - itens[0].offsetLeft),
    behavior: calmo ? 'auto' : 'smooth',
  });

  anterior.addEventListener('click', () => andar(-1));
  proxima.addEventListener('click', () => andar(1));
  trilho.addEventListener('scroll', atualizarSetas, { passive: true });

  let sentido = Number(carrossel.dataset.auto ?? 0);
  if (sentido < 0) trilho.scrollLeft = trilho.scrollWidth;
  atualizarSetas();

  if (sentido && !calmo) setInterval(() => {
    if (carrossel.matches(':hover, :focus-within') || document.hidden) return;
    if (sentido > 0 && trilho.scrollLeft >= fim()) sentido = -1;
    else if (sentido < 0 && trilho.scrollLeft < 2) sentido = 1;
    andar(sentido);
  }, 3500);
});
