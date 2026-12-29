import { todos } from './util';

todos('[data-mais]').forEach((botao) => botao.addEventListener('click', () => {
  document.getElementById(botao.dataset.mais!)?.classList.add('aberto');
  botao.parentElement?.remove();
}));
