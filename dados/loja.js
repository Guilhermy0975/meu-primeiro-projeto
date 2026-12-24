/*
  DADOS DA LOJA: tudo que muda no dia a dia fica aqui.
  Mude o texto entre aspas, salve e envie ao GitHub. As páginas se atualizam sozinhas.

  Este arquivo é público. Não coloque senha, chave ou link direto de ZIP pago.
*/
const LOJA = {
  whatsapp: '5598984699461',
  canal: 'https://whatsapp.com/channel/0029Vb9H5brHltY3ySomLd0R',
  suporte: '7 dias',
  entrega: '24 horas'
};

/* PREÇOS: único lugar. Use null para mostrar "Sob consulta". */
const PRECOS = {
  basePronta: 'R$ 60',
  aluguel: 'R$ 35',
  combo: null,
  personalizado: null,
  manutencao: null,
  // preço próprio de um bot (null = usa o da base pronta)
  'atomic-maga': null,
  majestade: null,
  treze: null
};

/* BOTS: para criar um novo, copie um bloco { ... } e troque os dados. O id vira o endereço da página. */
const PRODUTOS = [
  {
    id: 'atomic-maga', nome: 'Atomic Maga', artigo: 'a', novo: true, cor: '#7FA2FF',
    arte: 'arquivos/v-maga.webp', arteAlt: 'Atomic Maga com chapéu de bruxa, capa e um cajado com um átomo na ponta',
    versao: '1.0', arquivo: 'atomic-maga.zip',
    resumo: 'Chapéu, cajado e grimório. Chama todo mundo de aprendiz.',
    descricao: 'A Atomic em versão feiticeira. Ela carrega chapéu, cajado e grimório, chama todo mundo do grupo de aprendiz e tem 16 comandos de magia.',
    destaques: ['16 comandos de magia', 'Tarô, runa e profecia', 'Duelo mágico'],
    funcoes: ['Feitiço', 'Poção', 'Profecia', 'Tarô', 'Runa', 'Duelo mágico', 'Varinha', 'Casa da escola de magia'],
    compatibilidade: 'Termux ou VPS', requisitos: ['Node 22 ou superior', 'Android com Termux, ou uma VPS', 'Um chip só para o bot'],
    // foco (opcional) = parte da arte que aparece no card, ex.: foco: '50% 62%'
    capturas: []            // ex.: ['arquivos/maga-1.webp', 'arquivos/maga-2.webp']
  },
  {
    id: 'majestade', nome: 'Majestade', artigo: 'a', cor: '#F2B25C',
    arte: 'arquivos/v-majestade.webp', arteAlt: 'Pintura de uma coroa de ouro com pedras azuis sobre fundo vermelho',
    versao: '1.2', arquivo: 'majestade-bot.zip',
    resumo: 'O rei do seu grupo. Todo membro vira súdito.',
    descricao: 'O rei do seu grupo. Todo membro vira súdito com título de nobreza, paga tributo, ganha honra e pode desafiar o rei num duelo pela coroa.',
    destaques: ['Títulos de nobreza e honra', 'Duelo pela coroa', 'RPG, cassino e cartas'],
    funcoes: ['Títulos de nobreza', 'Tributo', 'Honra', 'Duelo pela coroa', 'Brasão', 'Castelo', 'Justa', 'Masmorra', 'RPG', 'Cassino', 'Cartas'],
    compatibilidade: 'Termux ou VPS', requisitos: ['Android com Termux, ou uma VPS', 'Um chip só para o bot'],
    capturas: []
  },
  {
    id: 'treze', nome: 'Treze', artigo: 'a', cor: '#5FD27A',
    arte: 'arquivos/v-treze.webp', foco: '50% 62%', arteAlt: 'Treze, uma boneca de pano com tranças vermelhas e olhos de botão verdes',
    versao: '1.0', arquivo: 'treze-bot.zip',
    resumo: 'O Experimento 1300: uma boneca de pano que ganhou vida.',
    descricao: 'O Experimento 1300: uma boneca de pano que ganhou vida no laboratório da Nova. Conta histórias de terror leve, até sozinha, do nada.',
    destaques: ['Histórias de terror leve', 'Conta histórias sozinha', 'RPG, cassino e cartas'],
    funcoes: ['Histórias de terror leve', 'Histórias espontâneas no grupo', 'RPG', 'Cassino', 'Cartas'],
    compatibilidade: 'Termux ou VPS', requisitos: ['Android com Termux, ou uma VPS', 'Um chip só para o bot'],
    capturas: []
  }
];

const EM_PRODUCAO = [
  { nome: 'Atomic Estelar', texto: 'Galáxia no cabelo, constelação do seu signo e a estação espacial ao vivo.' },
  { nome: 'Atomic Virtual', texto: 'Neon, glitch e menu com cara de terminal. Chama todo mundo de usuário.' }
];

