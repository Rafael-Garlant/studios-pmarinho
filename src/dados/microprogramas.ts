/** Cartões de "Microprogramas" e o conteúdo da janela que abre em cada um.
 *  ATENÇÃO: só "Nina no Bairro" e "+120 episódios" são reais. O resto é exemplo, para trocar. */
const exemplo = {
  foto: 'social/microprograma',
  video: 'microprogramas/exemplo',
  categoria: 'Microprograma',
  subtitulo: 'Resumo do projeto em uma linha',
  resultados: ['Primeiro resultado do projeto', 'Segundo resultado do projeto', 'Terceiro resultado do projeto', 'Quarto resultado do projeto'],
  problema: 'Texto de exemplo. Aqui entra a situação da marca antes do projeto e o que ela precisava resolver.',
  solucao: 'Texto de exemplo. Aqui entra o que o Studios P.Marinho criou e como isso resolveu o problema.',
};

export const microprogramas = [
  { ...exemplo, id: 'nina-no-bairro', nome: 'Nina no Bairro', numero: '+120', rotulo: 'Episódios' },
  { ...exemplo, id: 'programa-2', nome: 'Programa 2', numero: '000', rotulo: 'Visualizações' },
  { ...exemplo, id: 'programa-3', nome: 'Programa 3', numero: '000', rotulo: 'Visualizações' },
  { ...exemplo, id: 'programa-4', nome: 'Programa 4', numero: '000', rotulo: 'Visualizações' },
];
