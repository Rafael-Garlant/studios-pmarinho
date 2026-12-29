export const todos = <T extends HTMLElement = HTMLElement>(seletor: string, em: ParentNode = document) =>
  [...em.querySelectorAll<T>(seletor)];

/** A pessoa pediu menos animação nas configurações do aparelho. */
export const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