/* PACOTES: as linhas usam sempre os mesmos títulos, para dar para comparar. */
const PACOTES = [
  { id: 'basePronta', nome: 'Base Pronta', texto: 'Uma versão já testada, pronta pra configurar.', destaque: true,
    linhas: { 'Você recebe': '1 versão do catálogo', 'Funções': 'As da versão', 'Prazo': 'Até ' + LOJA.entrega, 'Suporte': LOJA.suporte },
    botao: 'Escolher versão', link: '#versoes' },
  { id: 'aluguel', nome: 'Aluguel', texto: 'Pra usar um bot do catálogo sem comprar a base.',
    linhas: { 'Você recebe': '1 versão alugada', 'Funções': 'As da versão', 'Prazo': 'Período combinado no pedido', 'Suporte': 'Combinado no pedido' },
    botao: 'Alugar um bot', link: '#pedido', modo: 'Aluguel' },
  { id: 'combo', nome: 'Combo de versões', texto: 'Duas ou mais versões no mesmo pedido.',
    linhas: { 'Você recebe': '2 ou mais versões', 'Funções': 'As de cada versão', 'Prazo': 'Combinado no pedido', 'Suporte': 'Combinado no pedido' },
    botao: 'Montar combo', pedido: 'Combo' },
  { id: 'personalizado', nome: 'ZIP Personalizado', texto: 'Base, menu e identidade com a cara do seu grupo.',
    linhas: { 'Você recebe': 'Um bot sob encomenda', 'Funções': 'Você escolhe', 'Prazo': 'Fechado antes de começar', 'Suporte': 'Combinado no pedido' },
    botao: 'Criar meu bot', pedido: 'Personalizado' },
  { id: 'manutencao', nome: 'Manutenção', texto: 'Pra bot que quebrou, ficou velho ou precisa de função nova.',
    linhas: { 'Você recebe': 'ZIP corrigido e lista do que mudou', 'Funções': 'Conserto ou ajuste', 'Prazo': 'Depois da análise', 'Suporte': 'Combinado no pedido' },
    botao: 'Enviar meu caso', zap: 'Olá! Preciso de manutenção no meu bot. O que acontece: ' }
];

/* CENTRAL DE AJUDA */
const GUIAS = [
  { id: 'instalar', titulo: 'Como instalar', passos: [
    'Baixe o ZIP que você recebeu e extraia a pasta inteira.',
    'Abra o tutorial que vem dentro dela. As partes importantes estão grifadas.',
    'Prepare o lugar onde o bot vai rodar: Termux no Android ou uma VPS.',
    'Siga os comandos do tutorial da sua versão.',
    'Conecte o chip do bot ao WhatsApp e teste o menu em um grupo.' ] },
  { id: 'configurar', titulo: 'Como configurar', passos: [
    'Guarde uma cópia da pasta antes de mexer.',
    'Abra o arquivo de configuração indicado no tutorial.',
    'Troque os textos do menu e o nome do bot pelos seus.',
    'Salve, reinicie o bot e confira se o menu mudou.' ] },
  { id: 'atualizar', titulo: 'Como atualizar', passos: [
    'Veja no canal se saiu versão nova do seu bot.',
    'Faça uma cópia da pasta atual, com as suas configurações.',
    'Extraia a versão nova em outra pasta e passe suas configurações para ela.',
    'Teste antes de apagar a antiga. Se algo der errado, volte para a cópia.' ] }
];

const PERGUNTAS = [
  ['Preciso saber programar?', 'Pra instalar, não: o tutorial mostra cada passo, com as partes importantes grifadas. Pra mudar funções, ajuda saber o básico.'],
  ['O que vem no ZIP?', 'O código do bot, as artes do menu, o arquivo de configuração e o tutorial de instalação.'],
  ['Roda no celular?', 'Roda no Termux (Android) ou numa VPS. O bot fica ligado enquanto o aparelho estiver ligado e conectado.'],
  ['Meu número pode ser bloqueado?', 'Pode. O WhatsApp restringe automação não oficial e envio em massa. Use um chip só pro bot e não mande mensagem pra quem não pediu.'],
  ['E quando o WhatsApp mudar?', 'Mudanças no aplicativo podem quebrar funções. Dentro do prazo de suporte, a gente corrige. Depois, vira manutenção com preço combinado.'],
  ['Posso revender?', 'Só com a revenda escrita no pedido. Avise antes de comprar.'],
  ['Como eu pago?', 'O pagamento é combinado na conversa do WhatsApp. O site não cobra nem pede dados de cartão.']
];
