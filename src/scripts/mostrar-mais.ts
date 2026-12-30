import { todos } from './util';

todos('[data-mais]').forEach((botao) => {
  const alvo = document.getElementById(botao.dataset.mais!);
  if (!alvo) return;
  // cabe tudo sem recolher: o botão não tem função
  if (alvo.scrollHeight <= alvo.clientHeight + 4) {
    alvo.classList.add('aberto');
    botao.parentElement?.remove();
    return;
  }

  const textoMais = botao.textContent;
  const textoMenos = botao.dataset.menos;
  if (textoMenos) botao.setAttribute('aria-expanded', 'false');

  botao.addEventListener('click', () => {
    const antes = botao.getBoundingClientRect().top;
    const aberto = alvo.classList.toggle('aberto');
    if (!textoMenos) {
      botao.parentElement?.remove();
      return;
    }
    botao.textContent = aberto ? textoMenos : textoMais;
    botao.setAttribute('aria-expanded', String(aberto));
    // ao recolher, a página encurta: rola junto para o botão ficar no mesmo lugar da tela
    if (!aberto) scrollBy({ top: botao.getBoundingClientRect().top - antes, behavior: 'instant' });
  });
});
