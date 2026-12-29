const menu = document.querySelector<HTMLElement>('.menu-lateral')!;
const abrir = document.querySelector<HTMLElement>('.abrir-menu')!;

function alternar(aberto: boolean) {
  menu.classList.toggle('aberto', aberto);
  abrir.setAttribute('aria-expanded', String(aberto));
  document.body.classList.toggle('travado', aberto);
  (aberto ? menu.querySelector('button')! : abrir).focus();
}

abrir.addEventListener('click', () => alternar(true));
menu.addEventListener('click', (e) => {
  if (e.target === menu || (e.target as Element).closest('button')) alternar(false);
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('aberto')) alternar(false);
});
