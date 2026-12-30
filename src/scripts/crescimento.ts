import { calmo, todos } from './util';

const DURACAO = 2200; // a mesma de --carga, em crescimento.css

/** Conta de 0 até o valor, desacelerando no fim. */
function contar(el: HTMLElement) {
  const alvo = Number(el.dataset.contar);
  const casas = Number(el.dataset.casas ?? 0);
  // 'always': sem isso o português não põe ponto em números de quatro dígitos
  const formato = { useGrouping: 'always', minimumFractionDigits: casas, maximumFractionDigits: casas } as Intl.NumberFormatOptions;
  let inicio: number | undefined;
  const passo = (agora: number) => {
    inicio ??= agora;
    const parte = Math.min(1, (agora - inicio) / DURACAO);
    el.textContent = (alvo * (1 - (1 - parte) ** 3)).toLocaleString('pt-BR', formato);
    if (parte < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

/** Cada painel começa sozinho: no celular eles ficam um embaixo do outro. */
const observador = new IntersectionObserver((itens) => itens.forEach((i) => {
  if (!i.isIntersecting) return;
  observador.unobserve(i.target);
  i.target.classList.add('visivel');
  if (!calmo) todos('[data-contar]', i.target).forEach(contar);
}), { threshold: 0.4 });
todos('.crescimento .painel').forEach((el) => observador.observe(el));
