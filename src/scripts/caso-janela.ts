import { calmo, todos } from './util';

/** Abre a janela do microprograma. O vídeo só baixa e toca com ela aberta. */
todos('[data-caso]').forEach((botao) => {
  const janela = document.getElementById(botao.dataset.caso!) as HTMLDialogElement;
  const video = janela.querySelector('video')!;
  botao.addEventListener('click', () => {
    janela.showModal();
    document.body.classList.add('travado');
    if (!calmo) video.play().catch(() => {});
  });
  janela.addEventListener('click', (e) => {
    if (e.target === janela || (e.target as Element).closest('.fechar')) janela.close();
  });
  janela.addEventListener('close', () => {
    video.pause();
    document.body.classList.remove('travado');
  });
});
