import { todos } from './util';

/** Elementos com a classe .surgir aparecem quando entram na tela. */
const observador = new IntersectionObserver((itens) => itens.forEach((i) => {
  if (!i.isIntersecting) return;
  i.target.classList.add('visivel');
  observador.unobserve(i.target);
}), { threshold: 0.1 });
todos('.surgir').forEach((el) => observador.observe(el));

/** Fotos do mural: menores enquanto estão no pé da tela, crescem ao subir e encolhem ao voltar.
 *  A margem de cima enorme mantém no tamanho normal as que já passaram. */
const zoom = new IntersectionObserver((itens) => itens.forEach((i) => {
  i.target.classList.toggle('perto', i.isIntersecting);
}), { rootMargin: '99999px 0px -28% 0px' });
todos('.mural button').forEach((el) => zoom.observe(el));
