/** Cartões de "Microprogramas" e o conteúdo da janela que abre em cada um.
 *  ATENÇÃO: são reais os nomes e números dos três primeiros. O "Programa 4" e todos os textos, fotos
 *  e vídeos são exemplos, para trocar. O primeiro número é o que ganha destaque. */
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
  { ...exemplo, id: 'nina-no-bairro', nome: 'Nina no Bairro', numeros: [{ rotulo: 'Visualizações', valor: '656.300' }, { rotulo: 'Episódios', valor: '22' }] },
  { ...exemplo, id: 'atendimento', nome: 'Atendimento', numeros: [{ rotulo: 'Episódios', valor: '+133' }] },
  { ...exemplo, id: 'corta-comigo', nome: 'Corta Comigo', numeros: [{ rotulo: 'Episódios', valor: '+19' }] },
  { ...exemplo, id: 'programa-4', nome: 'Programa 4', numeros: [{ rotulo: 'Visualizações', valor: '000' }] },
];
