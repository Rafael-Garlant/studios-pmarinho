/** Marca a página como rolada: o cabeçalho é preto no topo e transparente depois. */
const marcar = () => document.documentElement.classList.toggle('rolou', scrollY > 10);
marcar();
addEventListener('scroll', marcar, { passive: true });
