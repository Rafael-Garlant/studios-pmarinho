import { todos } from './util';

/** Abre em tela cheia qualquer botão com data-foto ou data-video.
 *  As setas navegam entre os itens da mesma galeria (data-galeria). */
const SELETOR = '[data-foto],[data-video]';
const itens = todos(SELETOR);

if (itens.length) {
  const janela = document.createElement('dialog');
  janela.className = 'ampliar';
  janela.setAttribute('aria-label', 'Mídia ampliada');
  janela.innerHTML = `
    <div class="conteudo"></div>
    <button class="seta anterior" aria-label="Anterior"></button>
    <button class="seta proxima" aria-label="Próxima"></button>
    <button class="fechar" aria-label="Fechar">×</button>`;
  document.body.append(janela);

  const conteudo = janela.querySelector<HTMLElement>('.conteudo')!;
  const [anterior, proxima] = todos('.seta', janela);
  let grupo: HTMLElement[] = [];
  let atual = 0;

  const mostrar = (i: number) => {
    atual = (i + grupo.length) % grupo.length;
    const { foto, video } = grupo[atual].dataset;
    if (video) {
      const el = document.createElement('video');
      Object.assign(el, { src: video, controls: true, autoplay: true, playsInline: true });
      conteudo.replaceChildren(el);
    } else {
      const el = document.createElement('img');
      Object.assign(el, { src: foto, alt: grupo[atual].querySelector('img')?.alt ?? '' });
      conteudo.replaceChildren(el);
    }
  };

  anterior.addEventListener('click', () => mostrar(atual - 1));
  proxima.addEventListener('click', () => mostrar(atual + 1));
  janela.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') mostrar(atual - 1);
    if (e.key === 'ArrowRight') mostrar(atual + 1);
  });
  janela.addEventListener('click', (e) => {
    const alvo = e.target as Element;
    if (alvo === janela || alvo === conteudo || alvo.closest('.fechar')) janela.close();
  });
  janela.addEventListener('close', () => {
    conteudo.replaceChildren();
    document.body.classList.remove('travado');
  });

  itens.forEach((botao) => botao.addEventListener('click', () => {
    // nos murais, as colunas embaralham o HTML: a ordem certa está em data-ordem
    grupo = todos(SELETOR, botao.closest('[data-galeria]') ?? botao.parentElement!)
      .sort((a, b) => Number(a.dataset.ordem ?? 0) - Number(b.dataset.ordem ?? 0));
    anterior.hidden = proxima.hidden = grupo.length < 2;
    mostrar(grupo.indexOf(botao));
    janela.showModal();
    document.body.classList.add('travado');
  }));
}
