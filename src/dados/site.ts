/** Dados que aparecem em várias páginas. Mude aqui e o site todo acompanha. */

export const nome = 'Studios P.Marinho';

/** Menu do topo, do celular e do rodapé. */
export const menu = [
  { texto: 'Início', pagina: '' },
  { texto: 'TopCreator', pagina: 'topcreator' },
  { texto: 'Cobertura de Eventos', pagina: 'cobertura-de-eventos' },
  { texto: 'Social Midia', pagina: 'social-midia' },
  { texto: 'Campanhas', pagina: 'campanhas' },
  { texto: 'Sobre nós', pagina: 'sobre' },
];

/** ATENÇÃO: dados de exemplo que já estavam no Wix. Trocar pelos reais. */
export const contato = {
  email: 'info@nomedosite.com',
  telefone: '(11) 3456-7890',
  telefoneLink: '+551134567890',
  endereco: ['Rua Prates, 194 - Bom Retiro', 'São Paulo - SP, 01121-000, Brasil'],
};

/** Google. Enquanto for false, o site abre normalmente, mas pede para não aparecer na busca.
 *  Mudar para true no lançamento, quando o conteúdo de exemplo tiver saído. */
export const listarNoGoogle = false;

/** Páginas que existem, mas nunca devem aparecer na busca nem no mapa do site. */
export const paginasForaDaBusca = ['tecnologia', 'projetos', 'portfolio-nina', '404'];

/** URL do serviço que recebe o formulário (Formspree, Web3Forms...). Vazio = envio desligado. */
export const destinoFormulario = '';

export const agencia = {
  nome: 'Agência HGM',
  site: 'http://www.hgmdesign.com.br',
  instagram: 'https://www.instagram.com/agenciahgm/',
};

export const descricaoServicos =
  'Produção audiovisual estratégica para grandes eventos, marcas e organizações: shows, imersões, transmissões ao vivo, eventos corporativos, ações públicas, eventos esportivos e grandes produções.';
