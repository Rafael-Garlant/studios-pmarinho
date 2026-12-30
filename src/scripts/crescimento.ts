import { calmo, todos } from './util';

const DURACAO = 1800;

/** Conta de 0 até o valor, desacelerando no fim. */
function contar(el: HTMLElement) {
  const alvo = Number(el.dataset.contar);
  let inicio: number | undefined;
  const passo = (agora: number) => {
    inicio ??= agora;
    const parte = Math.min(1, (agora - inicio) / DURACAO);
    // 'always': sem isso o português não põe ponto em números de quatro dígitos
    el.textContent = Math.round(alvo * (1 - (1 - parte) ** 3)).toLocaleString('pt-BR', { useGrouping: 'always' } as Intl.NumberFormatOptions);
    if (parte < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

const observador = new IntersectionObserver((itens) => itens.forEach((i) => {
  if (!i.isIntersecting) return;
  observador.unobserve(i.target);
  i.target.classList.add('visivel');
  if (!calmo) todos('[data-contar]', i.target).forEach(contar);
}), { threshold: 0.35 });
todos('.crescimento').forEach((el) => observador.observe(el));
