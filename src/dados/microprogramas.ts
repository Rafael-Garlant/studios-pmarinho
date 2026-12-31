/** Cartões de "Microprogramas" e o conteúdo da janela que abre em cada um.
 *  O cartão mostra nome e episódios. A janela mostra visualizações, episódios e a média, calculada aqui.
 *  ATENÇÃO: a foto e o vídeo ainda são exemplos, os mesmos em todos, para trocar. */
const exemplo = {
  foto: 'social/microprograma',
  video: 'microprogramas/exemplo',
  categoria: 'Microprograma',
};

const programas = [
  {
    id: 'nina-no-bairro',
    nome: 'Nina no Bairro',
    episodios: 22,
    visualizacoes: 656_300,
    resumo: 'Feira itinerante transformada em termômetro de intenção de compra por bairro.',
    resultados: [
      '13.044 curtidas e 641 comentários (média de 29,1 comentários por episódio)',
      'Picos virais entre 42,0K e 63,4K views',
      'Comentários de moradores pedindo presença local da marca',
    ],
    problema: 'Divulgação geográfica genérica não ativava senso de urgência nos bairros.',
    solucao: 'Narrativa de chegada e chamada territorial que converte curiosidade em presença física na feira.',
  },
  {
    id: 'atendimento',
    nome: 'Atendimento',
    episodios: 133,
    visualizacoes: 25_055_400,
    resumo: 'O motor de escala e prova social do balcão ao vivo.',
    resultados: [
      '1.157.624 curtidas e 15.437 comentários',
      'Top 3 melhores episódios somam 14,33M de views (pico de 12,7M)',
      'Alta repetição de formato acelera descoberta de marca',
    ],
    problema: 'Volume alto de entregas sem roteiro seriado dilui a identidade da marca no feed.',
    solucao: 'Ritmo de episódio com enquadramento de desejo e legenda contextualizada, transformando atendimento em série.',
  },
  {
    id: 'corta-comigo',
    nome: 'Corta Comigo',
    episodios: 19,
    visualizacoes: 594_300,
    resumo: 'Degustação e corte de até 5 sabores com foco em retenção sensorial.',
    resultados: [
      '17.933 curtidas (maior média por episódio entre as séries de nicho: 944) e 354 comentários',
      'Top 3 com até 68,1K views',
    ],
    problema: 'Cardápio extenso dificultava a escolha rápida de quem via o vídeo pela primeira vez.',
    solucao: 'Curadoria visual por recorte de sabores que educa o olhar e estimula desejo imediato.',
  },
  {
    id: 'bastidores-de-feira',
    nome: 'Bastidores de Feira',
    episodios: 3,
    visualizacoes: 117_700,
    resumo: 'Do deslocamento da equipe até o ponto: proximidade e bastidor real.',
    resultados: [
      '2.322 curtidas e 92 comentários (maior média de comentários por episódio entre as séries de nicho: 30,7)',
      'Top 3 com picos entre 33,1K e 43,9K views',
    ],
    problema: 'Marca percebida apenas pelo produto final perde conexão humana com o público local.',
    solucao: 'Bastidor curto de preparação e deslocamento que humaniza a operação sem perder estética.',
  },
  {
    id: 'bastidores-de-producao',
    nome: 'Bastidores de Produção',
    episodios: 3,
    visualizacoes: 85_700,
    resumo: 'Cozinha e preparo como reforço de craft, capricho e autoridade.',
    resultados: [
      '2.745 curtidas (média de 915 por episódio) e 86 comentários',
      'Top 3 entre 19,6K e 45,8K views',
    ],
    problema: 'Conteúdo promocional não sustentava percepção de qualidade artesanal.',
    solucao: 'Direção visual focada em textura e processo, elevando o repertório de branding antes da compra.',
  },
];

// 'always': sem isso o português não põe ponto em números de quatro dígitos
const br = (n: number) => Math.round(n).toLocaleString('pt-BR', { useGrouping: 'always' } as Intl.NumberFormatOptions);

export const microprogramas = programas.map((p) => ({
  ...exemplo,
  ...p,
  metricas: [
    { valor: br(p.visualizacoes), rotulo: 'Visualizações' },
    { valor: br(p.episodios), rotulo: 'Episódios' },
    { valor: br(p.visualizacoes / p.episodios), rotulo: 'Média de visualizações por episódio' },
  ],
}));
