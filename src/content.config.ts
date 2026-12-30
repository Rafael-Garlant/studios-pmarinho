import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Se um arquivo de conteúdo tiver um campo errado, o site avisa em vez de publicar quebrado. */
const faixa = z.object({
  video: z.string().optional(),
  foto: z.string().optional(),
  descricao: z.string(),
  logo: z.string().optional(),
  altura: z.number().optional(),
});

const eventos = defineCollection({
  loader: glob({ base: 'src/content/eventos', pattern: '*.md' }),
  schema: z.object({
    ordem: z.number(),
    titulo: z.string(),
    ano: z.number(),
    faixa,
    vimeo: z.object({ id: z.number(), codigo: z.string(), deitado: z.boolean().optional() }).optional(),
    storys: z.array(z.object({ video: z.string(), descricao: z.string() })).optional(),
    alcance: z.array(z.object({ valor: z.string(), rotulo: z.string() })).max(3).optional(),
    /** Altura visível das fotos antes do "ver mais" */
    altura: z.number().optional(),
    alturaCelular: z.number().optional(),
  }),
});

const texto = { titulo: z.string(), texto: z.string(), fotos: z.string() };
const campanhas = defineCollection({
  loader: glob({ base: 'src/content/campanhas', pattern: '*.yaml' }),
  schema: z.object({
    ordem: z.number(),
    titulo: z.string(),
    sobretitulo: z.string().optional(),
    /** Descrição abaixo do título */
    texto: z.string().optional(),
    /** Nome do cliente para a descrição das fotos, quando o título é uma frase */
    nome: z.string().optional(),
    semTitulo: z.boolean().optional(),
    faixa: faixa.optional(),
    blocos: z.array(z.discriminatedUnion('tipo', [
      z.object({ tipo: z.literal('fotos'), titulo: z.string().optional(), fotos: z.string(), modelo: z.enum(['branding', 'vitrine']) }),
      z.object({ tipo: z.literal('ensaio'), ...texto, modelo: z.enum(['quarteto', 'duplo']) }),
      z.object({ tipo: z.literal('artes'), ...texto, modelo: z.enum(['artes-tres', 'artes-duas']) }),
      z.object({ tipo: z.literal('prato'), ...texto }),
      z.object({ tipo: z.literal('galeria'), titulo: z.string().optional(), fotos: z.string(), altura: z.number(), alturaCelular: z.number() }),
    ])),
  }),
});

export const collections = { eventos, campanhas };
