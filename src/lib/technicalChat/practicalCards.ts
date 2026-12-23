import { MATERIAL_FACTORS, formatFactorLabel } from '@/data/envFactors';
import { MATERIALS, buildWhatsAppUrl } from '@/data/materials';
import { KnowledgeCard } from './types';

const fPo = formatFactorLabel(MATERIAL_FACTORS['po-de-pedra']);
const fB0 = formatFactorLabel(MATERIAL_FACTORS['brita-0']);
const fB1 = formatFactorLabel(MATERIAL_FACTORS['brita-1']);
const fBC = formatFactorLabel(MATERIAL_FACTORS['bica-corrida']);

/**
 * Respostas em linguagem simples, acessível e prática para clientes leigos e obras do dia a dia.
 * Sem siglas complicadas, explicando sempre o "porquê" prático de cada escolha.
 */
export const PRACTICAL_JOBSITE_CARDS: KnowledgeCard[] = [
  {
    id: 'obra-reboco-emboco-massa-fina',
    category: 'concreto',
    title: 'Reboco e Massa Fina de Parede',
    materials: [],
    topics: [],
    keywords: [
      'reboco',
      'rebocar',
      'emboco',
      'massa fina',
      'parede lisa',
      'acabamento de parede',
      'revestimento de parede',
      'massa corrida',
      'gesso'
    ],
    questionVariants: [
      'Qual brita devo usar para fazer o reboco da parede?',
      'Posso usar brita ou pó de pedra no reboco?'
    ],
    answerParagraphs: [
      `Para fazer o **reboco da parede não se utiliza brita** (nem Brita 0 nem Brita 1). Se colocar pedra na massa, a parede fica áspera e você não consegue alisar com a régua e a desempenadeira — no reboco vai apenas **areia fina ou média peneirada** com cimento e cal.`,
      `As pedras da Brasil Terra entram nas outras partes da sua construção: **Brita 0 (Pedrisco)** para contrapiso e calçada; **Brita 1** para o concreto das colunas, vigas e laje; e **Pó de Pedra** para assentar bloquetes.`
    ],
    followUpQuestions: [
      'Qual brita devo usar para fazer o contrapiso?',
      'E no chapisco da parede, usa alguma pedra?',
      'Qual brita usar nas colunas, vigas e laje?'
    ]
  },

  {
    id: 'obra-chapisco-parede',
    category: 'concreto',
    title: 'Chapisco de Parede e Teto',
    materials: ['po-de-pedra'],
    topics: ['pureza-limpeza'],
    keywords: ['chapisco', 'chapiscar', 'chapisco rolado', 'aderencia parede'],
    questionVariants: [
      'E no chapisco da parede, usa alguma pedra?',
      'E no chapisco da parede, usa alguma brita?',
      'Qual material usar para chapisco?'
    ],
    answerParagraphs: [
      `No **chapisco comum de parede também não vai Brita 0 nem Brita 1** — ele é feito só com **cimento, água e areia grossa** jogados na parede para ela ficar áspera e segurar o reboco depois.`,
      `Se o seu pedreiro quiser um chapisco de muro bem firme (ou massa para assentar blocos de cimento), dá para misturar um pouco do nosso **Pó de Pedra** junto na areia, porque ele é uma areia de pedra bem limpa e **sem barro**.`
    ],
    followUpQuestions: [
      'Qual brita devo usar para fazer o contrapiso?',
      'Para que serve o Pó de Pedra?'
    ]
  },

  {
    id: 'obra-assentamento-tijolo-porcelanato',
    category: 'concreto',
    title: 'Assentamento de Tijolos, Porcelanato e Azulejos',
    materials: ['po-de-pedra', 'brita-0'],
    topics: [],
    keywords: [
      'assentar tijolo',
      'levantar parede',
      'alvenaria',
      'assentar piso',
      'porcelanato',
      'azulejo',
      'argamassa colante',
      'rejunte'
    ],
    questionVariants: [
      'Usa brita para assentar tijolo ou porcelanato?',
      'Qual material usar para levantar parede de alvenaria?'
    ],
    answerParagraphs: [
      `Para **levantar parede de tijolo ou colar piso e porcelanato não vai brita** (para tijolo usa-se massa de areia, e para piso/porcelanato usa-se argamassa colante de saco).`,
      `Durante o levantamento das paredes, você vai usar a **Brita 0 (Pedrisco)** apenas quando for encher de concreto as **canaletas e cintas em cima das portas e janelas**, pois a pedrinha pequena entra fácil nesses espaços estreitos.`
    ],
    followUpQuestions: [
      'Qual brita usar nas canaletas acima de portas e janelas?',
      'Qual brita devo usar para fazer o contrapiso?'
    ]
  },

  {
    id: 'obra-contrapiso',
    category: 'concreto',
    title: 'Brita Ideal para Contrapiso',
    materials: ['brita-0', 'po-de-pedra'],
    topics: ['concreto-tracos'],
    keywords: [
      'contrapiso',
      'contra piso',
      'regularizacao de piso',
      'farofa de contrapiso',
      'nivelar piso'
    ],
    questionVariants: [
      'Qual brita devo usar para fazer o contrapiso?',
      'Qual material usar no contrapiso da casa?'
    ],
    answerParagraphs: [
      `Para o **contrapiso de concreto** (aquele piso firme de 5 a 8 cm direto sobre a terra), a melhor escolha é a **Brita 0 (também chamada de Pedrisco)**. Como as pedrinhas são pequenas (cerca de 1 cm), fica muito mais fácil puxar a massa na régua e deixar o chão retinho, sem pontas de pedra aparecendo.`,
      `Já se o pedreiro for fazer apenas aquele **contrapiso mais seco ("farofa" fina de 3 a 4 cm)** em cima da laje só para nivelar antes de colar o porcelanato, **não se coloca brita**: usa-se só areia grossa — ou areia misturada com o nosso **Pó de Pedra** (que é limpo e sem barro, deixando o piso bem mais resistente).`
    ],
    highlights: [
      { label: 'Contrapiso de Concreto', value: 'Brita 0 (Pedrisco)' },
      { label: 'Nivelamento Fino ("Farofa")', value: 'Areia ou Pó de Pedra' }
    ],
    followUpQuestions: [
      'Quanto gasto para um contrapiso de 60 m² com 6 cm de altura?',
      'Qual a medida na betoneira para concreto de contrapiso (15 MPa)?',
      'Qual pedra usar na calçada e na garagem?'
    ],
    actions: [
      {
        label: 'Pedir orçamento de Brita 0 no WhatsApp',
        href: buildWhatsAppUrl(MATERIALS[1].whatsappConsultText),
        variant: 'whatsapp',
        external: true
      }
    ]
  },

  {
    id: 'obra-quintal-vs-patio-estacionamento',
    category: 'materiais',
    title: 'Forrar Quintal vs. Área de Carros e Pátio',
    materials: ['brita-0', 'brita-1', 'bica-corrida'],
    topics: ['pavimentacao-base'],
    keywords: [
      'quintal',
      'forrar quintal',
      'forrar o chao',
      'espalhar no quintal',
      'poeira no quintal',
      'lama no quintal',
      'corredor externo',
      'estacionamento de casa'
    ],
    questionVariants: [
      'Qual pedra usar para forrar o quintal ou garagem?',
      'Por que no quintal usa brita e no pátio de carros usa bica corrida?'
    ],
    answerParagraphs: [
      `A escolha depende se **vai passar carro/caminhão** em cima ou se você quer apenas **acabar com a terra sem ter poeira**:`,
      `• **Quintal, jardim ou corredor onde só passam pessoas → Brita 0 (Pedrisco) ou Brita 1:** elas são pedras lavadas/limpas, quase sem pó. Assim, **a água da chuva desce na hora para a terra** sem formar poça e **você não leva pó branco na sola do sapato para dentro de casa** *(a Brita 0 é menorzinha e mais confortável de pisar que a Brita 1)*.\n• **Estacionamento, entrada de carros ou pátio de caminhões → Bica Corrida:** a brita pura fica solta e o pneu afunda ao manobrar. Já a **Bica Corrida** vem misturada com pedrisco e pó de pedra: depois de socada/compactada, ela fecha os vãos e vira um **chão duro e firme** que aguenta peso sem espalhar.`
    ],
    followUpQuestions: [
      'Quanto gasto para forrar um quintal de 50 m² com 5 cm de altura?',
      'Quanto gasto para fazer um pátio de 100 m² com 10 cm de Bica Corrida?',
      'Qual pedra fica mais bonita para jardim?'
    ],
    actions: [
      {
        label: 'Falar com a pedreira no WhatsApp',
        href: buildWhatsAppUrl(),
        variant: 'whatsapp',
        external: true
      }
    ]
  },

  {
    id: 'obra-calcada-passeio-rampa',
    category: 'concreto',
    title: 'Calçadas, Passeios e Rampas de Garagem',
    materials: ['brita-0', 'brita-1', 'po-de-pedra', 'bica-corrida'],
    topics: ['concreto-tracos', 'premoldados-pavers'],
    keywords: [
      'calcada',
      'passeio',
      'rampa',
      'garagem',
      'entrada de carro'
    ],
    questionVariants: [
      'Qual pedra usar na calçada e na garagem?',
      'Qual brita usar para fazer calçada e rampa de garagem?'
    ],
    answerParagraphs: [
      `• **Calçada onde só andam pessoas (concreto de 5 a 7 cm):** use a **Brita 0 (Pedrisco)**, pois a pedrinha menor facilita muito deixar o acabamento retinho na régua.`,
      `• **Garagem ou rampa onde sobe carro/caminhonete (8 a 10 cm com malha de ferro):** misture **Brita 0 + Brita 1** para o concreto ficar mais resistente ao peso (e, se a terra embaixo estiver fofa, forre e soque **Bica Corrida** antes).\n• **Calçada de bloquete / paver:** não vai concreto; usa-se **Pó de Pedra** para fazer a cama onde os bloquetes são assentados.`
    ],
    followUpQuestions: [
      'Quanto gasto para uma calçada de 40 m² com 7 cm de altura?',
      'Qual a receita de concreto forte (25 MPa) na betoneira?'
    ],
    actions: [
      {
        label: 'Pedir orçamento no WhatsApp',
        href: buildWhatsAppUrl(MATERIALS[1].whatsappConsultText),
        variant: 'whatsapp',
        external: true
      }
    ]
  },

  {
    id: 'obra-laje-trelicada-macica',
    category: 'concreto',
    title: 'Concretagem de Laje',
    materials: ['brita-0', 'brita-1'],
    topics: ['concreto-tracos'],
    keywords: [
      'laje',
      'lajes',
      'laje trelicada',
      'laje pre-moldada',
      'capeamento',
      'laje macica',
      'concretar laje',
      'bater laje'
    ],
    questionVariants: [
      'Qual brita usar para bater laje?',
      'Devo usar Brita 0 ou Brita 1 na laje?'
    ],
    answerParagraphs: [
      `• **Laje pré-moldada comum (aquela de vigota/treliça com isopor ou lajota e capa fina de 4 a 6 cm):** prefira a **Brita 0 (Pedrisco)**. Por ser pequena, ela entra direitinho nos vãos estreitos das vigotas e no meio dos ferros sem deixar buracos vazios.`,
      `• **Laje mais grossa / maciça ou concreto caminhão-betoneira (bombeado):** o ideal é usar **Brita 0 misturada com Brita 1** (quase meio a meio), que dá máxima resistência e espalha super bem na mangueira da bomba.`
    ],
    followUpQuestions: [
      'Quanto gasto para uma laje de 80 m² com 8 cm de altura?',
      'Qual a medida na betoneira para concreto 25 MPa (laje e colunas)?'
    ],
    actions: [
      {
        label: 'Cotar brita para laje no WhatsApp',
        href: buildWhatsAppUrl(
          'Olá! Vim pelo Chat do site da Brasil Terra e gostaria de cotar brita para bater uma laje.'
        ),
        variant: 'whatsapp',
        external: true
      }
    ]
  },

  {
    id: 'obra-vigas-pilares-colunas',
    category: 'concreto',
    title: 'Colunas (Pilares) e Vigas da Casa',
    materials: ['brita-1', 'brita-0'],
    topics: ['concreto-tracos'],
    keywords: ['pilar', 'pilares', 'coluna', 'colunas', 'viga', 'vigas', 'estrutura armada'],
    questionVariants: [
      'Qual brita usar nas colunas, vigas e laje?',
      'Qual brita devo usar para encher pilares e vigas?'
    ],
    answerParagraphs: [
      `Para encher **colunas (pilares) e vigas**, a pedra principal é a **Brita 1** — ou, melhor ainda, uma mistura de **Brita 1 com Brita 0 (Pedrisco)**, pois as pedrinhas menores preenchem os espaços entre as maiores e deixam o concreto mais fechado e forte.`,
      `Dica prática: se a coluna for muito fininha ou tiver **muito ferro junto**, use mais **Brita 0**, assim o concreto desce até o pé da forma sem enroscar na ferragem.`
    ],
    followUpQuestions: [
      'Posso usar somente Brita 0 nas colunas e vigas?',
      'Qual a medida na betoneira para concreto 25 MPa (colunas e vigas)?',
      'Qual brita usar nas canaletas acima de portas e janelas?'
    ]
  },

  {
    id: 'obra-somente-brita-0-concreto',
    category: 'concreto',
    title: 'Usar Somente Brita 0 em Colunas, Vigas ou Laje',
    materials: ['brita-0'],
    topics: ['concreto-tracos'],
    keywords: [
      'somente brita 0',
      'so brita 0',
      'apenas brita 0',
      'pilar so com brita 0',
      'concreto so com brita 0',
      'so pedrisco'
    ],
    questionVariants: [
      'Posso usar somente Brita 0 nas colunas e vigas?',
      'Posso usar só Brita 0 para fazer os pilares?',
      'Dá para fazer concreto estrutural usando apenas Brita 0?'
    ],
    answerParagraphs: [
      `**Sim, pode usar somente a Brita 0 (Pedrisco) nos pilares, vigas e laje!** Ela é uma pedra resistente e aprovada para concreto estrutural.`,
      `Inclusive, usar **só a Brita 0** é excelente quando os pilares são mais estreitos ou têm muita ferragem junta, porque a pedrinha pequena desce fácil até o fundo da fôrma de madeira sem enroscar no ferro e sem deixar buracos ("bicheiras"). O único detalhe para o seu pedreiro é que o concreto feito só com Brita 0 costuma pedir um pouquinho mais de pasta de cimento do que quando se mistura Brita 1 com Brita 0.`
    ],
    followUpQuestions: [
      'Qual a medida na betoneira para concreto 25 MPa?',
      'Quanto pesa 5 m³ de Brita 0?'
    ],
    actions: [
      {
        label: 'Cotar Brita 0 no WhatsApp',
        href: buildWhatsAppUrl(MATERIALS[1].whatsappConsultText),
        variant: 'whatsapp',
        external: true
      }
    ]
  },

  {
    id: 'obra-vergas-canaletas-graute',
    category: 'concreto',
    title: 'Canaletas, Cintas de Portas/Janelas e Graute',
    materials: ['brita-0'],
    topics: ['concreto-tracos'],
    keywords: [
      'verga',
      'contraverga',
      'canaleta',
      'bloco estrutural',
      'graute',
      'cinta fina',
      'alvenaria estrutural'
    ],
    questionVariants: [
      'Qual brita usar nas canaletas acima de portas e janelas?',
      'Qual brita usar para graute de bloco estrutural?'
    ],
    answerParagraphs: [
      `Nesses lugares estreitos — **canaletas de blocos, cintas em cima e embaixo de janelas/portas (vergas) e furos de bloco estrutural (graute)** — use **somente a Brita 0 (Pedrisco)**.`,
      `A Brita 1 comum é grande demais e acaba travando no ferro dentro da canaleta; já a **Brita 0** é pequenininha e preenche todos os cantos com facilidade.`
    ],
    followUpQuestions: [
      'Quanto pesa 5 m³ de Brita 0?',
      'Para que mais serve a Brita 0?'
    ],
    actions: [
      {
        label: 'Cotar Brita 0 no WhatsApp',
        href: buildWhatsAppUrl(MATERIALS[1].whatsappConsultText),
        variant: 'whatsapp',
        external: true
      }
    ]
  },

  {
    id: 'obra-fundacoes-sapata-baldrame-radier',
    category: 'concreto',
    title: 'Alicerce e Fundação (Sapata, Viga Baldrame e Broca)',
    materials: ['brita-1', 'brita-0', 'pedra-de-mao'],
    topics: ['concreto-tracos'],
    keywords: [
      'sapata',
      'sapatas',
      'baldrame',
      'viga baldrame',
      'radier',
      'estaca',
      'broca',
      'alicerce',
      'fundacao'
    ],
    questionVariants: [
      'Qual brita usar no alicerce, sapata e viga baldrame?',
      'Qual pedra usar na fundação da casa?'
    ],
    answerParagraphs: [
      `• **Sapatas, brocas, vigas baldrame (alicerce com ferragem) e radier:** use **Brita 1** (sozinha ou misturada com **Brita 0**) num concreto forte (**25 MPa**), que protege bem o ferro contra a umidade da terra.`,
      `• **Forração no fundo da vala antes de pôr a ferragem (concreto magro):** uma camadinha de 5 cm de concreto mais fraco (15 MPa) usando **Brita 1 ou Brita 0** só para a ferragem não encostar no barro.\n• **Base grossa de muro pesado sem ferragem:** dá para jogar até 30% de **Pedra de Mão** limpa no meio do concreto com **Brita 1** para economizar cimento.`
    ],
    followUpQuestions: [
      'Qual a medida na betoneira para concreto 25 MPa?',
      'Para que serve a Pedra de Mão?'
    ]
  },

  {
    id: 'obra-concreto-ciclopico',
    category: 'concreto',
    title: 'Fundação Grossa com Pedra de Mão (Concreto Ciclópico)',
    materials: ['pedra-de-mao', 'brita-1'],
    topics: ['drenagem-contencao', 'concreto-tracos'],
    keywords: ['ciclopico', 'concreto ciclopico', 'fundacao ciclopica', 'pedra argamassada'],
    questionVariants: [
      'Como economizar cimento em base grossa usando Pedra de Mão?',
      'Qual pedra usar para concreto ciclópico?'
    ],
    answerParagraphs: [
      `Em valas largas e fundações grossas que **não levam armação de ferro** (como base de muros pesados, ditos de "concreto ciclópico"), você bate o concreto normal com **Brita 1** e vai mergulhando pedras grandes (**Pedra de Mão**) limpas e molhadas na massa, ocupando até **30% do espaço**.`,
      `Como a nossa **Pedra de Mão** é muito densa e resistente, ela preenche volume com segurança e faz você gastar bem menos cimento.`
    ],
    followUpQuestions: [
      'Para que mais serve a Pedra de Mão?',
      'Qual a medida na betoneira para concreto 15 MPa?'
    ],
    actions: [
      {
        label: 'Consultar Pedra de Mão no WhatsApp',
        href: buildWhatsAppUrl(MATERIALS[4].whatsappConsultText),
        variant: 'whatsapp',
        external: true
      }
    ]
  },

  {
    id: 'obra-piscina-cisterna-caixa-dagua',
    category: 'concreto',
    title: 'Piscina, Cisterna e Caixa d’Água de Concreto',
    materials: ['brita-0', 'brita-1'],
    topics: ['concreto-tracos', 'pureza-limpeza'],
    keywords: ['piscina', 'cisterna', 'caixa dagua', 'reservatorio', 'tanque', 'impermeavel', 'estanque'],
    questionVariants: [
      'Qual brita usar para concretar piscina ou cisterna?',
      'Qual pedra usar em tanque ou reservatório de água?'
    ],
    answerParagraphs: [
      `Em **piscinas, cisternas e tanques de concreto**, o segredo para evitar vazamentos é um concreto bem fechado, forte (**30 MPa**, com menos água na mistura) usando **Brita 0 misturada com Brita 1**.`,
      `Como as britas da Brasil Terra são super limpas e **livres de barro**, o concreto não sofre aquelas trincas fininhas de ressecamento por onde a água costuma infiltrar (lembrando sempre de aplicar a impermeabilização indicada pelo seu pedreiro/engenheiro depois).`
    ],
    followUpQuestions: [
      'Qual a medida na betoneira para concreto 30 MPa?',
      'As britas da Brasil Terra vêm limpas sem barro?'
    ]
  },

  {
    id: 'obra-fossa-sumidouro-dreno',
    category: 'pavimentacao',
    title: 'Dreno de Água, Sumidouro e Fossa',
    materials: ['brita-1', 'pedra-de-mao'],
    topics: ['drenagem-contencao'],
    keywords: ['fossa', 'sumidouro', 'filtro anaerobio', 'dreno frances', 'dreno de muro', 'dreno de quintal'],
    questionVariants: [
      'Qual pedra usar para dreno de água, fossa ou sumidouro?',
      'Qual brita coloco atrás do muro ou no quintal para escoar água?'
    ],
    answerParagraphs: [
      `• **Para dreno de água da chuva (no quintal, jardim ou atrás de muros):** use a **Brita 1** enrolada naquela manta própria para dreno (Bidim). Como as pedras têm tamanho parecido e quase não têm pó, sobram espaços abertos por onde a água passa rápido sem entupir.`,
      `• **Para sumidouro e filtro de fossa:** use **Pedra de Mão** ou **Brita 1** ao redor e no fundo, pois não têm barro e mantêm a infiltração funcionando por muitos anos.`
    ],
    followUpQuestions: [
      'Quanto pesa 5 m³ de Brita 1?',
      'Qual pedra usar para muro de gabião e segurar barranco?'
    ]
  },

  {
    id: 'obra-jardim-paisagismo',
    category: 'materiais',
    title: 'Jardim, Vasos e Canteiros',
    materials: ['brita-0', 'brita-1', 'po-de-pedra'],
    topics: [],
    keywords: ['jardim', 'jardinagem', 'paisagismo', 'decoracao', 'canteiro', 'vaso', 'caminho de jardim'],
    questionVariants: [
      'Qual pedra fica mais bonita para jardim?',
      'Qual material usar para cobrir canteiro ou caminho de jardim?'
    ],
    answerParagraphs: [
      `Nossas pedras vêm da rocha conhecida na região como **Pedra Roxa (Arenito Arcósio)** e são bem limpas, dando um visual natural muito bonito e evitando respingos de terra nas paredes quando chove:`,
      `• **Brita 0 (Pedrisco):** pedrinha pequena, ótima para vasos, cantinhos delicados e lugares onde você pisa bastante.\n• **Brita 1:** pedra média, excelente para forrar canteiros maiores e beiradas de muros.\n• **Pó de Pedra:** ótimo para fazer caminhos firmes de caminhada no jardim.`
    ],
    followUpQuestions: [
      'Quanto gasto para cobrir 30 m² de jardim com 5 cm de altura?',
      'Qual a diferença entre Brita 0 e Brita 1?'
    ]
  },

  {
    id: 'obra-piso-industrial-galpao',
    category: 'concreto',
    title: 'Piso de Galpão, Oficina e Posto (Tráfego Pesado)',
    materials: ['bica-corrida', 'brita-1', 'brita-0'],
    topics: ['concreto-tracos', 'pavimentacao-base'],
    keywords: ['piso industrial', 'piso polido', 'galpao', 'barracao', 'oficina', 'posto de combustivel'],
    questionVariants: [
      'Quais materiais usar para piso forte de galpão ou oficina?',
      'Qual brita usar em piso de concreto onde entra caminhão?'
    ],
    answerParagraphs: [
      `Para piso onde entram caminhões, tratores ou empilhadeiras não rachar, o ideal é fazer em duas etapas:`,
      `1. **Por baixo (base no chão):** espalhar e compactar bem uma camada de **Bica Corrida**, deixando a terra firme por igual para o piso não afundar.\n2. **Por cima (o piso de concreto):** fazer concreto forte (**30 MPa**) misturando **Brita 1 + Brita 0**.`
    ],
    followUpQuestions: [
      'Qual a medida na betoneira para concreto 30 MPa?',
      'Quanto pesa 20 m³ de Bica Corrida?'
    ]
  },

  {
    id: 'obra-curral-agro-fazenda',
    category: 'pavimentacao',
    title: 'Estrada de Fazenda/Sítio, Atoleiro e Curral',
    materials: ['bica-corrida', 'brita-1', 'brita-0'],
    topics: ['pavimentacao-base', 'concreto-tracos'],
    keywords: ['fazenda', 'sitio', 'atoleiro', 'curral', 'confinamento', 'silo', 'silagem', 'rural', 'estrada de chao', 'roca'],
    questionVariants: [
      'Qual material jogar na estrada para não atolar?',
      'Qual material jogar na estrada da fazenda para acabar com atoleiro?',
      'Qual material usar para piso de curral e silo?'
    ],
    answerParagraphs: [
      `• **Para acabar com atoleiro e lama em estrada de fazenda, entrada de sítio ou mata-burro:** o material certo é a **Bica Corrida** (brita pura graduada com pedrisco e pó de pedra, 100% livre de barro e argila). Quando os carros e máquinas passam por cima, ela trava dura e **não vira lama na chuva**.`,
      `• **Para piso concretado de curral, cocheira ou silo:** faça a base firme com **Bica Corrida** e bata o concreto por cima usando **Brita 1 + Brita 0**.`
    ],
    followUpQuestions: [
      'Quanto gasto para cobrir 200 m² de estrada com 10 cm de Bica Corrida?',
      'Quanto pesa 25 m³ de Bica Corrida?',
      'Vocês entregam na região de Pirapora?'
    ],
    actions: [
      {
        label: 'Cotar Bica Corrida no WhatsApp',
        href: buildWhatsAppUrl(MATERIALS[3].whatsappConsultText),
        variant: 'whatsapp',
        external: true
      }
    ]
  },

  {
    id: 'comercial-apenas-brita-pura',
    category: 'materiais',
    title: 'Trabalhamos Apenas com Brita Pura',
    materials: ['bica-corrida', 'brita-1', 'brita-0'],
    topics: ['comercial-logistica', 'pavimentacao-base'],
    keywords: ['cascalho', 'cascalhos', 'cascalheira', 'cascalhar', 'cascalhamento'],
    questionVariants: [
      'Vocês vendem cascalho?',
      'Tem cascalho para estrada ou obra?',
      'Vocês fornecem cascalho?'
    ],
    answerParagraphs: [
      `Não trabalhamos com cascalho — **trabalhamos apenas com brita pura**, extraída e beneficiada de rocha sã (**Arenito Arcósio**) na nossa pedreira, 100% livre de terra e barro.`,
      `Em nossa linha fornecemos **Pó de Pedra**, **Brita 0 (Pedrisco)**, **Brita 1**, **Bica Corrida** (mistura de britas puras com pó de pedra para compactação firme em bases, pátios e estradas) e **Pedra de Mão**.`
    ],
    followUpQuestions: [
      'Para que serve a Bica Corrida na prática?',
      'Ver preços de todos os materiais da pedreira',
      'Qual a diferença entre Brita 0 e Brita 1?'
    ],
    actions: [
      {
        label: 'Ver Catálogo de Britas',
        href: '/materiais',
        variant: 'primary'
      },
      {
        label: 'Falar no WhatsApp Comercial',
        href: buildWhatsAppUrl(),
        variant: 'whatsapp',
        external: true
      }
    ]
  }
];
