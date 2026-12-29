import { todos } from './util';

todos('[data-mais]').forEach((botao) => {
  const alvo = document.getElementById(botao.dataset.mais!);
  if (!alvo) return;
  const abrir = () => {
    alvo.classList.add('aberto');
    botao.parentElement?.remove();
  };
  botao.addEventListener('click', abrir);
  // cabe tudo sem recolher: o botão não tem função
  if (alvo.scrollHeight <= alvo.clientHeight + 4) abrir();
});
