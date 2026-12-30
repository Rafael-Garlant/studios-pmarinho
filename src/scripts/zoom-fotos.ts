import { todos } from './util';

/** Fotos dentro de .com-zoom: entram ampliadas e voltam ao normal quando aparecem.
 *  Repete sempre que a foto sai e volta para a tela. */
const observador = new IntersectionObserver((itens) => itens.forEach((i) => {
  i.target.classList.toggle('na-tela', i.isIntersecting);
}), { threshold: 0.2 });
todos('.com-zoom button').forEach((el) => observador.observe(el));
