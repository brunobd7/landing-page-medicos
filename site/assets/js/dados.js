/* =====================================================================
   DADOS DO SITE — edite APENAS este arquivo para trocar o conteúdo.
   Usado pela página principal (index.html) e pela página de contato.
   Textos institucionais: Briefing Institucional Goulart Rocha (nov/2026).

   Números de WhatsApp e telefone: somente dígitos, com DDI 55 + DDD.
   Campos vazios ('') são ocultados automaticamente.
   Textos entre [colchetes] são pendências do briefing a preencher.
   ===================================================================== */

window.SITE = {
  marca: 'Goulart Rocha | Medicina Integrada',
  logo: 'assets/img/logo.svg',
  ano: '2026',
  registroClinicaCRM: '[preencher]',          // Registro do estabelecimento no CRM-GO
  politicaPrivacidadeUrl: '#',
  fotoAmbiente: 'assets/img/consultorio.jpg',
  fotoAmbienteReserva: 'assets/img/consultorio-teste-2.jpg', // usada se a principal não carregar
  aviso: 'As informações deste site possuem caráter informativo e não substituem a consulta médica. As indicações terapêuticas dependem de avaliação individualizada.',

  // ---------- Contato da clínica ----------
  contato: {
    whatsapp: '+55 62 8627-0082',
    whatsappNumero: '556286270082',
    telefone: '+55 62 8627-0082',
    telefoneNumero: '556286270082',
    email: '',                                  // vazio = oculto
    mensagemWhatsApp: 'Olá! Gostaria de agendar uma consulta.',
    horarios: ['Segunda a sexta, das 8h às 20h', 'Sábado, das 8h às 12h'],
    locais: [
      {
        nome: 'Qs Life Home & Clinical',
        endereco: 'R. 1123, Sala 305 - St. Marista, Goiânia - GO, 74175-070',
        mapsUrl: 'https://maps.app.goo.gl/pbZ84Csr4Tiy3qAq8'   // link exato do Google Maps (opcional)
      }
    ]
  },

  // ---------- Sobre nós ----------
  sobre: {
    texto: [
      'A Goulart Rocha | Medicina Integrada foi idealizada para oferecer uma experiência de cuidado que une conhecimento médico, tecnologia e atenção individualizada. Com uma estrutura planejada para proporcionar conforto, acolhimento e segurança, buscamos compreender cada paciente em sua totalidade, considerando sua saúde, seus hábitos, suas necessidades e seus objetivos.',
      'Integramos possibilidades terapêuticas, recursos tecnológicos e acompanhamento médico, com foco na promoção da saúde, qualidade de vida, equilíbrio metabólico, estética, recuperação e bem-estar. Cada plano de cuidado é construído a partir de uma avaliação criteriosa, respeitando as indicações clínicas de cada paciente.'
    ],
    destaque: 'Mais do que um espaço de atendimento, somos um espaço de cuidado, acompanhamento e construção de saúde.',
    missao: 'Promover cuidado médico integral e individualizado, associando conhecimento científico, tecnologia e acolhimento.',
    visao: 'Consolidar-se pela qualidade da assistência médica, abordagem integrada e uso responsável da tecnologia.',
    valores: 'Ética, respeito à individualidade, escuta ativa, segurança do paciente, atualização científica e continuidade do cuidado.'
  },

  // ---------- Corpo clínico ----------
  // Não usar "especialista" sem RQE. Preencha "rqe" somente se houver.
  profissionais: [
    {
      id: 'carolina',
      nome: 'Dra. Carolina Goulart Rocha',
      nomeCurto: 'Dra. Carolina',
      titulo: 'Médica',
      crm: 'CRM-GO 24729',
      rqe: '',
      cargo: 'Diretora técnica',
      foto: 'assets/img/perfil-dra.jpeg',
      bio: [
        'Médica e responsável técnica da Goulart Rocha | Medicina Integrada, com abordagem voltada ao cuidado individualizado, integrando saúde, estética, tecnologia e bem-estar. Sua prática médica contempla a avaliação das necessidades de cada paciente, associando recursos terapêuticos e tecnológicos quando indicados, com atenção à saúde da pele, do couro cabeludo e dos cabelos, à estética facial e corporal, aos processos de recuperação e à qualidade de vida.',
        'Acredita em uma medicina que respeita a individualidade, a naturalidade e as particularidades de cada organismo, valorizando a segurança, a indicação criteriosa dos tratamentos e o acompanhamento médico. Seu propósito é oferecer uma experiência de cuidado que vai além da estética.'
      ],
      frentes: [
        'Saúde e qualidade da pele; estética facial e corporal.',
        'Rejuvenescimento e estímulo de colágeno, quando indicado.',
        'Saúde capilar: avaliação do couro cabeludo, investigação da queda de cabelo e tratamentos capilares individualizados.',
        'Avaliação e cuidado de pacientes com lipedema.',
        'Tecnologias aplicadas à recuperação tecidual, dor e recuperação corporal.',
        'Acompanhamento médico individualizado.'
      ],
      formacao: '',                              // complementar com currículo validado
      instagram: '@dracarolina.goulartrocha',
      instagramUsuario: 'dracarolina.goulartrocha'
    },
    {
      id: 'guilherme',
      nome: 'Dr. Guilherme Goulart',            // briefing: "[nome completo]" a confirmar
      nomeCurto: 'Dr. Guilherme',
      titulo: 'Médico',
      crm: 'CRM-GO 21519',                       // briefing: "[preencher]" a confirmar
      rqe: '',
      cargo: '',
      foto: 'assets/img/perfil-dr.jpeg',
      bio: [
        'Médico da Goulart Rocha | Medicina Integrada, com uma abordagem voltada à promoção da saúde, ao emagrecimento saudável, à saúde metabólica e à qualidade de vida. Seu atendimento tem como princípio compreender as particularidades de cada paciente, considerando seu histórico clínico, hábitos de vida, composição corporal e necessidades metabólicas e hormonais.',
        'A partir de uma avaliação médica individualizada, busca desenvolver estratégias de cuidado que contribuam para o gerenciamento do peso, a melhora da qualidade de vida e a construção de hábitos sustentáveis. Sua prática contempla também a avaliação hormonal e a possibilidade de reposição hormonal quando clinicamente indicada, respeitando critérios de segurança e evidências científicas.',
        'Acredita que a construção da saúde é um processo contínuo, que exige acompanhamento, individualização e responsabilidade.'
      ],
      frentes: [
        'Emagrecimento saudável e gerenciamento do peso.',
        'Saúde metabólica e composição corporal.',
        'Avaliação hormonal e reposição hormonal quando indicada.',
        'Promoção da saúde e qualidade de vida.',
        'Acompanhamento médico contínuo.'
      ],
      formacao: '',
      instagram: '@dr.guilhermegoulartgr',
      instagramUsuario: 'dr.guilhermegoulartgr'
    }
  ],

  // ---------- Tratamentos e cuidados ----------
  // "profissionais" usa os ids acima para indicar quem conduz cada área.
  tratamentos: [
    { nome: 'Estética facial e saúde da pele', descricao: 'Cuidados individualizados voltados à qualidade da pele, rejuvenescimento e naturalidade.', profissionais: ['carolina'] },
    { nome: 'Saúde capilar', descricao: 'Avaliação médica da saúde dos cabelos e do couro cabeludo, investigação das causas de queda capilar e definição de tratamentos conforme as necessidades de cada paciente.', profissionais: ['carolina'] },
    { nome: 'Emagrecimento e saúde metabólica', descricao: 'Acompanhamento médico voltado ao gerenciamento do peso, composição corporal e hábitos saudáveis.', profissionais: ['guilherme'] },
    { nome: 'Saúde hormonal e qualidade de vida', descricao: 'Avaliação das necessidades hormonais e metabólicas, com tratamento quando clinicamente indicado.', profissionais: ['guilherme'] },
    { nome: 'Estética e cuidados corporais', descricao: 'Estratégias individualizadas de cuidado corporal, considerando características e necessidades de cada paciente.', profissionais: ['carolina'] },
    { nome: 'Recuperação, dor e bem-estar', descricao: 'Recursos terapêuticos que podem auxiliar na recuperação corporal, funcionalidade e manejo da dor, conforme avaliação médica.', profissionais: ['carolina'] },
    { nome: 'Cuidado integrado no lipedema', descricao: 'Avaliação e acompanhamento médico considerando sintomas, características clínicas e possibilidades terapêuticas individuais.', profissionais: ['carolina'] }
  ],

  // ---------- Tecnologias ----------
  // Conteúdo a validar: conferir regularização e indicações na Anvisa antes de publicar.
  tecnologias: {
    texto: 'Na Goulart Rocha | Medicina Integrada, a tecnologia faz parte de uma abordagem que valoriza a individualização dos tratamentos. Contamos com recursos tecnológicos que podem ser associados ao acompanhamento médico em diferentes contextos, considerando indicações, contraindicações e necessidades de cada paciente.',
    frase: 'A tecnologia complementa o cuidado. A individualização é o que o direciona.',
    equipamentos: [
      { nome: 'Velaryan', tipo: 'Fotobiomodulação' },
      { nome: 'Ultramed HIFU', tipo: 'Ultrassom focalizado' },
      { nome: 'Beauty Dermo Maxx', tipo: 'Recursos de tratamento corporal' },
      { nome: 'Omer', tipo: '[Descrição técnica a confirmar]' }
    ]
  },

  // ---------- Clubes de acompanhamento ----------
  clubes: {
    titulo: 'O cuidado não termina em uma consulta.',
    texto: 'Nossos Clubes de Acompanhamento foram idealizados para pacientes que valorizam a continuidade do cuidado e desejam construir uma jornada de saúde e bem-estar com acompanhamento individualizado. Uma proposta que integra planejamento, acompanhamento médico e recursos terapêuticos, de acordo com as necessidades e indicações de cada paciente.'
  }
};
