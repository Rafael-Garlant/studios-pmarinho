const form = document.querySelector<HTMLFormElement>('.formulario')!;
const aviso = form.querySelector<HTMLElement>('.aviso')!;

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const { destino } = form.dataset;
  if (!destino) {
    aviso.textContent = 'O envio ainda não está configurado neste site.';
    return;
  }
  aviso.textContent = 'Enviando...';
  try {
    const resposta = await fetch(destino, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!resposta.ok) throw new Error(String(resposta.status));
    form.reset();
    aviso.textContent = 'Mensagem enviada. Obrigado!';
  } catch {
    aviso.textContent = 'Não foi possível enviar. Tente de novo em instantes.';
  }
});
