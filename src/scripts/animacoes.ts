import { todos } from './util';

/** Elementos com a classe .surgir aparecem quando entram na tela. */
const observador = new IntersectionObserver((itens) => itens.forEach((i) => {
  if (!i.isIntersecting) return;
  i.target.classList.add('visivel');
  observador.unobserve(i.target);
}), { threshold: 0.1 });
todos('.surgir').forEach((el) => observador.observe(el));
