/** Endereço de uma página ou arquivo de public/, respeitando a pasta onde o site está publicado. */
export const link = (caminho = '') =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${caminho}`;
