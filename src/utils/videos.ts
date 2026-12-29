import { existsSync, readdirSync } from 'node:fs';

/** A versão menor (nome-480.mp4) é opcional; se existir, é usada no celular. */
export const temVersaoCelular = (video: string) => existsSync(`public/video/${video}-480.mp4`);

/** Trecho curto e sem som (nome-previa.mp4), opcional: toca sozinho nos storys no lugar do vídeo completo. */
export const temPrevia = (video: string) => existsSync(`public/video/${video}-previa.mp4`);

/** Vídeos de uma pasta de public/video, em ordem. Devolve "pasta/01", "pasta/02"... */
export const videosDaPasta = (nome: string) =>
  readdirSync(`public/video/${nome}`)
    .filter((f) => f.endsWith('.mp4') && !f.endsWith('-480.mp4'))
    .sort((a, b) => a.localeCompare(b, 'pt-BR', { numeric: true }))
    .map((f) => `${nome}/${f.replace('.mp4', '')}`);
