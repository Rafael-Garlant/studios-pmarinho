/** Cartões de "Microprogramas" e o conteúdo da janela que abre em cada um.
 *  ATENÇÃO: são reais os nomes e os números. Todos os textos, fotos e vídeos são exemplos, para trocar. */
const exemplo = {
  foto: 'social/microprograma',
  video: 'microprogramas/exemplo',
  categoria: 'Microprograma',
  subtitulo: 'Resumo do projeto em uma linha',
  resultados: ['Primeiro resultado do projeto', 'Segundo resultado do projeto', 'Terceiro resultado do projeto', 'Quarto resultado do projeto'],
  problema: 'Texto de exemplo. Aqui entra a situação da marca antes do projeto e o que ela precisava resolver.',
  solucao: 'Texto de exemplo. Aqui entra o que o Studios P.Marinho criou e como isso resolveu o problema.',
};

/** `episodios` aparece no cartão; `metricas`, dentro da janela. Sem métricas, a janela repete os episódios. */
interface Programa { id: string; nome: string; episodios: string; metricas?: { rotulo: string; valor: string }[] }

const metricas = (visualizacoes: string, curtidas: string, comentarios: string) => [
  { rotulo: 'Visualizações', valor: visualizacoes },
  { rotulo: 'Curtidas', valor: curtidas },
  { rotulo: 'Comentários', valor: comentarios },
];

const programas: Programa[] = [
  { id: 'nina-no-bairro', nome: 'Nina no Bairro', episodios: '22', metricas: metricas('656.300', '13.044', '641') },
  { id: 'atendimento', nome: 'Atendimento', episodios: '+133' },
  { id: 'corta-comigo', nome: 'Corta Comigo', episodios: '+19' },
  { id: 'bastidores-de-feira', nome: 'Bastidores de Feira', episodios: '3', metricas: metricas('117.700', '2.322', '92') },
  { id: 'bastidores-de-producao', nome: 'Bastidores de Produção', episodios: '3', metricas: metricas('85.700', '2.745', '86') },
];

export const microprogramas = programas.map((p) => ({ ...exemplo, ...p }));
