/* Expedição Bem-Estar — Livro 8 ANO. Versão aprofundada, offline, sem dependências externas. */
(() => {
  'use strict';

  const STATIONS = 
[
  {
    "id": 1,
    "kicker": "Estação 1",
    "title": "Sono e saúde",
    "summary": "Por que dormir importa e como o relógio biológico e os hormônios participam desse cuidado.",
    "color": "#F3CA62",
    "soft": "#FFF1BD",
    "ink": "#173F35"
  },
  {
    "id": 2,
    "kicker": "Estação 2",
    "title": "O sono em cada fase",
    "summary": "A necessidade de sono e as mudanças ao longo da vida: infância, adolescência, adultez, cronotipos e fases.",
    "color": "#CBB7F5",
    "soft": "#F0E8FF",
    "ink": "#173F35"
  },
  {
    "id": 3,
    "kicker": "Estação 3",
    "title": "Higiene e hábitos do sono",
    "summary": "Fatores que alteram a qualidade do sono, higiene, indução, inimigos, cafeína e privação.",
    "color": "#7CC3DC",
    "soft": "#E2F4F8",
    "ink": "#173F35"
  },
  {
    "id": 4,
    "kicker": "Estação 4",
    "title": "Sono, mente e segurança",
    "summary": "Sono e saúde mental, distúrbios, obesidade, trânsito, posição e escolha do colchão.",
    "color": "#EF8D6D",
    "soft": "#FEE5DA",
    "ink": "#173F35"
  }
];
  const MISSIONS = 
[
  {
    "id": 1,
    "station": 1,
    "lesson": 1,
    "pages": "8–9",
    "pdfPages": "5–6",
    "title": "Você luta contra o sono?",
    "objectives": [
      "Reconhecer o sono como uma necessidade vital do corpo e relacionar sua qualidade à atenção, à memória, ao humor e ao bem-estar.",
      "Questionar a ideia de que dormir menos é sinal de força ou disciplina e valorizar hábitos de cuidado com o sono, respeitando as diferenças entre as pessoas."
    ],
    "reading": [
      {
        "title": "Sono não é tempo perdido",
        "paras": [
          "Você já ficou rolando na cama sem conseguir dormir, olhando o relógio depois da meia-noite? O capítulo abre com essa cena e uma pergunta: por que parece que estamos lutando contra o próprio sono? O sono é uma necessidade vital. Não é um intervalo perdido entre um dia e outro, mas um período ativo, em que o corpo realiza funções importantes para a atenção, a memória, o humor, a energia e o crescimento. Precisar de sono não é falta de disciplina: é biologia.",
          "A quantidade de sono varia com a idade, a saúde, a rotina e as características de cada pessoa. Para adolescentes de 13 a 18 anos, a Academia Americana de Medicina do Sono (AASM) recomenda de 8 a 10 horas por noite. O relógio biológico também muda nessa fase: o corpo tende a querer dormir e acordar mais tarde, enquanto muitas escolas começam cedo. Essa combinação pode deixar uma dívida de sono e trazer sonolência, irritabilidade ou esquecimento. Se isso vira rotina, converse com a família e procure orientação de saúde."
        ]
      },
      {
        "title": "Cuidar da noite é cuidar do dia",
        "paras": [
          "Uma boa noite não depende de uma fórmula mágica. Ela nasce de escolhas que cabem na rotina: horários mais regulares, desaceleração antes de dormir e um ambiente escuro, silencioso e confortável. Isso ajuda o corpo a reconhecer que é hora de descansar. Abrir espaço para o sono também importa. À noite não precisa ser mais uma prova nem uma hora extra de estudo.",
          "Comer bem, movimentar-se ao longo do dia e ter uma rotina tranquila também ajudam. Café, energéticos e telas até tarde podem atrapalhar o adormecimento de algumas pessoas, mas não existe regra igual para todos. Observe seus hábitos sem se comparar com os colegas. Se a dificuldade durar semanas e atrapalhar o dia, ou houver ronco alto, falta de ar ou sonolência intensa, procure orientação de saúde."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Sono",
        "definition": "Estado fisiológico de descanso que se repete todos os dias; o corpo continua trabalhando nele para regular funções vitais."
      },
      {
        "term": "Ritmo circadiano",
        "definition": "Ciclo interno de cerca de 24 horas que organiza funções do corpo, como sono, alerta, temperatura e alimentação."
      },
      {
        "term": "Qualidade do sono",
        "definition": "Conjunto de características da noite de sono, como facilidade para adormecer, continuidade e a sensação de descanso ao acordar."
      },
      {
        "term": "Dívida de sono",
        "definition": "Acúmulo de horas de sono a menos do que a pessoa precisa, que pode trazer sonolência e dificuldade de atenção durante o dia."
      }
    ],
    "quiz": [
      {
        "question": "Segundo a Academia Americana de Medicina do Sono (AASM), quantas horas de sono por noite são recomendadas para adolescentes de 13 a 18 anos?",
        "choices": [
          "De 8 a 10 horas.",
          "De 3 a 4 horas.",
          "De 15 a 16 horas."
        ],
        "answer": 0,
        "feedback": "A AASM e o CDC recomendam de 8 a 10 horas de sono por noite para adolescentes de 13 a 18 anos. A necessidade pode variar entre pessoas, mas esse é um horizonte de referência para a saúde."
      },
      {
        "question": "Qual afirmação sobre o sono na adolescência está mais correta?",
        "choices": [
          "Dormir menos é sempre sinal de força de vontade.",
          "A necessidade de sono é igual para todas as pessoas.",
          "O corpo continua trabalhando durante o sono, e cada pessoa tem seu próprio ritmo."
        ],
        "answer": 2,
        "feedback": "O sono é um processo ativo: o corpo regula funções importantes enquanto dormimos. A necessidade varia com idade, rotina, saúde e características individuais; o mesmo vale para o relógio biológico."
      },
      {
        "question": "Marina acorda cansada quase todos os dias e acumula poucas horas de sono durante a semana. Qual atitude é mais adequada?",
        "choices": [
          "Aumentar a quantidade de café à noite para compensar.",
          "Manter horários mais regulares e conversar com um adulto de confiança sobre a rotina de sono.",
          "Comparar suas horas de sono com as dos colegas e tentar dormir menos para ser como eles."
        ],
        "answer": 1,
        "feedback": "Horários mais regulares e uma rotina tranquila são um bom começo de cuidado. Se a dificuldade continua e atrapalha o dia, é importante conversar com a família ou buscar orientação de saúde, sem autocuidado substituindo avaliação."
      }
    ],
    "care": [
      "Observar como você se sente ao acordar e durante o dia para conhecer seu próprio ritmo de sono.",
      "Tentar manter horários mais regulares para dormir e acordar, com flexibilidade quando a rotina exigir.",
      "Criar uma rotina tranquila antes de dormir e diminuir a exposição às telas nesse momento.",
      "Conversar com um adulto de confiança se a dificuldade para dormir durar semanas ou atrapalhar seus estudos e seu bem-estar."
    ],
    "takeaway": "Sono não é tempo perdido: é uma necessidade do corpo, e cuidar dele também é cuidar de como você vive o dia.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  },
  {
    "id": 2,
    "station": 1,
    "lesson": 2,
    "pages": "10–15",
    "pdfPages": "7–12",
    "title": "A importância de dormir bem para a saúde",
    "objectives": [
      "Relacionar o sono suficiente e de boa qualidade a funções do corpo e à aprendizagem, como memória, atenção, humor e crescimento.",
      "Valorizar o sono como parte da rotina de estudo e de cuidado, em vez de tratá-lo como tempo perdido ou recompensa adiável."
    ],
    "reading": [
      {
        "title": "O que o sono faz pelo corpo",
        "paras": [
          "Durante o sono, o corpo não desliga. O cérebro segue trabalhando e o organismo regula funções que mantêm a saúde. Nessa fase, a liberação do hormônio do crescimento, importante para o desenvolvimento e a recuperação de tecidos, fica intensa. O sono também participa do sistema de defesa, do apetite, do metabolismo, da saúde do coração e das emoções. Ele é uma necessidade da saúde física e mental.",
          "A quantidade e a qualidade do sono importam. Dormir poucas horas de vez em quando pode fazer parte da vida; quando a falta de sono vira rotina, aparecem mais cansaço, irritabilidade, dificuldade de atenção e chance de adoecer. A necessidade de horas varia com a idade. Para adolescentes de 13 a 18 anos, a orientação é de 8 a 10 horas por noite, sem transformar a noite em mais uma cobrança."
        ]
      },
      {
        "title": "Dormir também é estudar",
        "paras": [
          "A memória não termina quando a pessoa fecha o livro. Durante o sono, o cérebro revê e reorganiza experiências e conhecimentos, o que contribui para consolidar aprendizagens. O sono também tem fases, como o REM, ligado a sonhos, memórias e emoções. Isso ajuda a concentração e o humor na escola; quem dorme bem chega com mais disposição para aprender. Dormir não substitui estudar: as duas coisas trabalham juntas.",
          "Estudar até tarde e sacrificar as horas de sono costuma ser um mau negócio para o aprendizado. Telas, jogos, redes sociais e conversas podem manter o corpo alerta e encurtar a noite. Criar uma rotina que respeite o sono, o estudo e o lazer é mais eficaz do que transformar a noite em mais uma maratona de conteúdos. Se o cansaço e a dificuldade de atenção forem frequentes, vale conversar com a família e a escola e buscar orientação de saúde."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Hormônio do crescimento (GH)",
        "definition": "Mensageiro químico que participa do crescimento e da recuperação de tecidos; é liberado em quantidades importantes durante o sono."
      },
      {
        "term": "Consolidação da memória",
        "definition": "Processo pelo qual o cérebro organiza e fortalece informações aprendidas, ajudando a lembrá-las depois."
      },
      {
        "term": "Sono REM",
        "definition": "Fase do sono marcada por movimento rápido dos olhos e sonhos frequentes, que participa de memórias e emoções."
      },
      {
        "term": "Rendimento escolar",
        "definition": "Resultado do aprendizado e da participação na escola, influenciado por atenção, saúde, estudo e condições de vida."
      }
    ],
    "quiz": [
      {
        "question": "Qual afirmação sobre o sono corresponde ao que foi estudado?",
        "choices": [
          "Durante o sono, o cérebro para e o corpo descansa por completo.",
          "Durante o sono, o corpo continua trabalhando, inclusive na consolidação de memórias.",
          "O único benefício do sono é fazer a pessoa sonhar."
        ],
        "answer": 1,
        "feedback": "O cérebro não desliga: durante o sono, o corpo regula funções e o cérebro organiza informações, contribuindo para a memória e o aprendizado."
      },
      {
        "question": "Qual é o maior prejuízo de trocar as horas de sono por mais tempo de estudo na madrugada?",
        "choices": [
          "A memória pode ser prejudicada, porque a consolidação ocorre também durante o sono.",
          "O estudo rende mais, pois a pessoa fica mais tempo com o conteúdo.",
          "A única consequência é sentir fome na manhã seguinte."
        ],
        "answer": 0,
        "feedback": "A falta de sono pode reduzir a atenção e atrapalhar a consolidação do que foi estudado. Dormir bem e estudar em horários adequados trabalham juntos."
      },
      {
        "question": "Dormir regularmente bem pode contribuir para:",
        "choices": [
          "Garantir notas altas sem estudar.",
          "Substituir o tratamento de doenças.",
          "Melhorar atenção e humor e apoiar a consolidação da memória."
        ],
        "answer": 2,
        "feedback": "O sono ajuda a atenção, o humor e a memória, mas não substitui o estudo, a alimentação ou o acompanhamento de saúde. Ele faz parte do cuidado."
      }
    ],
    "care": [
      "Anotar os horários em que costuma dormir e acordar para conhecer sua rotina.",
      "Preparar o material escolar e revisar o conteúdo ao longo do dia, para não deixar tudo para a madrugada.",
      "Trocar parte do tempo de tela à noite por uma atividade calma, respeitando o ritmo da sua casa.",
      "Procurar um adulto de confiança se o cansaço ou a falta de sono atrapalharem a escola por várias semanas."
    ],
    "takeaway": "Dormir bem não compete com o estudo: é uma parte do aprendizado e do cuidado com a saúde.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  },
  {
    "id": 3,
    "station": 1,
    "lesson": 3,
    "pages": "16–19",
    "pdfPages": "13–15",
    "title": "Como criar uma rotina de sono?",
    "objectives": [
      "Explicar como o ritmo circadiano e a pressão do sono participam do ciclo sono-vigília.",
      "Experimentar escolhas de rotina que favoreçam a regularidade do sono, sem transformar esse cuidado em rigidez."
    ],
    "reading": [
      {
        "title": "Dois relógios que se equilibram",
        "paras": [
          "Não é só a hora do relógio que decide quando você tem sono. O ciclo circadiano é um ritmo interno de cerca de 24 horas que organiza o corpo e a vigília ao longo do dia. A luz é um dos sinais mais importantes: ela dá ao cérebro a pista de que é hora de acordar. Quando a claridade diminui, o cérebro aumenta a produção de melatonina, um hormônio que ajuda o corpo a reconhecer a noite. Com isso, a temperatura e o metabolismo também mudam.",
          "Existe ainda a pressão do sono. Durante o tempo acordado, uma substância chamada adenosina se acumula no cérebro; quanto mais tempo você está acordado, mais sonolência pode sentir. Durante o sono, esse acúmulo diminui. A combinação entre o ritmo interno e a pressão do sono ajuda a entender por que a mesma pessoa pode estar alerta de manhã e sonolenta à noite. Não é uma questão de só “querer”. O corpo está seguindo fatores biológicos e ambientais."
        ]
      },
      {
        "title": "Pistas para uma rotina que funcione",
        "paras": [
          "A rotina de sono funciona como um conjunto de pistas repetidas todos os dias. Tentar dormir e acordar em horários parecidos, com flexibilidade quando a vida exigir, ajuda o relógio biológico a se ajustar. Receber luz natural pela manhã e diminuir a luz forte à noite também colabora. A cafeína e outras substâncias estimulantes podem atrapalhar a noite quando usadas perto da hora de dormir. O ideal é não depender delas para lidar com o cansaço.",
          "O ambiente importa: quarto escuro, tranquilo e com temperatura confortável facilita o descanso. O mesmo vale para deixar as telas longe da cama e reservar alguns minutos para atividades calmas. Uma rotina rígida não funciona para todas as pessoas. Dia de prova, viagem ou imprevisto pode mudar os horários, e isso é normal. O esforço é uma direção, não uma cobrança. Se a dificuldade para dormir continuar, procure um adulto e orientação de saúde."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Ciclo circadiano",
        "definition": "Ritmo interno de cerca de 24 horas que organiza funções do corpo, como sono, alerta, temperatura e metabolismo."
      },
      {
        "term": "Adenosina",
        "definition": "Substância que se acumula no cérebro durante a vigília e contribui para a sensação de sono."
      },
      {
        "term": "Pressão do sono",
        "definition": "Aumento da vontade de dormir que acompanha o tempo em que a pessoa permanece acordada."
      },
      {
        "term": "Melatonina",
        "definition": "Hormônio produzido pela glândula pineal, principalmente à noite; ajuda o corpo a reconhecer a escuridão e a organizar o ritmo do sono."
      }
    ],
    "quiz": [
      {
        "question": "O que é o ciclo circadiano?",
        "choices": [
          "Um exame que mede a qualidade do sono em uma única noite.",
          "Um ritmo interno de cerca de 24 horas que organiza funções do corpo ao longo do dia e da noite.",
          "Uma técnica de relaxamento que substitui a rotina de sono."
        ],
        "answer": 1,
        "feedback": "O ciclo circadiano é o relógio biológico de cerca de 24 horas. Ele influencia sono, alerta, temperatura, metabolismo e outros processos; não é um exame nem uma técnica."
      },
      {
        "question": "O que contribui para a pressão do sono ao longo do dia?",
        "choices": [
          "A queda da temperatura do ambiente ao amanhecer.",
          "O aumento da produção de melatonina ao meio-dia.",
          "O acúmulo de adenosina enquanto a pessoa permanece acordada."
        ],
        "answer": 2,
        "feedback": "Quanto mais tempo se passa acordado, mais adenosina se acumula e maior fica a pressão do sono. A melatonina tende a aumentar quando a luz diminui."
      },
      {
        "question": "Qual hábito pode ajudar a ajustar o relógio biológico?",
        "choices": [
          "Receber luz natural pela manhã e diminuir as luzes fortes à noite.",
          "Usar telas muito luminosas até o momento de deitar.",
          "Trocar os horários de dormir e acordar completamente todos os dias."
        ],
        "answer": 0,
        "feedback": "A luz natural de dia e a diminuição das luzes à noite são pistas coerentes para o relógio biológico. Horários sempre muito diferentes e telas fortes à noite podem dificultar o ajuste."
      }
    ],
    "care": [
      "Observar seu horário habitual de dormir e acordar para conhecer seu próprio ritmo.",
      "Buscar luz natural pela manhã e diminuir as luzes fortes à noite.",
      "Reservar alguns minutos calmos antes de dormir e afastar as telas da cama.",
      "Conversar com um adulto se a dificuldade para dormir continuar por semanas."
    ],
    "takeaway": "O relógio biológico responde a sinais previsíveis. Rotina é cuidado, não castigo.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  },
  {
    "id": 4,
    "station": 1,
    "lesson": 4,
    "pages": "20–25",
    "pdfPages": "16–20",
    "title": "Hormônios do sono",
    "objectives": [
      "Identificar os principais hormônios envolvidos no ritmo do sono e explicar como seus níveis mudam ao longo do dia e da noite.",
      "Distinguir informação científica de promessas sobre melatonina e outros hormônios, evitando a automedicação."
    ],
    "reading": [
      {
        "title": "A química da noite",
        "paras": [
          "O sono não é comandado por um único interruptor. Vários mensageiros químicos participam do momento de dormir e de acordar. A melatonina é produzida pela glândula pineal e sua quantidade tende a aumentar quando a luz fica escura, sinalizando a noite para o corpo. Ela ajuda a organizar o ritmo, mas não é uma pílula mágica de sono. Já a serotonina está ligada à comunicação entre neurônios e participa de funções como humor, apetite e regulação do sono.",
          "A adenosina se acumula ao longo do dia e contribui para a sensação de cansaço. Durante o sono, esse acúmulo diminui, e o corpo pode começar o dia mais desperto. Existem ainda o cortisol e a adrenalina, ligados ao alerta e à resposta ao estresse. Em geral, seus níveis caem à noite e voltam a subir perto do amanhecer. Esse conjunto de sinais prepara o corpo para dormir e para acordar, sem funcionar como um relógio isolado de cada horário."
        ]
      },
      {
        "title": "Crescimento e equilíbrio",
        "paras": [
          "O hormônio do crescimento, também conhecido como GH, participa do crescimento e da recuperação dos tecidos. Parte de sua liberação ocorre durante o sono profundo. Por isso, dormir bem é importante para o corpo em desenvolvimento, mas não significa que dormir mais faça crescer sem limites. O corpo também regula esse processo por genética, alimentação e saúde. Não existe um horário único em que todos devem estar dormindo para garantir a liberação do GH.",
          "Algumas embalagens e sites prometem hormônios mágicos, melatonina para qualquer pessoa ou substâncias que “equilibram” o sono. Essas promessas pedem desconfiança. O uso de melatonina ou de qualquer suplemento só faz sentido com orientação de um profissional de saúde, que vai considerar idade, rotina e saúde. Hábitos de luz, horário e descanso continuam sendo a base. Se os problemas de sono são frequentes, o caminho é conversar com a família e procurar orientação, não se automedicar."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Melatonina",
        "definition": "Hormônio produzido pela glândula pineal, principalmente à noite; ajuda o corpo a reconhecer a escuridão e a organizar o ritmo do sono."
      },
      {
        "term": "Adenosina",
        "definition": "Substância que se acumula no cérebro durante a vigília e contribui para a sensação de sono."
      },
      {
        "term": "Cortisol",
        "definition": "Hormônio ligado à resposta ao estresse e ao estado de alerta, com variação ao longo do dia."
      },
      {
        "term": "Serotonina",
        "definition": "Mensageiro químico que participa da comunicação entre neurônios e de funções como humor, apetite e sono."
      }
    ],
    "quiz": [
      {
        "question": "O que acontece com a melatonina quando o ambiente fica escuro?",
        "choices": [
          "Ela diminui, para manter o cérebro alerta.",
          "Ela aumenta e ajuda o corpo a reconhecer a noite.",
          "Ela deixa de existir no organismo."
        ],
        "answer": 1,
        "feedback": "A produção de melatonina tende a aumentar quando a luz diminui. Ela é um sinal da noite e ajuda a organizar o ritmo do sono."
      },
      {
        "question": "Qual substância se acumula durante o tempo acordado e contribui para a sensação de sono?",
        "choices": [
          "Adenosina.",
          "Cortisol.",
          "Serotonina."
        ],
        "answer": 0,
        "feedback": "A adenosina se acumula enquanto a pessoa está acordada e aumenta a pressão do sono. O cortisol está mais ligado ao alerta e à resposta ao estresse."
      },
      {
        "question": "Um site promete “reduzir todos os hormônios do sono a um nível perfeito em três dias”. Qual atitude é mais crítica?",
        "choices": [
          "Comprar o produto, porque promete resultado rápido.",
          "Usar melatonina por conta própria para apressar o resultado.",
          "Desconfiar da promessa e buscar orientação profissional antes de usar qualquer produto."
        ],
        "answer": 2,
        "feedback": "Não existe um nível perfeito e igual de hormônios para todas as pessoas. Promessas rápidas ignoram variações individuais, e melatonina ou suplementos exigem orientação profissional."
      }
    ],
    "care": [
      "Manter uma rotina de luz: buscar luz natural de dia e escurecer o ambiente à noite.",
      "Não usar melatonina, suplementos ou remédios para dormir sem orientação de um profissional de saúde.",
      "Anotar quando o cansaço aparece e levar essas anotações para conversar com um adulto.",
      "Criar uma atividade calma no fim do dia, sem metas e sem comparações."
    ],
    "takeaway": "Os hormônios do sono agem em rede e respondem à luz, ao dia e à noite. Não há pílula que substitua cuidado e orientação.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  },
  {
    "id": 5,
    "station": 2,
    "lesson": 1,
    "pages": "26–27",
    "pdfPages": "21",
    "title": "Existe uma necessidade de sono para cada pessoa?",
    "objectives": [
      "Relacionar a necessidade de sono à idade e às características individuais.",
      "Reconhecer sinais de dívida de sono e valorizar uma rotina que respeite o descanso."
    ],
    "reading": [
      {
        "title": "Nem todo mundo precisa do mesmo tanto",
        "paras": [
          "Existe uma quantidade exata de sono que sirva para todas as pessoas? Não. A necessidade varia com a idade, a saúde, a genética e a rotina. Bebês, por exemplo, apresentam sono polifásico e dormem em vários períodos. Crianças e adolescentes precisam de mais horas que adultos, e cada pessoa tem um padrão próprio. Por isso, a ciência usa médias por faixa etária. Para adolescentes de 13 a 18 anos, a Academia Americana de Medicina do Sono (AASM) recomenda de 8 a 10 horas por noite.",
          "Essa referência é um ponto de partida, não uma sentença. Há quem se sinta descansado com mais horas e quem precise de menos que a média, mas isso não deve ser confundido com falta de sono. O mais importante é observar como você se sente e funciona durante o dia. Sonolência constante, irritabilidade e dificuldade de atenção podem indicar que o descanso não está suficiente. Cada corpo precisa ser ouvido."
        ]
      },
      {
        "title": "Quando a conta do sono fica negativa",
        "paras": [
          "Uma noite mais curta pode deixar marcas no dia seguinte. Quando a falta de sono se repete, o efeito se acumula: é a chamada dívida de sono. Ela pode aparecer como cansaço, esquecimento, mau humor, mais impulsividade e menos vontade de fazer atividades. Em crianças e adolescentes, isso também pode atrapalhar a aprendizagem e a convivência.",
          "Dormir mais no fim de semana pode ajudar, mas não repõe totalmente a falta dos outros dias. O corpo funciona melhor com horários mais regulares e com noite suficiente de forma consistente. Cochilos podem ser uma pausa, mas não substituem o sono da noite. Se a sonolência for forte ou constante, converse com um adulto e procure orientação de saúde."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Necessidade de sono",
        "definition": "Quantidade de sono de que cada pessoa precisa; varia com idade, saúde, rotina e características individuais."
      },
      {
        "term": "Dívida de sono",
        "definition": "Acúmulo de horas de sono a menos do que a pessoa precisa, que pode alterar o dia seguinte."
      },
      {
        "term": "Sonolência diurna",
        "definition": "Vontade intensa de dormir durante o dia, mesmo depois de uma noite de sono."
      },
      {
        "term": "Sono polifásico",
        "definition": "Padrão em que o sono acontece em vários períodos espalhados pelo dia e pela noite, comum em bebês."
      }
    ],
    "quiz": [
      {
        "question": "A afirmação “todo mundo precisa de exatamente oito horas de sono por noite” está correta?",
        "choices": [
          "Sim; precisamos de exatamente oito horas em qualquer idade.",
          "Não; a necessidade varia com a idade e as características de cada pessoa.",
          "Não; apenas crianças precisam dormir mais de oito horas."
        ],
        "answer": 1,
        "feedback": "A necessidade de sono varia. Existem médias por faixa etária, mas cada corpo tem seu padrão; os adolescentes, por exemplo, costumam precisar de 8 a 10 horas."
      },
      {
        "question": "O que é dívida de sono?",
        "choices": [
          "O acúmulo de horas de sono a menos do que a pessoa precisa.",
          "O tempo a mais de sono que uma pessoa dorme no fim de semana.",
          "Uma doença que só aparece em pessoas idosas."
        ],
        "answer": 0,
        "feedback": "Quando a falta de sono se repete, os efeitos se somam e formam uma dívida de sono. Ela pode trazer cansaço, desatenção e irritabilidade."
      },
      {
        "question": "Qual atitude combina com o cuidado com o sono?",
        "choices": [
          "Dormir até tarde todos os dias para compensar uma noite curta.",
          "Usar mais tempo de tela à noite para relaxar.",
          "Observar seus sinais de cansaço e procurar uma rotina de sono mais regular."
        ],
        "answer": 2,
        "feedback": "Regularidade e atenção aos próprios sinais ajudam a conhecer a necessidade de sono. Uma noite mais longa no fim de semana pode ajudar, mas não substitui uma rotina consistente."
      }
    ],
    "care": [
      "Observar como se sente ao acordar e durante o dia para conhecer seu padrão de sono.",
      "Tentar dormir e acordar em horários parecidos, mesmo quando a rotina muda.",
      "Se a sonolência for constante, conversar com um adulto em vez de aumentar a cafeína por conta própria.",
      "Criar pequenas pausas de descanso no dia sem deixar que um cochilo substitua a noite."
    ],
    "takeaway": "Cada corpo tem sua necessidade de sono; sono suficiente e regular faz bem, e sonolência persistente pede atenção.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  },
  {
    "id": 6,
    "station": 2,
    "lesson": 2,
    "pages": "28–29",
    "pdfPages": "22–23",
    "title": "O sono na infância",
    "objectives": [
      "Descrever como o padrão de sono se transforma da primeira infância à idade escolar.",
      "Respeitar o ritmo de desenvolvimento das crianças sem cobrar padrões iguais de sono para todos."
    ],
    "reading": [
      {
        "title": "Dos cochilos ao sono da noite",
        "paras": [
          "Nos primeiros meses de vida, o sono se espalha em vários cochilos ao longo do dia e da noite. O recém-nascido ainda não tem o relógio biológico bem ajustado ao ambiente. Por isso, acorda com frequência e alterna sono e vigília. Com o passar dos meses, o cérebro começa a usar pistas do ambiente, como a luz do dia, a escuridão da noite, a alimentação e as rotinas repetidas para organizar o ciclo de sono e vigília.",
          "Essa organização acontece aos poucos. Um bebê pode dormir mais horas à noite e menos durante o dia; depois surgem um ou dois cochilos, até que cresça e fique com um cochilo só. Grande parte das crianças chega a um padrão monofásico, com o sono concentrado à noite, por volta dos sete anos. Há variação: idade, desenvolvimento e rotina influenciam esse caminho. Pequenas diferenças não significam problema."
        ]
      },
      {
        "title": "Cada infância tem seu ritmo",
        "paras": [
          "Durante a infância, o sono tem papel importante no crescimento, na energia e na aprendizagem. Dormir bem depois de um dia de brincadeiras, escola e descobertas ajuda o corpo a se recuperar e o cérebro a organizar o que foi aprendido. Não é apenas o tempo de sono que conta: a qualidade também. Uma noite interrompida ou um ambiente inadequado podem diminuir o descanso.",
          "Cada criança tem seu ritmo e sua história. Rotinas previsíveis, como tomar banho, vestir o pijama e ouvir uma história, ajudam o corpo a reconhecer que a noite chegou. Mas esse cuidado não deve virar cobrança nem comparação entre irmãos e colegas. Se a criança tiver muita dificuldade para dormir ou sonolência intensa, a família deve buscar orientação de saúde."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Sono polifásico",
        "definition": "Padrão em que o sono acontece em vários períodos espalhados pelo dia e pela noite, comum em bebês."
      },
      {
        "term": "Sono monofásico",
        "definition": "Padrão em que a maior parte do sono acontece em um período contínuo à noite, comum em crianças maiores e adultos."
      },
      {
        "term": "Núcleo supraquiasmático",
        "definition": "Pequena região do cérebro que recebe pistas de luz e ajuda a coordenar o relógio biológico."
      },
      {
        "term": "Ciclo sono-vigília",
        "definition": "Alternância diária entre períodos de sono e de alerta, organizada pelo relógio biológico e pelos hábitos."
      }
    ],
    "quiz": [
      {
        "question": "O que caracteriza o sono polifásico dos bebês?",
        "choices": [
          "O sono acontece em vários períodos ao longo do dia e da noite.",
          "O bebê dorme somente uma vez, a noite inteira.",
          "O bebê fica acordado durante toda a noite."
        ],
        "answer": 0,
        "feedback": "Sono polifásico é o padrão em que o sono se distribui em vários períodos. Com o desenvolvimento, ele se reorganiza e se concentra mais à noite."
      },
      {
        "question": "O que ajuda um bebê a organizar o ciclo de sono e vigília?",
        "choices": [
          "Apenas a quantidade de leite que toma.",
          "Pistas repetidas, como luz do dia, escuridão da noite, alimentação e rotina.",
          "Comparar o sono do bebê com o de outras crianças."
        ],
        "answer": 1,
        "feedback": "O relógio biológico usa pistas ambientais e rotinas repetidas para se organizar. Cada criança percorre esse caminho no seu ritmo."
      },
      {
        "question": "Qual atitude é mais adequada quando uma criança está aprendendo a dormir?",
        "choices": [
          "Comparar seu sono com o dos colegas e exigir o mesmo padrão.",
          "Apressar a criança a ter um padrão monofásico antes do tempo.",
          "Oferecer uma rotina previsível e buscar orientação se as dificuldades persistirem."
        ],
        "answer": 2,
        "feedback": "Rotinas previsíveis ajudam, mas cada criança tem um ritmo. Comparações e cobranças não ensinam a dormir; dificuldades persistentes pedem orientação."
      }
    ],
    "care": [
      "Reparar no padrão de sono da criança para conhecer seu ritmo.",
      "Criar uma sequência previsível e calma antes de dormir.",
      "Evitar comparar o sono de crianças de idades ou de ritmos diferentes.",
      "Conversar com um adulto responsável se a criança tiver sonolência intensa ou dificuldade frequente para dormir."
    ],
    "takeaway": "Cada idade tem um padrão de sono; na infância, o cuidado está em oferecer rotina e respeitar o desenvolvimento.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  },
  {
    "id": 7,
    "station": 2,
    "lesson": 3,
    "pages": "30–31",
    "pdfPages": "24",
    "title": "Como é o sono nos adultos e nos idosos?",
    "objectives": [
      "Explicar como o padrão de sono muda na idade adulta e na velhice.",
      "Valorizar o descanso em todas as idades e reconhecer que alterações persistentes pedem orientação de saúde."
    ],
    "reading": [
      {
        "title": "O adulto e as tarefas do dia",
        "paras": [
          "A vida adulta costuma trazer muitas responsabilidades. Trabalho, estudos, cuidado com a família e preocupações podem fazer o sono ser reduzido ou interrompido. Ainda assim, a necessidade de descanso não desaparece: a maioria dos adultos precisa de pelo menos sete horas de sono por noite, conforme a orientação da Academia Americana de Medicina do Sono. A quantidade individual pode ser maior ou menor.",
          "Preocupações e rotinas agitadas podem dificultar o adormecimento e a continuidade do sono. Não é raro que a falta de descanso apareça como irritabilidade, cansaço e dificuldade de concentração. Por isso, cuidar do sono adulto não é luxo. Uma rotina regular, tempo longe das telas e um ambiente tranquilo podem ajudar. Quando o problema persiste, é importante procurar orientação."
        ]
      },
      {
        "title": "Na velhice, o sono também muda",
        "paras": [
          "Envelhecer não significa precisar dormir menos. O que costuma mudar é a forma do sono: ele pode ficar mais fragmentado, com mais despertares durante a noite. Nem todas as pessoas vão apresentar as mesmas alterações. Alguns fatores que podem contribuir são dores, outras condições de saúde, medicamentos e a necessidade de levantar à noite para urinar.",
          "O sono profundo tende a diminuir com o passar dos anos. Com isso, a pessoa pode acordar mais fácil e sentir sono durante o dia. Isso não deve ser tratado como simples preguiça nem como algo que sempre tem de ser aceito. Hábitos de sono saudáveis continuam importantes, e problemas persistentes merecem avaliação. Respeitar os limites do corpo e buscar ajuda quando necessário é cuidado, não fraqueza."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Fragmentação do sono",
        "definition": "Interrupção frequente do sono, com vários despertares durante a noite."
      },
      {
        "term": "Sono profundo",
        "definition": "Fase do sono em que a pessoa fica menos sensível a estímulos e o corpo se recupera."
      },
      {
        "term": "Noctúria",
        "definition": "Necessidade de acordar durante a noite para urinar."
      },
      {
        "term": "Sonolência diurna",
        "definition": "Vontade intensa de dormir durante o dia, mesmo depois de uma noite de sono."
      }
    ],
    "quiz": [
      {
        "question": "Envelhecer significa que uma pessoa passa a precisar de menos sono?",
        "choices": [
          "Sim, todos os idosos precisam dormir apenas três horas.",
          "Não: o padrão pode mudar, mas a necessidade de descanso continua.",
          "Sim, por isso sonolência diurna em idosos é sempre normal."
        ],
        "answer": 1,
        "feedback": "A necessidade de sono não desaparece com a idade. O que pode mudar é o padrão: o sono pode ficar mais fragmentado e mudar a proporção de fases."
      },
      {
        "question": "Uma alteração de sono comum na velhice é:",
        "choices": [
          "O sono nunca mais se interrompe durante a noite.",
          "A pessoa deixa de precisar de sono profundo e isso não tem relação com o envelhecimento.",
          "O sono pode ficar mais fragmentado, com mais despertares."
        ],
        "answer": 2,
        "feedback": "Com o envelhecimento, o sono pode se tornar mais fragmentado e o sono profundo pode diminuir. Essas mudanças não devem ser generalizadas para todas as pessoas."
      },
      {
        "question": "Qual atitude é adequada diante de problemas frequentes de sono em um idoso?",
        "choices": [
          "Levar a sério e buscar orientação de saúde, observando rotina e possíveis causas.",
          "Dizer que é tudo “natural da idade” e nunca buscar ajuda.",
          "Passar a tomar remédio para dormir sem orientação profissional."
        ],
        "answer": 0,
        "feedback": "Mudanças de sono são comuns, mas problemas persistentes merecem avaliação para identificar causas e cuidar com segurança, sem automedicação."
      }
    ],
    "care": [
      "Observar sinais de cansaço e sonolência no próprio adulto ou em familiares idosos.",
      "Manter rotinas de sono regulares e um ambiente tranquilo para descansar.",
      "Não usar remédios para dormir sem orientação de um profissional de saúde.",
      "Levar a sério problemas persistentes de sono e buscar avaliação."
    ],
    "takeaway": "A necessidade de sono continua em todas as idades; o padrão pode mudar, e alterações persistentes merecem cuidado.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  },
  {
    "id": 8,
    "station": 2,
    "lesson": 4,
    "pages": "32–33",
    "pdfPages": "25–26",
    "title": "O sono na adolescência",
    "objectives": [
      "Explicar como as mudanças biológicas da adolescência deslocam o horário natural do sono.",
      "Valorizar rotinas possíveis que reduzam o conflito entre o relógio biológico, a escola e a vida social."
    ],
    "reading": [
      {
        "title": "O relógio atrasa na adolescência",
        "paras": [
          "Na adolescência, o ritmo circadiano passa por mudanças. O corpo tende a produzir melatonina mais tarde e a querer dormir e acordar mais tarde do que quando somos crianças. Isso não é simples escolha nem rebeldia: faz parte do desenvolvimento. Ao mesmo tempo, a escola muitas vezes começa cedo, e o adolescente ainda precisa acompanhar a rotina da família.",
          "A distância entre esse relógio atrasado e os horários da escola pode fazer o adolescente acumular sono. Dormir até muito tarde no fim de semana parece compensar, mas só ajuda em parte e pode confundir ainda mais o ritmo. O resultado pode aparecer como sonolência, irritabilidade e menos atenção. Não é preguiça; é uma combinação entre biologia e horários."
        ]
      },
      {
        "title": "Encontrar um equilíbrio possível",
        "paras": [
          "Depois de uma noite curta, o dia custa mais. Quando isso vira rotina, os efeitos se acumulam. Para adolescentes, a recomendação da Academia Americana de Medicina do Sono é de 8 a 10 horas de sono por noite. Uma rotina possível procura aproximar os horários de dormir e acordar, busca luz natural pela manhã e reduz luzes fortes, telas e cafeína perto da hora de dormir.",
          "Nenhuma rotina se aplica igualmente a todos. Provas, viagens e compromissos familiares mudam os horários, e isso é normal. O objetivo não é a perfeição, mas criar pistas consistentes que ajudem o corpo a descansar. Se a sonolência for muito intensa ou persistir por semanas, converse com um adulto de confiança e busque orientação de saúde."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Cronotipo",
        "definition": "Tendência individual de preferir dormir e acordar em determinados horários, ligada ao relógio biológico."
      },
      {
        "term": "Atraso de fase",
        "definition": "Deslocamento do relógio do sono para horários mais tardios, comum durante a adolescência."
      },
      {
        "term": "Privação de sono",
        "definition": "Situação em que a pessoa dorme menos do que precisa, de forma prolongada, com efeitos no dia seguinte."
      },
      {
        "term": "Jet lag social",
        "definition": "Diferença entre os horários de sono dos dias de escola e dos dias livres, parecida com uma mudança de fuso."
      }
    ],
    "quiz": [
      {
        "question": "Por que muitos adolescentes sentem sono mais tarde?",
        "choices": [
          "Porque escolhem ser rebeldes.",
          "Porque o relógio biológico tende a atrasar seu horário nessa fase.",
          "Porque à noite o corpo deixa de produzir qualquer hormônio."
        ],
        "answer": 1,
        "feedback": "Na adolescência, o ritmo circadiano pode se deslocar para horários mais tardios. Isso é uma mudança biológica, que se combina com a rotina escolar e social."
      },
      {
        "question": "Qual é o efeito provável de dormir até muito tarde apenas no fim de semana?",
        "choices": [
          "Ajuda um pouco, mas não repõe totalmente o sono perdido e pode bagunçar o ritmo.",
          "Repõe integralmente todas as horas perdidas durante a semana.",
          "Não tem nenhuma relação com o relógio biológico."
        ],
        "answer": 0,
        "feedback": "Dormir a mais no fim de semana pode dar alívio pontual, mas não compensa toda a falta de sono e pode atrasar ainda mais o relógio."
      },
      {
        "question": "Qual hábito pode ajudar um adolescente a cuidar do sono?",
        "choices": [
          "Manter luzes fortes e celular na cama durante toda a noite.",
          "Praticar atividade física intensa no minuto em que vai deitar.",
          "Buscar luz natural de manhã e reduzir telas e luzes fortes antes de dormir."
        ],
        "answer": 2,
        "feedback": "A luz natural pela manhã e a redução de luzes fortes à noite ajudam o relógio biológico. Telas e atividades estimulantes perto de dormir podem dificultar o adormecimento."
      }
    ],
    "care": [
      "Observar em que horário você sente sono e quando está mais disposto.",
      "Buscar luz natural pela manhã e diminuir as luzes fortes antes de dormir.",
      "Evitar comparar seu ritmo com o dos colegas e usar a cafeína para esconder o cansaço.",
      "Conversar com um adulto se a sonolência atrapalhar a escola por várias semanas."
    ],
    "takeaway": "O relógio adolescente muda de verdade. Respeitar esse tempo e construir rotinas possíveis cuida da escola, do humor e da saúde.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  },
  {
    "id": 9,
    "station": 2,
    "lesson": 5,
    "pages": "34–35",
    "pdfPages": "27–28",
    "title": "Quais são os cronotipos do ritmo circadiano?",
    "objectives": [
      "Distinguir os cronotipos matutino, vespertino e intermediário como preferências de horário ligadas ao relógio biológico.",
      "Respeitar rotinas diferentes, sem rotular ou inferiorizar colegas por dormirem em horários distintos."
    ],
    "reading": [
      {
        "title": "Não é rebeldia: é tendência",
        "paras": [
          "Cronotipo é a tendência de cada pessoa para preferir dormir e acordar em certos horários. Quem acorda disposto cedo é chamado de matutino, como as cotovias matinais. Quem fica mais alerta à noite é vespertino, como as corujas. Muitas pessoas ficam entre os dois: são os tipos intermediários. Essa diferença faz parte do ritmo circadiano e recebe influência de fatores biológicos e também do ambiente.",
          "O cronotipo não é uma escolha consciente nem uma sentença. A idade, a rotina, a luz e os horários sociais interagem com o relógio biológico. Na adolescência, muitas pessoas se tornam mais vespertinas. Não existe um tipo melhor que outro; existem necessidades e horários diferentes. Conhecer o próprio cronotipo ajuda a planejar o dia, não a justificar tudo."
        ]
      },
      {
        "title": "Relógios diferentes, rotinas possíveis",
        "paras": [
          "Quando a escola começa cedo, quem é mais vespertino pode ter mais dificuldade para acordar e acumular sono. Isso não significa que essas pessoas sejam preguiçosas ou menos capazes. Também não significa que quem é matutino nunca sinta sono. Cansaço, atenção e humor dependem de muitos fatores, incluindo quanto tempo a pessoa realmente dormiu.",
          "Respeitar as diferenças entre cronotipos não é abrir mão de rotina. Horários mais estáveis, luz natural pela manhã e menos luzes fortes à noite ajudam qualquer pessoa a se organizar. Mudanças muito bruscas de horário não são recomendadas. Se o cansaço atrapalha a vida, converse com um adulto e procure orientação. O objetivo é cuidar do ritmo real, sem transformar rótulos em desculpa ou comparação."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Cronotipo",
        "definition": "Tendência individual de preferir dormir e acordar em determinados horários, ligada ao relógio biológico."
      },
      {
        "term": "Cronotipo matutino",
        "definition": "Tendência a acordar e ter mais disposição nos horários mais cedo do dia."
      },
      {
        "term": "Cronotipo vespertino",
        "definition": "Tendência a ter mais disposição nos horários mais tarde do dia e à noite."
      },
      {
        "term": "Cronotipo intermediário",
        "definition": "Tendência que fica entre o matutino e o vespertino, sem preferência extrema por um dos horários."
      }
    ],
    "quiz": [
      {
        "question": "O que é cronotipo?",
        "choices": [
          "Uma tendência individual para preferir certos horários de sono e de alerta.",
          "Uma doença do sono.",
          "Um exame que mede o sono à noite."
        ],
        "answer": 0,
        "feedback": "Cronotipo é a tendência de cada pessoa para determinados horários de sono e alerta. Não é uma doença nem um exame."
      },
      {
        "question": "Qual afirmação sobre os cronotipos está mais correta?",
        "choices": [
          "O tipo vespertino é sempre inferior ao matutino.",
          "Os cronotipos podem diferir e nenhum é melhor que outro.",
          "Todas as pessoas têm exatamente o mesmo cronotipo."
        ],
        "answer": 1,
        "feedback": "Existem pessoas matutinas, vespertinas e intermediárias. Os tipos não são superiores nem inferiores; também não são iguais para todo mundo."
      },
      {
        "question": "Qual atitude respeita as diferenças de cronotipo?",
        "choices": [
          "Chamar quem dorme mais tarde de preguiçoso.",
          "Exigir que todos acordem naturalmente no mesmo horário.",
          "Organizar horários possíveis, buscar luz durante o dia e reduzir a luz forte à noite."
        ],
        "answer": 2,
        "feedback": "Cuidar dos sinais de luz e de rotina ajuda qualquer pessoa. Rótulos, cobranças e comparações não resolvem as diferenças individuais."
      }
    ],
    "care": [
      "Observar em que horários você se sente mais alerta e mais sonolento.",
      "Procurar luz natural durante o dia e escurecer o ambiente à noite.",
      "Evitar usar o próprio cronotipo como desculpa para não cuidar da rotina.",
      "Respeitar o ritmo dos colegas sem transformar diferenças em rótulos."
    ],
    "takeaway": "Os cronotipos mostram que os relógios do sono funcionam em horários diferentes; nenhum tipo é melhor que outro.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  },
  {
    "id": 10,
    "station": 2,
    "lesson": 6,
    "pages": "36–39",
    "pdfPages": "29–32",
    "title": "Fases do sono",
    "objectives": [
      "Identificar as fases NREM e REM e sua organização em ciclos durante a noite.",
      "Relacionar o sono profundo e o sono REM à recuperação do corpo, à memória e às emoções, sem reduzir uma fase a uma única função."
    ],
    "reading": [
      {
        "title": "Um ciclo, várias viagens",
        "paras": [
          "Enquanto você dorme, o cérebro passa por diferentes padrões de atividade. Em cada ciclo, alternam-se o sono NREM, que é o sono não REM, e o sono REM, de movimento rápido dos olhos. O NREM tem fases leves que vão se aprofundando até um sono mais profundo. No REM, a atividade cerebral se parece com a de quem está acordado, os olhos se movem rápido e a maior parte dos sonhos aparece.",
          "Um ciclo de sono costuma durar em média entre 90 e 120 minutos e se repete várias vezes em uma noite, normalmente quatro a seis ciclos. Nas primeiras horas, o sono profundo predomina; perto do amanhecer, o REM tende a durar mais. Por isso, encurtar a noite pode significar menos tempo em algumas fases. As fases não são extras: elas se organizam como uma sequência."
        ]
      },
      {
        "title": "Cada fase tem seu papel",
        "paras": [
          "O sono profundo participa da recuperação física: os músculos relaxam e o corpo libera hormônios ligados ao crescimento e à reparação de tecidos. O sono REM contribui para a memória, para o processamento de emoções e para a retenção do que foi aprendido. Não existe uma fase para descartar e outra para guardar: o corpo precisa do conjunto.",
          "Também é normal acordar rapidamente entre um ciclo e outro e voltar a dormir sem lembrar. Se as noites forem muito curtas ou cortadas no meio, os ciclos podem não se completar. Dormir com regularidade e dar-se tempo para acordar ajuda. Problemas persistentes, como sonolência intensa, roncos altos ou dificuldade para respirar durante a noite, devem ser levados a um adulto e a um profissional de saúde."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Sono NREM",
        "definition": "Sono não REM, composto por fases leves e por sono profundo, com relaxamento e recuperação do corpo."
      },
      {
        "term": "Sono REM",
        "definition": "Fase do sono com movimentos rápidos dos olhos, sonhos frequentes e participação em memória e emoções."
      },
      {
        "term": "Ciclo do sono",
        "definition": "Sequência de fases NREM e REM que o cérebro percorre várias vezes durante a noite."
      },
      {
        "term": "Sono profundo",
        "definition": "Fase do sono em que a pessoa fica menos sensível a estímulos e o corpo se recupera."
      }
    ],
    "quiz": [
      {
        "question": "Qual é a principal característica do sono REM?",
        "choices": [
          "A pessoa fica completamente parada, sem sonhos.",
          "Ocorrem movimentos rápidos dos olhos, sonhos e atividade cerebral intensa.",
          "É a fase em que o corpo não está dormindo de verdade."
        ],
        "answer": 1,
        "feedback": "No sono REM há movimentos rápidos dos olhos, sonhos frequentes e atividade cerebral semelhante à de vigília. O corpo continua em sono."
      },
      {
        "question": "Quantos ciclos de sono costumam se repetir em uma noite?",
        "choices": [
          "Cerca de quatro a seis ciclos, em média.",
          "Nenhum; o sono é contínuo e sem fases.",
          "Um ou dois, sem se repetir."
        ],
        "answer": 0,
        "feedback": "Em uma noite regular, os ciclos de cerca de 90 a 120 minutos se repetem aproximadamente quatro a seis vezes. As proporções de NREM e REM mudam ao longo da noite."
      },
      {
        "question": "Qual afirmação precisa de correção?",
        "choices": [
          "O sono profundo participa da recuperação física.",
          "O sono REM pode estar relacionado à memória e às emoções.",
          "Como o sono profundo é a fase mais importante, o REM pode ser dispensado."
        ],
        "answer": 2,
        "feedback": "Nenhuma fase deve ser dispensada: o sono REM e o NREM têm papéis diferentes e complementares. O corpo precisa do conjunto dos ciclos."
      }
    ],
    "care": [
      "Reservar tempo suficiente para uma noite de sono completa.",
      "Criar um ambiente escuro, tranquilo e confortável para dormir.",
      "Se possível, manter horários regulares até o fim de semana.",
      "Contar a um adulto se tiver sonolência intensa, roncos altos ou dificuldade para respirar à noite."
    ],
    "takeaway": "A boa noite é um trabalho em equipe: diferentes fases, repetidas em ciclos, cuidam do corpo, da memória e das emoções.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  },
  {
    "id": 11,
    "station": 3,
    "lesson": 1,
    "pages": "40–46",
    "pdfPages": "33–39",
    "title": "Fatores que podem afetar sua qualidade do sono",
    "objectives": [
      "Identificar fatores do ambiente, da rotina e das emoções que podem alterar a qualidade do sono.",
      "Experimental cuidados possíveis diante desses fatores e pedir ajuda quando as alterações persistirem."
    ],
    "reading": [
      {
        "title": "A noite não começa só na cama",
        "paras": [
          "A qualidade de uma noite é construída ao longo do dia. Luz, barulho, temperatura, horários irregulares, telas e atividades agitadas perto da hora de dormir podem dificultar o adormecimento. As emoções também contam: preocupações, expectativas e ansiedade podem deixar a mente acelerada. Às vezes isso acontece por uma noite, como antes de uma prova. Quando vira rotina e atrapalha o dia, merece atenção.",
          "O corpo gosta de pistas previsíveis. Ambiente escuro, silencioso e confortável, horários mais regulares e uma transição calma entre o dia e a noite ajudam o relógio biológico. Do mesmo jeito, uma noite ruim ocasional não deve ser transformada em culpa. O cuidado é observar padrões e fazer ajustes possíveis, sem transformar a rotina em mais uma cobrança."
        ]
      },
      {
        "title": "Quando a preocupação ocupa a cama",
        "paras": [
          "A ansiedade é uma reação comum diante de desafios. Pode aparecer como pensamentos acelerados, sensação de tensão e dificuldade para relaxar. Em algumas noites, ela atrapalha o sono. Em outras, o cansaço pode até parecer um refúgio. Nenhuma dessas reações é motivo para julgar quem está passando por isso. O importante é não transformar sofrimento em culpa.",
          "Algumas atitudes ajudam: deixar as preocupações numa lista antes de deitar, fazer uma pausa calma e respirar devagar. Se a dificuldade de dormir for constante, se a pessoa dormir demais para evitar o dia ou se o esgotamento afetar escola e relações, é hora de procurar um adulto de confiança e orientação de saúde. Ansiedade intensa é assunto de cuidado, não de força de vontade."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Ansiedade",
        "definition": "Resposta natural do corpo a desafios ou incertezas, que pode incluir preocupação, tensão e alterações no corpo."
      },
      {
        "term": "Estresse",
        "definition": "Reação do organismo a exigências e mudanças; pode ser útil em alguns momentos e prejudicial quando é intenso ou prolongado."
      },
      {
        "term": "Rotina de sono",
        "definition": "Conjunto de horários e hábitos repetidos que ajudam o corpo a reconhecer a hora de dormir e de acordar."
      },
      {
        "term": "Ambiente de sono",
        "definition": "Características do local onde a pessoa dorme, como luz, som, temperatura e conforto."
      }
    ],
    "quiz": [
      {
        "question": "Qual das situações pode dificultar o sono de forma frequente?",
        "choices": [
          "Dormir e acordar em horários mais regulares.",
          "Terminar o dia com preocupações e telas até tarde.",
          "Manter o quarto escuro e silencioso."
        ],
        "answer": 1,
        "feedback": "Preocupações e telas perto da hora de dormir podem manter a mente e o corpo em alerta. O ambiente calmo e a rotina regular ajudam."
      },
      {
        "question": "O que fazer se a ansiedade atrapalhar o sono por semanas?",
        "choices": [
          "Ignorar e esperar que passe sozinho.",
          "Usar um remédio emprestado para dormir.",
          "Conversar com um adulto de confiança e buscar orientação de saúde."
        ],
        "answer": 2,
        "feedback": "Quando a ansiedade atrapalha o sono de forma persistente, é importante buscar apoio. Medicamentos por conta própria não são cuidado."
      },
      {
        "question": "Qual hábito pode ajudar a reduzir os fatores que atrapalham o sono?",
        "choices": [
          "Criar uma transição calma e reduzir as luzes antes de dormir.",
          "Levar celular e televisão para a cama.",
          "Tentar resolver todas as preocupações do dia durante a noite."
        ],
        "answer": 0,
        "feedback": "Baixar o ritmo e as luzes ajuda o corpo a reconhecer a noite. Também é útil organizar as preocupações antes, sem levá-las para a cama."
      }
    ],
    "care": [
      "Observar o que no ambiente e na rotina costuma atrapalhar seu sono.",
      "Escrever as preocupações antes de deitar e deixá-las para o dia seguinte.",
      "Experimentar uma pausa calma antes de dormir, respeitando suas preferências.",
      "Procurar um adulto se o sono alterado estiver afetando a escola e o bem-estar por semanas."
    ],
    "takeaway": "Noites boas também se preparam de dia; quando a dificuldade persiste, pedir ajuda é parte do cuidado.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  },
  {
    "id": 12,
    "station": 3,
    "lesson": 2,
    "pages": "47",
    "pdfPages": "40",
    "title": "O que é higiene do sono?",
    "objectives": [
      "Explicar a higiene do sono como conjunto de hábitos e condições que favorecem o descanso, não como regra ou garantia.",
      "Selecionar práticas possíveis de higiene do sono e adaptá-las à sua rotina."
    ],
    "reading": [
      {
        "title": "Preparar o corpo e o ambiente",
        "paras": [
          "Higiene do sono é o nome de um conjunto de cuidados que preparam o corpo e o ambiente para a noite. Não é uma questão de limpeza, mas de hábitos: cuidar da luz, do som, da temperatura e do conforto; criar uma rotina calma; e evitar estímulos que atrapalhem o adormecimento. É um processo cotidiano, sem receita única.",
          "Esses cuidados podem começar 30 a 60 minutos antes de dormir. Baixar as luzes, diminuir os sons, vestir roupa confortável e fazer algo tranquilo são exemplos. Evitar estudar ou usar telas na cama ajuda o cérebro a associar esse espaço ao descanso. A prática ajuda, mas não cura todos os problemas do sono. Se a dificuldade persistir, pedir orientação é importante."
        ]
      },
      {
        "title": "Cuidados que fazem sentido para você",
        "paras": [
          "Algumas escolhas simples podem apoiar a rotina: tomar banho, escovar os dentes, ouvir música calma, ler, respirar devagar ou fazer uma pausa silenciosa. Atividades físicas e dias ativos ajudam, desde que não virem exercícios intensos no último minuto antes de deitar. Refeições muito pesadas perto da noite podem causar desconforto.",
          "A higiene do sono não deve virar obsessão. Cada casa, cada família e cada pessoa tem horários, espaços e histórias diferentes. Escolher um ou dois ajustes possíveis já é começar. Música, leitura ou oração podem compor a rotina se fizerem sentido para cada um. O mais importante é cultivar um ambiente seguro e tranquilo, conversar quando necessário e procurar um profissional se o sono continuar perturbado."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Higiene do sono",
        "definition": "Conjunto de hábitos e condições que ajudam a preparar o corpo e o ambiente para uma noite de descanso."
      },
      {
        "term": "Ritual de sono",
        "definition": "Sequência repetida de ações calmas antes de dormir, que ajuda o corpo a reconhecer a chegada da noite."
      },
      {
        "term": "Ambiente de sono",
        "definition": "Características do local onde a pessoa dorme, como luz, som, temperatura e conforto."
      },
      {
        "term": "Rotina de sono",
        "definition": "Conjunto de horários e hábitos repetidos que ajudam o corpo a reconhecer a hora de dormir e de acordar."
      }
    ],
    "quiz": [
      {
        "question": "O que é higiene do sono?",
        "choices": [
          "Um sabonete especial para lavar os olhos.",
          "Um conjunto de hábitos e cuidados que favorecem o descanso.",
          "Uma regra única que garante dormir bem todas as noites."
        ],
        "answer": 1,
        "feedback": "Higiene do sono é o conjunto de hábitos e condições que ajudam a preparar o corpo e o ambiente. Não é uma regra única nem uma garantia."
      },
      {
        "question": "Qual hábito combina com a higiene do sono?",
        "choices": [
          "Preparar uma rotina calma e evitar telas na cama.",
          "Estudar na cama até o momento de dormir.",
          "Tomar muito café minutos antes de deitar."
        ],
        "answer": 0,
        "feedback": "Uma rotina calma e a associação da cama ao descanso ajudam. Levar estudo e estimulantes para a cama pode dificultar o adormecimento."
      },
      {
        "question": "Qual afirmação sobre higiene do sono é mais adequada?",
        "choices": [
          "Todas as pessoas precisam do mesmo ritual.",
          "Só funciona para quem dorme oito horas.",
          "É um conjunto de cuidados que podem ser adaptados à rotina de cada pessoa."
        ],
        "answer": 2,
        "feedback": "Higiene do sono é orientação para o cuidado, não uma receita fixa. Cada pessoa deve escolher hábitos possíveis e procurar ajuda se o problema persistir."
      }
    ],
    "care": [
      "Sugerir um ou dois ajustes de ambiente para a familia.",
      "Testar uma transição calma antes de dormir por alguns dias e observar como se sente.",
      "Evitar usar a cama para estudo ou telas, se isso for possível em sua casa.",
      "Procurar orientação se a higiene do sono não for suficiente para melhorar a qualidade das noites."
    ],
    "takeaway": "Higiene do sono é escolher pausas e condições que ajudem o corpo a descansar; não é mais uma lista de obrigações.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  },
  {
    "id": 13,
    "station": 3,
    "lesson": 3,
    "pages": "48–51",
    "pdfPages": "41–44",
    "title": "Como induzir seu sono?",
    "objectives": [
      "Reconhecer que adormecer depende de um conjunto de sinais e não de esforço ou de força de vontade.",
      "Experimentar técnicas de relaxamento e de rotina que favoreçam o adormecimento."
    ],
    "reading": [
      {
        "title": "Acalmar a mente e o corpo",
        "paras": [
          "Adormecer não acontece por ordem: quanto mais a pessoa tenta forçar, mais o sono pode fugir. O ambiente precisa convidar ao descanso. Roupas confortáveis, posição cômoda, respiração lenta, ambiente escuro e silencioso são algumas pistas. Também ajuda ter uma rotina que sinalize a chegada da noite: trocar de roupa, lavar o rosto, organizar o material e diminuir as luzes.",
          "Atividades calmas podem diminuir a agitação. Ler, ouvir música tranquila, meditar, respirar devagar, orar ou fazer palavras cruzadas são exemplos citados no livro. O ideal é escolher algo que não gire em torno de telas nem de cobranças. Não existe técnica garantida para todas as pessoas. Se algo fizer bem, pode compor a rotina; se não, não precisa virar obrigação."
        ]
      },
      {
        "title": "Quando o sono não chega",
        "paras": [
          "Escrever as preocupações antes de dormir pode ajudar a deixá-las para o dia seguinte. Uma respiração lenta e uma visualização tranquila também podem relaxar. Se em 20 minutos o sono não vier, levantar e fazer algo calmo em luz baixa, retornando à cama quando a sonolência aparecer, costuma ser mais útil que rolar na cama. O importante é não associar a cama a angústia e esforço.",
          "Alguns hábitos atrapalham: café e energéticos perto da noite, praticar atividade intensa pouco antes de dormir e usar telas na hora de deitar. Também é importante cuidar das emoções. Se a dificuldade persistir por várias semanas ou vier acompanhada de tristeza e ansiedade, procure um adulto de confiança e orientação de saúde."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Relaxamento",
        "definition": "Conjunto de ações que diminui a tensão do corpo e da mente, como respirar devagar ou ouvir música calma."
      },
      {
        "term": "Visualização",
        "definition": "Técnica que imagina cenas calmas e agradáveis para ajudar a mente a diminuir a agitação."
      },
      {
        "term": "Respiração lenta",
        "definition": "Forma de respirar com calma e atenção, que pode ajudar o corpo a reduzir o estado de alerta."
      },
      {
        "term": "Ritual de sono",
        "definition": "Sequência repetida de ações calmas antes de dormir, que ajuda o corpo a reconhecer a chegada da noite."
      }
    ],
    "quiz": [
      {
        "question": "Qual atitude pode ajudar a relaxar antes de dormir?",
        "choices": [
          "Fazer uma pausa calma, como ler ou ouvir música tranquila.",
          "Tentar dormir com raiva e prestando atenção no relógio.",
          "Usar o celular em alta luminosidade até adormecer."
        ],
        "answer": 0,
        "feedback": "Atividades calmas e sem cobrança ajudam a mente a desacelerar. Telas, tensão e preocupação com o relógio podem dificultar o sono."
      },
      {
        "question": "Se o sono não vier depois de certo tempo, uma atitude útil é:",
        "choices": [
          "Forçar mais e ficar olhando para o relógio.",
          "Levantar, fazer algo calmo em luz baixa e voltar quando a sonolência aparecer.",
          "Tomar um remédio sem orientação."
        ],
        "answer": 1,
        "feedback": "Levantar e fazer uma atividade calma evita associar a cama a esforço e angústia. Volte quando sentir sonolência; medicamentos exigem orientação."
      },
      {
        "question": "Qual afirmação sobre induzir o sono está mais correta?",
        "choices": [
          "Existe uma técnica mágica que funciona para todos.",
          "Quanto mais se tenta forçar, melhor se dorme.",
          "Técnicas de relaxamento podem ajudar, mas não substituem avaliação quando o problema persiste."
        ],
        "answer": 2,
        "feedback": "Relaxamento e rotina ajudam muitas pessoas, mas não há técnica universal. Se a dificuldade persiste ou causa sofrimento, é preciso buscar orientação."
      }
    ],
    "care": [
      "Testar uma atividade calma antes de dormir e observar se ela ajuda.",
      "Anotar preocupações no papel em vez de ficar repetindo-as na cama.",
      "Se o sono não vier, levantar por alguns minutos em vez de forçar.",
      "Buscar um adulto de confiança e orientação de saúde se a dificuldade durar semanas."
    ],
    "takeaway": "O sono não se força: ele é convidado por um ambiente calmo, uma rotina acolhedora e atenção ao próprio corpo.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  },
  {
    "id": 14,
    "station": 3,
    "lesson": 4,
    "pages": "52–53",
    "pdfPages": "45–46",
    "title": "Os inimigos do sono",
    "objectives": [
      "Identificar hábitos e condições que podem dificultar o sono.",
      "Questionar promessas de substâncias e escolhas que parecem ajudar, mas atrapalham o descanso."
    ],
    "reading": [
      {
        "title": "Hábitos que puxam a noite para longe",
        "paras": [
          "Alguns hábitos deixam o cérebro em modo de alerta. Atividades muito agitadas perto da hora de dormir, luz forte no quarto e telas na cama podem dizer ao corpo que ainda é dia. Bebidas com cafeína, como café, refrigerantes e energéticos, também podem atrapalhar. Elas são estimulantes e, para algumas pessoas, o efeito dura horas. Evitar esses estímulos perto do fim do dia é uma escolha de cuidado.",
          "Álcool e tabaco não são recursos para dormir. O álcool pode até dar a impressão inicial de relaxamento, mas costuma fragmentar o sono e tornar o descanso menos reparador. O tabaco também estimula o corpo. Nem toda tentativa de resolver o sono com substâncias ajuda. E medicamentos, suplementos e bebidas energéticas não devem ser usados sem orientação."
        ]
      },
      {
        "title": "Um quarto e um corpo que convidem ao descanso",
        "paras": [
          "O ambiente e a rotina fazem diferença. Luz excessiva, barulho e calor podem dificultar o sono. Conforto no colchão e no travesseiro, roupas adequadas e um quarto bem ventilado criam melhores condições. Comer muito e apenas minutos antes de deitar também pode causar desconforto. Não é preciso transformar cada escolha em culpa.",
          "Quando o tempo livre vira tela, o dia de estudo e trabalho pode invadir a cama. Por isso, buscar pausas, atividade física e atividades prazerosas ao longo do dia ajuda. Não é só “força de vontade”: ambiente, rotina e apoio importam. Se algo continuar atrapalhando o sono mesmo com ajustes, converse com um adulto e procure orientação de saúde."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Estimulante",
        "definition": "Substância que aumenta o estado de alerta e a atividade do corpo, como a cafeína."
      },
      {
        "term": "Cafeína",
        "definition": "Substância estimulante presente em café, chás, cacau, refrigerantes e energéticos."
      },
      {
        "term": "Álcool",
        "definition": "Substância psicoativa que pode dar sonolência, mas costuma fragmentar e piorar a qualidade do sono."
      },
      {
        "term": "Tabaco",
        "definition": "Produto derivado do tabaco que contém nicotina, substância estimulante que pode interferir no descanso."
      }
    ],
    "quiz": [
      {
        "question": "Por que o álcool não é uma boa solução para dormir?",
        "choices": [
          "Porque pode fragmentar o sono e torná-lo menos reparador.",
          "Porque garante um sono profundo e contínuo.",
          "Porque só afeta pessoas idosas."
        ],
        "answer": 0,
        "feedback": "O álcool pode dar uma sensação inicial de relaxamento, mas costuma interromper o sono e diminuir sua qualidade. Não deve ser usado como recurso para dormir."
      },
      {
        "question": "Qual afirmação sobre bebidas energéticas é a mais correta?",
        "choices": [
          "São recomendadas para adolescentes porque substituem a comida.",
          "Contêm cafeína e outros estimulantes e não são recomendadas para crianças e adolescentes.",
          "Não têm nenhum efeito sobre o sono."
        ],
        "answer": 1,
        "feedback": "Energéticos costumam concentrar cafeína, açúcar e outros estimulantes. Seu uso não é recomendado para crianças e adolescentes e pode atrapalhar o sono."
      },
      {
        "question": "Qual mudança no ambiente ajuda o descanso?",
        "choices": [
          "Deixar a luz forte acesa a noite inteira.",
          "Levar televisão e celular para a cama.",
          "Reduzir a luz e os ruídos, mantendo o quarto confortável e ventilado."
        ],
        "answer": 2,
        "feedback": "O ambiente deve oferecer condições de conforto e pouca estimulação. Luz, som e telas podem manter o cérebro em estado de alerta."
      }
    ],
    "care": [
      "Observar quais hábitos seus acontecem perto da hora de dormir.",
      "Evitar atividades muito agitadas nos minutos que antecedem a cama.",
      "Diminuir a luz e conversar com a família sobre o uso de telas no quarto.",
      "Não usar álcool, tabaco ou medicamentos para dormir; buscar orientação quando necessário."
    ],
    "takeaway": "O descanso pede ambiente e hábitos que reduzam estímulos; substâncias não substituem cuidado.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  },
  {
    "id": 15,
    "station": 3,
    "lesson": 5,
    "pages": "54–57",
    "pdfPages": "47–50",
    "title": "Cafeína: riscos e benefícios",
    "objectives": [
      "Reconhecer a cafeína como estimulante e identificar onde ela aparece.",
      "Analisar promessas de desempenho e explicar por que o consumo, sobretudo na adolescência, exige cuidado."
    ],
    "reading": [
      {
        "title": "Um estimulante em muitos lugares",
        "paras": [
          "A cafeína é uma substância estimulante encontrada em café, chás, cacau, chocolate, guaraná, refrigerantes, energéticos e até alguns medicamentos. Ela age no sistema nervoso e dificulta a ação da adenosina, substância ligada à sensação de sono e cansaço. Por isso, pode aumentar a atenção e a disposição por um tempo. Esse efeito é passageiro e não substitui o descanso.",
          "A resposta à cafeína é individual. Algumas pessoas sentem os efeitos por muitas horas; outras podem ter insônia, ansiedade, coração acelerado ou desconforto no estômago. O horário em que é consumida importa. No fim do dia, mesmo pequenas porções podem atrapalhar o adormecimento de algumas pessoas. O corpo não funciona como uma calculadora simples: mais cafeína não significa melhor desempenho."
        ]
      },
      {
        "title": "Benefício, risco e promessa",
        "paras": [
          "A cafeína tem sido estudada por seu efeito sobre alerta e rendimento. No entanto, desempenho físico e escolar não depende de um único produto. Sono, alimentação, treino e descanso também contam. Bebidas energéticas costumam concentrar cafeína, açúcar e outros estimulantes, e não são recomendadas para crianças e adolescentes. Promessas de emagrecer ou melhorar o desempenho sem esforço escondem os riscos.",
          "Se uma pessoa consome cafeína, vale reparar em quando e quanto, mesmo que não sinta os efeitos de imediato. O melhor caminho é evitar usar produtos estimulantes para compensar noites mal dormidas. Se o sono, a ansiedade ou os batimentos cardíacos estiverem alterados, converse com um adulto e busque orientação. Não é preciso ter medo de toda cafeína, mas é necessário tratá-la com responsabilidade."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Cafeína",
        "definition": "Substância estimulante presente em café, chás, cacau, refrigerantes e energéticos."
      },
      {
        "term": "Estimulante",
        "definition": "Substância que aumenta o estado de alerta e a atividade do corpo, como a cafeína."
      },
      {
        "term": "Adenosina",
        "definition": "Substância que se acumula no cérebro durante a vigília e contribui para a sensação de sono."
      },
      {
        "term": "Bebida energética",
        "definition": "Bebida que costuma conter cafeína, açúcar e outros estimulantes; não é recomendada para crianças e adolescentes."
      }
    ],
    "quiz": [
      {
        "question": "Onde a cafeína pode ser encontrada?",
        "choices": [
          "Somente em comprimidos para dormir.",
          "Em café, chás, cacau, refrigerantes, energéticos e até alguns medicamentos.",
          "Apenas em frutas e verduras frescas."
        ],
        "answer": 1,
        "feedback": "A cafeína está em muitos produtos do dia a dia, incluindo bebidas e alguns medicamentos. Ler os rótulos ajuda a reconhecer sua presença."
      },
      {
        "question": "Por que a cafeína pode atrapalhar o sono?",
        "choices": [
          "Porque reduz a ação da adenosina, uma substância ligada à sensação de sono.",
          "Porque aumenta a produção de adenosina e dá mais sono.",
          "Porque só age durante a noite."
        ],
        "answer": 0,
        "feedback": "A cafeína é um estimulante que interfere na ação da adenosina. Seu efeito pode durar horas e atrapalhar o adormecimento em algumas pessoas."
      },
      {
        "question": "Qual afirmação sobre cafeína e energéticos é mais correta?",
        "choices": [
          "Quanto mais cafeína, melhor o desempenho garantido.",
          "Energéticos são recomendados para adolescentes porque dão energia.",
          "Energéticos não são recomendados para crianças e adolescentes; mais cafeína não significa melhor desempenho."
        ],
        "answer": 2,
        "feedback": "Bebidas energéticas costumam ter cafeína, açúcar e outros estimulantes e não são recomendadas para crianças e adolescentes. Desempenho não se garante aumentando a dose."
      }
    ],
    "care": [
      "Ler os rótulos para reconhecer a cafeína e os outros estimulantes.",
      "Evitar bebidas com cafeína perto do horário de dormir.",
      "Não usar energéticos para compensar uma noite mal dormida.",
      "Conversar com um adulto se o consumo estiver atrapalhando o sono ou a saúde."
    ],
    "takeaway": "A cafeína pode ajudar a ficar alerta por algum tempo, mas não substitui descanso nem transforma desempenho em promessa.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  },
  {
    "id": 16,
    "station": 3,
    "lesson": 6,
    "pages": "58–63",
    "pdfPages": "51–55",
    "title": "Privação do sono: desperte para esse problema",
    "objectives": [
      "Diferenciar uma noite curta ocasional da privação de sono prolongada e reconhecer seus sinais.",
      "Questionar a ideia de que dormir menos é sinal de dedicação e planejar pausas de recuperação."
    ],
    "reading": [
      {
        "title": "O que é privação do sono",
        "paras": [
          "Uma noite curta de vez em quando é normal. Privação de sono é quando uma pessoa dorme repetidamente menos do que precisa. Ela pode aparecer depois de semanas de estudos na madrugada, horários irregulares, telas até tarde ou excesso de compromissos. Como os efeitos se acumulam, a pessoa pode parecer funcionar, mas com mais cansaço e menos atenção.",
          "Os sinais incluem sonolência diurna, cansaço, dificuldade de concentração e de memória, irritabilidade, alterações de humor e mais chance de acidentes. No corpo, a falta de sono pode afetar metabolismo, apetite e saúde. Dormir pouco ou com má qualidade também prejudica a aprendizagem. Não é sinal de fraqueza; é um pedido do corpo."
        ]
      },
      {
        "title": "Como romper o ciclo",
        "paras": [
          "A primeira atitude é tratar o sono como necessidade, não como tempo que sobrou. Reorganizar os horários de estudo, evitar virar a madrugada e reduzir estímulos à noite ajudam. Uma soneca curta no começo da tarde pode aliviar parte do cansaço, mas não repõe horas de sono perdidas. Nos fins de semana, atrasar muito o relógio pode piorar o ajuste.",
          "Se a privação vem de obrigações, sobrecarga ou sofrimento, é importante conversar com um adulto e pedir apoio. Dormir não deve depender só de esforço individual. Quando a sonolência persiste, a pessoa adormece em momentos inesperados ou existem sinais intensos, procure avaliação de saúde. Melhorar o sono é mudança de hábito e também de condições. Seu descanso importa."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Privação de sono",
        "definition": "Situação em que a pessoa dorme repetidamente menos do que precisa, com efeitos no corpo e na vida diária."
      },
      {
        "term": "Sonolência diurna",
        "definition": "Vontade intensa de dormir durante o dia, mesmo depois de uma noite de sono."
      },
      {
        "term": "Dívida de sono",
        "definition": "Acúmulo de horas de sono a menos do que a pessoa precisa, que pode alterar o dia seguinte."
      },
      {
        "term": "Soneca",
        "definition": "Pequeno período de sono durante o dia que pode aliviar o cansaço, sem substituir a noite."
      }
    ],
    "quiz": [
      {
        "question": "O que caracteriza a privação de sono?",
        "choices": [
          "Dormir menos do que se precisa de forma repetida, com efeitos no dia seguinte.",
          "Uma única noite mais curta, sem consequências.",
          "Dormir várias horas a mais no fim de semana."
        ],
        "answer": 0,
        "feedback": "Privação de sono é a falta repetida de sono suficiente. Uma noite curta ocasional pode acontecer, mas o efeito se acumula quando vira rotina."
      },
      {
        "question": "Qual é um sinal de privação de sono?",
        "choices": [
          "Mais energia no dia seguinte.",
          "Sonolência diurna, irritabilidade e dificuldade de atenção.",
          "Sono profundo garantido durante toda a noite."
        ],
        "answer": 1,
        "feedback": "Sonolência, mudanças de humor, menos atenção e cansaço estão entre os sinais. Eles podem ser mais intensos quando a falta de sono se acumula."
      },
      {
        "question": "Como lidar com a privação de sono?",
        "choices": [
          "Usar café para compensar e reduzir ainda mais as horas de sono.",
          "Dormir até tarde apenas no fim de semana e manter o mesmo ritmo durante a semana.",
          "Reorganizar os horários, reduzir estímulos noturnos e pedir apoio quando necessário."
        ],
        "answer": 2,
        "feedback": "A privação pede cuidado com horários e estímulos, além de apoio. A cafeína não repõe sono e dormir muito mais no fim de semana não corrige tudo."
      }
    ],
    "care": [
      "Observar há quanto tempo você vem dormindo menos do que precisa.",
      "Tentar reorganizar os horários de estudo para não virar a madrugada.",
      "Diminuir telas e estímulos perto da hora de dormir.",
      "Se a sonolência atrapalhar tarefas ou for constante, conversar com um adulto e buscar orientação de saúde."
    ],
    "takeaway": "Dormir menos não é sinal de dedicação: quando a falta de sono se acumula, o corpo pede cuidado e ajuda.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  },
  {
    "id": 17,
    "station": 4,
    "lesson": 1,
    "pages": "64–65",
    "pdfPages": "56–57",
    "title": "Qual impacto da ansiedade no sono?",
    "objectives": [
      "Explicar como a ansiedade pode alterar o momento de dormir e a qualidade da noite.",
      "Reconhecer sinais de que a ansiedade está atrapalhando o sono e indicar práticas de cuidado e apoio."
    ],
    "reading": [
      {
        "title": "Ansiedade também é do corpo",
        "paras": [
          "Sentir ansiedade diante de uma prova, uma viagem ou um problema é comum. O corpo se prepara para responder ao desafio: músculos ficam tensos, a respiração muda e a atenção fica no alerta. À noite, isso pode aparecer como pensamentos repetidos, dificuldade para adormecer ou acordar no meio da noite. Uma noite diferente não vira diagnóstico; é uma resposta possível.",
          "Quando a ansiedade é intensa ou persistente, ela pode ocupar o espaço do descanso. Algumas pessoas passam a querer dormir demais para fugir do que sentem; outras quase não conseguem dormir. Ambos merecem acolhimento. Não se trata de falta de força de vontade. Reconhecer o que acontece é o primeiro passo para buscar estratégias e apoio."
        ]
      },
      {
        "title": "Cuidar do sono e das emoções",
        "paras": [
          "Algumas atitudes podem aliviar a tensão: anotar preocupações e deixá-las para o dia seguinte, fazer uma pausa calma, respirar devagar e evitar café ou telas perto de dormir. Combinar isso com horários regulares e atividade física ajuda. Mas nenhuma técnica faz tudo sozinha. Se a ansiedade se tornar constante e atrapalhar estudos, relações e descanso, é importante conversar.",
          "Falar com um adulto de confiança não é exagero. Também pode ajudar buscar atendimento com profissional de saúde. Se houver pensamentos de se machucar ou vontade de desaparecer, procure ajuda imediatamente, com um adulto ou um serviço de emergência. O cuidado é sério e pode ser compartilhado."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Ansiedade",
        "definition": "Resposta natural do corpo a desafios ou incertezas, que pode incluir preocupação, tensão e alterações no corpo."
      },
      {
        "term": "Adrenalina",
        "definition": "Hormônio ligado ao estado de alerta e à resposta do corpo a situações de esforço ou desafio."
      },
      {
        "term": "Cortisol",
        "definition": "Hormônio ligado à resposta ao estresse e ao estado de alerta, com variação ao longo do dia."
      },
      {
        "term": "Relaxamento",
        "definition": "Conjunto de ações que diminui a tensão do corpo e da mente, como respirar devagar ou ouvir música calma."
      }
    ],
    "quiz": [
      {
        "question": "Sentir ansiedade na véspera de uma prova pode:",
        "choices": [
          "Ser uma reação comum, que em algumas pessoas atrapalha o sono por uma noite.",
          "Significar sempre um transtorno mental grave.",
          "Indicar que a pessoa não precisa dormir nunca mais."
        ],
        "answer": 0,
        "feedback": "A ansiedade é uma resposta comum a desafios. Pode atrapalhar o sono de vez em quando, mas uma noite diferente não é diagnóstico."
      },
      {
        "question": "Quando a ansiedade passa a atrapalhar o sono de forma constante, o que é mais adequado?",
        "choices": [
          "Ignorar e esperar que nunca prejudique a saúde.",
          "Conversar com um adulto de confiança e procurar orientação de saúde.",
          "Usar remédio de outra pessoa para conseguir dormir."
        ],
        "answer": 1,
        "feedback": "Se a ansiedade é constante e afeta estudos, relações e descanso, é importante buscar apoio. Remédio emprestado não é cuidado."
      },
      {
        "question": "Qual atitude pode ajudar a reduzir a tensão antes de dormir?",
        "choices": [
          "Concentrar as preocupações e repeti-las até pegarem no sono.",
          "Ficar com telas e cafeína até mais tarde.",
          "Anotar preocupações para o dia seguinte e fazer uma pausa calma."
        ],
        "answer": 2,
        "feedback": "Organizar as preocupações e diminuir estímulos ajuda a mente a desacelerar. Telas e cafeína perto da noite podem atrapalhar."
      }
    ],
    "care": [
      "Anotar uma preocupação e uma pequena ação possível para o dia seguinte.",
      "Praticar uma pausa calma, com respiração lenta, antes de dormir.",
      "Conversar com um adulto de confiança quando a ansiedade ocupar a noite.",
      "Buscar ajuda imediatamente se tiver pensamentos de se machucar ou de desaparecer."
    ],
    "takeaway": "Ansiedade também aparece no corpo. Cuidar do sono inclui acolher emoções e pedir apoio quando a tensão não passa.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  },
  {
    "id": 18,
    "station": 4,
    "lesson": 2,
    "pages": "66–69",
    "pdfPages": "58–61",
    "title": "Distúrbios do sono",
    "objectives": [
      "Distinguir alterações passageiras de sono de sinais que podem indicar um distúrbio e reconhecer a importância do diagnóstico profissional.",
      "Descrever alguns distúrbios do sono e evitar rótulos ou autodiagnóstico entre colegas."
    ],
    "reading": [
      {
        "title": "Quando o sono deixa de ser só uma noite ruim",
        "paras": [
          "Nem toda noite ruim é um distúrbio. Distúrbios do sono são alterações persistentes que podem envolver dificuldade para dormir, interrupções da respiração, movimentos ou comportamentos durante a noite e sonolência excessiva. Alguns exemplos são insônia, apneia do sono, narcolepsia, síndrome das pernas inquietas, bruxismo e paralisia do sono. O diagnóstico é clínico, feito por profissionais; não é brincadeira nem rótulo para usar com colegas.",
          "Cada distúrbio tem características diferentes. A insônia é a dificuldade persistente para adormecer ou manter o sono. A apneia do sono envolve pausas na respiração e pode provocar ronco alto e sonolência. A narcolepsia tem episódios incontroláveis de sono. A síndrome das pernas inquietas traz desconforto e vontade de mover as pernas. O bruxismo é o ato de ranger ou apertar os dentes."
        ]
      },
      {
        "title": "Buscar ajuda é cuidar",
        "paras": [
          "O tratamento varia. O bruxismo, por exemplo, é acompanhado pela odontologia; a apneia exige avaliação de saúde. Não use remédios nem conclusões de internet para se autodiagnosticar. A paralisia do sono pode assustar, mas costuma ser breve; ficar em calma e respirar devagar ajuda. Mesmo assim, quando os episódios são frequentes, vale conversar com um profissional.",
          "Alguns sinais pedem atenção: roncos altos com pausas na respiração, engasgos, sonolência incontrolável, comportamento noturno de risco ou insônia que se arrasta por meses. Conte a um adulto de confiança. Uma rotina de sono saudável ajuda, mas não substitui a avaliação. Distúrbios do sono têm tratamento e ninguém deve ser motivo de piada."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Distúrbio do sono",
        "definition": "Alteração persistente no sono que pode envolver dificuldade para dormir, respiração, movimentos ou sonolência excessiva."
      },
      {
        "term": "Apneia do sono",
        "definition": "Distúrbio em que ocorrem pausas ou reduções na respiração durante o sono, com possíveis roncos e sonolência diurna."
      },
      {
        "term": "Bruxismo",
        "definition": "Ato involuntário de ranger ou apertar os dentes, principalmente durante o sono."
      },
      {
        "term": "Narcolepsia",
        "definition": "Condição neurológica marcada por episódios intensos de sonolência e ataques de sono incontroláveis."
      }
    ],
    "quiz": [
      {
        "question": "O que é a apneia do sono?",
        "choices": [
          "Um distúrbio em que a respiração é interrompida ou reduzida várias vezes durante o sono.",
          "Um hábito de ranger os dentes à noite.",
          "Uma dificuldade passageira para pegar no sono."
        ],
        "answer": 0,
        "feedback": "A apneia do sono envolve pausas ou reduções na respiração. Pode causar ronco alto, engasgos e sonolência diurna; precisa de avaliação de saúde."
      },
      {
        "question": "Qual atitude é mais adequada diante de um suspeito distúrbio do sono?",
        "choices": [
          "Fazer piada com o colega e divulgar o caso.",
          "Evitar rotular ou autodiagnosticar e conversar com um adulto de confiança.",
          "Tomar um remédio emprestado para testar."
        ],
        "answer": 1,
        "feedback": "Distúrbios do sono merecem diagnóstico e tratamento profissional. Respeito e conversa com um adulto são o primeiro passo; remédios não devem ser usados sem orientação."
      },
      {
        "question": "Qual sinal merece atenção e conversa com um adulto?",
        "choices": [
          "Mudar de posição durante a noite.",
          "Sonhar de vez em quando.",
          "Roncar alto com pausas na respiração e engasgos."
        ],
        "answer": 2,
        "feedback": "Ronco alto com pausas na respiração e engasgos pode indicar apneia do sono e merece avaliação. Mudar de posição e sonhar são comuns."
      }
    ],
    "care": [
      "Observar seus padrões de sono sem concluir sozinho que tem um diagnóstico.",
      "Contar a um adulto de confiança sintomas que se repetem e atrapalham o dia.",
      "Evitar rir ou espalhar informações sobre o sono de colegas.",
      "Levar a rotina de sono como apoio, sem substituir a avaliação profissional."
    ],
    "takeaway": "Distúrbios do sono têm causas e tratamentos; nomear um problema exige profissional, e cuidado nunca é motivo de piada.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  },
  {
    "id": 19,
    "station": 4,
    "lesson": 3,
    "pages": "70–71",
    "pdfPages": "62–63",
    "title": "Qual a relação do sono com os transtornos emocionais?",
    "objectives": [
      "Explicar a relação bidirecional entre sono e transtornos emocionais, sem reduzir suas causas a uma única explicação.",
      "Reconhecer a importância de buscar ajuda e de não estigmatizar quem vive com transtorno mental."
    ],
    "reading": [
      {
        "title": "Quando sono e emoções se afetam",
        "paras": [
          "A relação entre o sono e os transtornos emocionais é complexa e pode ser bidirecional. Ou seja, uma pessoa com insônia pode desenvolver sintomas depressivos, e uma pessoa com depressão pode ter problemas de sono. Também existem outros fatores, como genética, ambiente, apoio social e condições de saúde. Não é correto dizer que “dormir mal causa depressão” de forma simples.",
          "A insônia é um dos problemas de sono mais associados aos transtornos emocionais. Pessoas deprimidas podem acordar cedo, dormir em excesso, ter noites pouco restauradoras e sentir muito cansaço. Depressão e ansiedade não são frescura nem falta de força de vontade. São condições de saúde que merecem cuidado profissional."
        ]
      },
      {
        "title": "Cuidado que acolhe",
        "paras": [
          "Tratar o sono pode ajudar no bem-estar, mas não substitui tratamento emocional. Da mesma forma, tratar a saúde mental pode melhorar a noite. Por isso é importante conversar com um adulto e com um profissional. Cada caso é único, e o tratamento não é igual para todos. O mais importante é não esconder o sofrimento atrás de cobranças.",
          "O que ajuda é acolher, ouvir e não julgar. Se alguém falar de morrer ou de se machucar, procure ajuda imediatamente, com um adulto ou um serviço de emergência. Também vale conhecer serviços de saúde mental e linhas de acolhimento. Pedir ajuda é um ato de cuidado e pode ser feito por qualquer pessoa."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Relação bidirecional",
        "definition": "Quando dois fatores se influenciam mutuamente: um pode afetar o outro e vice-versa."
      },
      {
        "term": "Depressão",
        "definition": "Condição de saúde que pode envolver tristeza persistente, perda de interesse, alterações de sono e energia, entre outros sinais."
      },
      {
        "term": "Transtorno emocional",
        "definition": "Condição que afeta de forma persistente emoções, pensamentos ou comportamentos e que precisa de avaliação profissional."
      },
      {
        "term": "Insônia",
        "definition": "Dificuldade persistente para adormecer, manter o sono ou sentir-se descansado, com sua origem avaliada por profissional."
      }
    ],
    "quiz": [
      {
        "question": "Como especialistas descrevem a relação entre insônia e depressão?",
        "choices": [
          "É unilateral: a depressão nunca afeta o sono.",
          "Pode ser bidirecional: uma pode influenciar a outra.",
          "A depressão é sempre causada apenas por uma noite ruim."
        ],
        "answer": 1,
        "feedback": "A relação é bidirecional e complexa. Insônia e depressão podem se influenciar, mas existem outros fatores envolvidos. Não é correto simplificar."
      },
      {
        "question": "Qual afirmação sobre pessoas com depressão é adequada?",
        "choices": [
          "Devem simplesmente ter força de vontade para dormir.",
          "A depressão não precisa de tratamento.",
          "Precisam de cuidado profissional e apoio, sem julgamento."
        ],
        "answer": 2,
        "feedback": "Depressão é uma condição de saúde que precisa de cuidado e apoio. Falta de força de vontade não explica a doença nem resolve o que ela causa."
      },
      {
        "question": "Como um colega pode ajudar alguém que sofre com sintomas depressivos?",
        "choices": [
          "Acolher, ouvir sem julgar e incentivar a busca de ajuda.",
          "Contar para todos na escola o que a pessoa sente.",
          "Dizer que a pessoa precisa dormir mais e esquecer o problema."
        ],
        "answer": 0,
        "feedback": "Acolher e incentivar ajuda é cuidado. Divulgar o que foi contado quebra a confiança, e minimizar o sofrimento não ajuda."
      }
    ],
    "care": [
      "Ouvir um colega sem julgar e não espalhar informações sobre sua saúde.",
      "Conversar com um adulto de confiança se o sono e as emoções estiverem sofrendo.",
      "Buscar ajuda imediatamente se alguém falar de se machucar ou de morrer.",
      "Lembrar que depressão e ansiedade não são frescura nem falta de força de vontade."
    ],
    "takeaway": "Sono e emoções se influenciam de forma complexa; acolher e buscar cuidado profissional é mais útil que julgar.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  },
  {
    "id": 20,
    "station": 4,
    "lesson": 4,
    "pages": "72–73",
    "pdfPages": "64–65",
    "title": "Qual a relação do sono com a obesidade?",
    "objectives": [
      "Explicar a relação de mão dupla entre sono e obesidade, sem culpar pessoas por seu corpo.",
      "Valorizar o cuidado integral com a saúde em vez de estigma, soluções de aparência ou promessas milagrosas."
    ],
    "reading": [
      {
        "title": "Uma relação de mão dupla",
        "paras": [
          "A relação entre sono e obesidade é complexa e envolve muitos fatores. Dormir pouco com frequência pode alterar hormônios que regulam fome e saciedade, como leptina e grelina, aumentar a fadiga e diminuir a disposição para se movimentar. Ao longo do tempo, isso pode contribuir para mudanças no apetite e no peso. Também influenciam a genética, a alimentação, a renda, o ambiente e outras condições.",
          "No sentido contrário, pessoas com obesidade podem ter mais dificuldade para dormir, inclusive por apneia do sono, dores ou desconforto. O excesso de tecido na região do pescoço pode contribuir para roncos e obstruções. Isso pode causar mais cansaço e alterações de apetite. Chamar essas dificuldades de falta de força de vontade é errado e não ajuda ninguém a cuidar da saúde."
        ]
      },
      {
        "title": "Cuidado sem estigma",
        "paras": [
          "Não é correto definir saúde apenas pela aparência. Pessoas com obesidade merecem respeito e cuidado. O foco deve ser saúde e qualidade de vida, não culpa. A relação com o sono é apenas uma parte; o cuidado inclui alimentação, movimento, saúde mental e acesso a serviços de saúde.",
          "Se houver sonolência, ronco alto, pausas na respiração ou dificuldade de locomoção, procure avaliação. Não use remédios ou suplementos para emagrecer. A obesidade tem muitas causas e não se resolve com promessas rápidas. Respeitar os corpos e combater o preconceito também é parte de um ambiente mais saudável para todos."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Leptina",
        "definition": "Hormônio relacionado à sensação de saciedade e ao controle da fome; sua produção pode ser influenciada pelo sono."
      },
      {
        "term": "Grelina",
        "definition": "Hormônio que participa do aumento da fome e pode variar com o sono e a alimentação."
      },
      {
        "term": "Obesidade",
        "definition": "Condição de saúde com acúmulo excessivo de gordura corporal, com múltiplos fatores e necessidade de cuidado individual."
      },
      {
        "term": "Apneia do sono",
        "definition": "Distúrbio em que ocorrem pausas ou reduções na respiração durante o sono, com possíveis roncos e sonolência diurna."
      }
    ],
    "quiz": [
      {
        "question": "O que são leptina e grelina?",
        "choices": [
          "Hormônios ligados à fome e à saciedade, que podem ser influenciados pelo sono.",
          "Dois tipos de colchão.",
          "Vírus que causam insônia."
        ],
        "answer": 0,
        "feedback": "Leptina e grelina participam da regulação da fome e da saciedade. A quantidade de sono pode influenciar esses hormônios, entre muitos outros fatores."
      },
      {
        "question": "Qual atitude é mais adequada em relação a uma pessoa com obesidade?",
        "choices": [
          "Culpá-la pela sua condição e fazer piadas.",
          "Orientá-la a usar qualquer suplemento emagrecedor.",
          "Respeitar seu corpo e incentivar um cuidado integral com a saúde."
        ],
        "answer": 2,
        "feedback": "Obesidade é multifatorial e o cuidado deve incluir saúde física e mental, além de combate ao estigma. Suplementos e promessas rápidas não substituem avaliação."
      },
      {
        "question": "Qual informação sobre a relação entre sono e obesidade é mais correta?",
        "choices": [
          "A relação é simples e de causa única.",
          "A relação pode ser de mão dupla, com vários fatores envolvidos.",
          "Dormir nunca tem relação com peso ou apetite."
        ],
        "answer": 1,
        "feedback": "A relação é complexa e bidirecional. Sono curto pode mudar apetite e disposição, e a obesidade pode dificultar o sono, especialmente por apneia."
      }
    ],
    "care": [
      "Evitar julgar colegas pelo corpo e não usar apelidos sobre peso.",
      "Cuidar do sono como parte da saúde, sem promessas de aparência.",
      "Buscar orientação de saúde se houver roncos altos, pausas na respiração ou sonolência.",
      "Desconfiar de remédios e suplementos que prometem emagrecimento rápido."
    ],
    "takeaway": "Sono e peso se influenciam de forma complexa; respeito, cuidado integral e acesso à saúde valem mais que julgamento.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  },
  {
    "id": 21,
    "station": 4,
    "lesson": 5,
    "pages": "74–77",
    "pdfPages": "66–69",
    "title": "A relação do sono com os acidentes de trânsito",
    "objectives": [
      "Relacionar a privação de sono, a sonolência e a atenção à ocorrência de acidentes de trânsito.",
      "Reconhecer os sinais de sonolência ao volante e valorizar decisões seguras no trânsito."
    ],
    "reading": [
      {
        "title": "Piscar também é um sinal",
        "paras": [
          "O sono tem relação direta com a segurança no trânsito. Privação de sono, dirigir por muitas horas sem pausa e transtornos do sono aumentam o risco de acidentes. Um cochilo de poucos segundos pode ser suficiente para perder o controle. Esses chamados microssonos são tão breves que a pessoa pode nem perceber que dormiu.",
          "O corpo avisa. Bocejos frequentes, piscadas, visão turva ou dupla, dificuldade de manter a cabeça erguida e de continuar na faixa são sinais de alerta. Se isso acontecer, o caminho é parar em local seguro e descansar. Apesar de tudo, dirigir com sono é uma decisão que coloca em risco a própria pessoa e muitas outras."
        ]
      },
      {
        "title": "Não é só questão de habilidade",
        "paras": [
          "Dirigir com sono não melhora porque a pessoa é experiente. Café, música alta e ar frio podem mascarar a sonolência por algum tempo, mas não substituem o sono. Também há outros riscos no trânsito: excesso de velocidade, uso de álcool, falta de cinto ou capacete. Sono e segurança precisam ser cuidados juntos.",
          "Quem anda como passageiro ou ciclista também pode ajudar a evitar riscos. Se você vê um motorista bocejando ou piscando demais, evite que ele siga. Não entregue o volante a alguém sonolento. A responsabilidade por um trânsito mais seguro é coletiva e começa pelo direito de descansar e de dizer “não” quando não for seguro dirigir."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Microssono",
        "definition": "Perda breve de consciência, às vezes imperceptível, que mostra que o organismo está precisando de sono."
      },
      {
        "term": "Sonolência",
        "definition": "Estado de vontade intensa de dormir ou de alerta reduzido, que pode ser perigoso em atividades como dirigir."
      },
      {
        "term": "Privação de sono",
        "definition": "Falta repetida de sono suficiente, que aumenta o cansaço e reduz a atenção."
      },
      {
        "term": "Segurança viária",
        "definition": "Conjunto de cuidados para reduzir acidentes no trânsito, como descanso, cinto, capacete e respeito às leis."
      }
    ],
    "quiz": [
      {
        "question": "Qual é o efeito do café na sonolência ao volante?",
        "choices": [
          "Pode mascarar por um tempo, mas não substitui o sono.",
          "Cura a sonolência durante toda a viagem.",
          "Torna mais rápido e seguro dirigir cansado."
        ],
        "answer": 0,
        "feedback": "A cafeína pode reduzir a percepção da sonolência por algum tempo, mas não repõe o sono. O efeito passa e a pessoa pode ficar sonolenta novamente."
      },
      {
        "question": "Qual conjunto são sinais de atenção para quem está dirigindo?",
        "choices": [
          "Sonhar e mudar de posição durante a noite.",
          "Bocejos frequentes, piscadas e dificuldade de manter a faixa.",
          "Dormir bem, acordar cedo e estar satisfeito."
        ],
        "answer": 1,
        "feedback": "Bocejos, piscadas, visão turva e sair da faixa são sinais de sonolência. O correto é parar em lugar seguro e descansar."
      },
      {
        "question": "Qual é a atitude correta ao sentir sono em uma viagem?",
        "choices": [
          "Acelerar para chegar mais rápido.",
          "Abrir a janela e continuar dirigindo sem parar.",
          "Parar em um local seguro e descansar antes de seguir."
        ],
        "answer": 2,
        "feedback": "Só o descanso resolve a sonolência. Parar em lugar seguro é a atitude responsável; malabarismos para se manter acordado não substituem o sono."
      }
    ],
    "care": [
      "Evitar dirigir com sono e combinar quem dirige em viagens.",
      "Fazer pausas em local seguro quando começar a bocejar demais.",
      "Não entrar no carro de alguém que esteja claramente sonolento.",
      "Lembrar que café e música não substituem o sono."
    ],
    "takeaway": "Sono e segurança no trânsito andam juntos: ignorar a sonolência coloca em risco muitas vidas.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  },
  {
    "id": 22,
    "station": 4,
    "lesson": 6,
    "pages": "78–81",
    "pdfPages": "70–71",
    "title": "Qual a posição ideal para dormir?",
    "objectives": [
      "Reconhecer que a posição para dormir deve ser confortável e respeitar a respiração, a coluna e o travesseiro.",
      "Avaliar escolhas de posição sem considerar que exista uma única resposta correta para todas as pessoas."
    ],
    "reading": [
      {
        "title": "A posição certa não é a mesma para todos",
        "paras": [
          "Não existe uma única posição ideal para todas as pessoas. Dormir de lado costuma ser confortável para muita gente e ajuda a manter a coluna mais alinhada. Já dormir de barriga para cima pode ser agradável, mas, para algumas pessoas, piora o ronco e a apneia. Dormir de bruços tende a forçar o pescoço, principalmente com travesseiro alto.",
          "O travesseiro certo ajuda a alinhar cabeça e ombros. De lado, ele deve preencher o espaço entre o pescoço e o colchão; de barriga para cima, não pode ficar alto demais. Uma almofada entre os joelhos também pode ajudar quem dorme de lado. A medida é o conforto com respiração livre e sem torção. Teste opções em vez de acreditar em uma regra universal."
        ]
      },
      {
        "title": "O corpo se mexe durante a noite",
        "paras": [
          "Mudar de posição durante a noite é normal. O corpo busca conforto e despertar brevemente entre ciclos é comum. É exagero exigir ficar imóvel até o amanhecer. No começo, pode ser útil experimentar uma posição confortável e ajustar o travesseiro, mas sem transformar isso em mais uma obrigação. O sono deve ser vivido, não controlado.",
          "Se acordar com muita frequência por dor, falta de ar, roncos altos ou formigamento, ou se tiver uma condição de saúde que altere a respiração, converse com um adulto e procure orientação. A posição pode ajudar, mas não cura apneia, hérnia ou outros problemas. Escolhas individuais de sono encontram acolhimento quando não transformamos o cuidado em cobrança."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Posição lateral",
        "definition": "Dormir de lado; pode ajudar a manter a coluna alinhada quando o travesseiro é adequado."
      },
      {
        "term": "Alinhamento da coluna",
        "definition": "Posição em que a coluna fica mais reta e apoiada, sem torção forçada, comum e confortável durante o sono."
      },
      {
        "term": "Apneia do sono",
        "definition": "Distúrbio em que ocorrem pausas ou reduções na respiração durante o sono, com possíveis roncos e sonolência diurna."
      },
      {
        "term": "Travesseiro",
        "definition": "Apoio para a cabeça e o pescoço durante o sono; deve preencher o espaço entre o ombro e a cabeça."
      }
    ],
    "quiz": [
      {
        "question": "O que um travesseiro adequado deve fazer?",
        "choices": [
          "Deixar o pescoço sempre inclinado para frente.",
          "Preencher o espaço entre a cabeça e o ombro e manter o pescoço confortável.",
          "Ser o mais alto possível em qualquer posição."
        ],
        "answer": 1,
        "feedback": "O travesseiro ajuda a alinhar a cabeça e o pescoço. Tamanho e altura variam com a posição e com o corpo; o mais alto não é necessariamente melhor."
      },
      {
        "question": "Qual afirmação sobre posição para dormir é mais correta?",
        "choices": [
          "Todas as pessoas devem dormir exatamente na mesma posição.",
          "De bruços sempre melhora o pescoço.",
          "Cada pessoa deve encontrar a posição confortável e adequada à sua respiração."
        ],
        "answer": 2,
        "feedback": "Não existe uma única posição ideal para todos. Conforto, respiração e alinhamento do corpo variam entre as pessoas."
      },
      {
        "question": "Mudar de posição durante a noite é sinal de problema?",
        "choices": [
          "Em geral, não: o corpo busca conforto e isso é normal.",
          "Sim, significa que a pessoa não está dormindo corretamente.",
          "Sim, e por isso todos precisam dormir com faixas; a única posição certa é de barriga para cima."
        ],
        "answer": 0,
        "feedback": "Mudar de posição durante a noite costuma ser normal. Só quando há dor ou outros sintomas frequentes isso merece avaliação."
      }
    ],
    "care": [
      "Experimentar a posição mais confortável e ajustar o travesseiro.",
      "Não usar a posição na cama como motivo para se culpar se acordar durante a noite.",
      "Evitar dormir de bruços com travesseiro alto se isso deixar o pescoço tenso.",
      "Procurar orientação se dormir mal ou acordar com falta de ar e dores frequentes."
    ],
    "takeaway": "Não há uma posição certa para todo mundo: conforto, respiração e alinhamento do corpo são os guias.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  },
  {
    "id": 23,
    "station": 4,
    "lesson": 7,
    "pages": "82–95",
    "pdfPages": "72–85",
    "title": "A escolha do colchão",
    "objectives": [
      "Reconhecer que colchão e travesseiro sustentam o conforto e o alinhamento do corpo durante o sono.",
      "Questionar a automedicação e explicar por que o cuidado com o sono exige escolhas seguras e orientação profissional."
    ],
    "reading": [
      {
        "title": "Onde o corpo passa a noite",
        "paras": [
          "Passamos cerca de um terço da vida dormindo. Por isso, colchão e travesseiro precisam oferecer conforto e sustentação. Um bom colchão cede de forma diferente conforme o corpo, sobretudo nos ombros e nos quadris, e ajuda a manter a coluna alinhada. Muito mole pode arquear as costas; muito duro pode não se adaptar às curvas do corpo.",
          "O travesseiro também ajuda. Dependendo da posição, deve preencher o espaço entre a cabeça e o ombro sem deixar o pescoço torto. Um travesseiro muito alto ou muito baixo pode causar tensão. Pode-se apoiar os joelhos ao dormir de lado. Não há um material ou medida que sirva para todos; conforto, posição e necessidades diferentes importam."
        ]
      },
      {
        "title": "Remédios para dormir: nem atalho nem vilão",
        "paras": [
          "Alguns medicamentos indutores do sono podem aliviar problemas em situações específicas, mas precisam de avaliação e prescrição profissional. Usar por conta própria, por dica de outra pessoa ou para todo mundo é perigoso. O uso inadequado pode causar sonolência durante o dia, reflexos mais lentos e queda de rendimento. Em idosos, aumenta o risco de quedas e fraturas.",
          "Alguns deles podem criar dependência e, ao parar, provocar o retorno da insônia. Por isso, a orientação é buscar o motivo do problema em vez de apenas silenciar o sintoma. Diagnóstico, tratamento e acompanhamento são diferentes de um comprimido familiar. Medicamento não é cuidado solo nem solução mágica."
        ]
      },
      {
        "title": "Álcool e outras interações",
        "paras": [
          "O álcool não é uma boa estratégia para dormir. Pode dar uma sensação inicial de sono, mas fragmenta a noite e diminui o descanso reparador. Misturar álcool com remédios para dormir é perigoso: os efeitos podem se somar e causar sedação intensa, problemas respiratórios e outros acidentes. Também não se deve compartilhar nem aceitar remédios de outras pessoas.",
          "Quem está tomando algum medicamento deve informar isso ao profissional de saúde. Só assim é possível avaliar interações e riscos. O cuidado com o sono exige pergunta, escuta e acompanhamento: nenhuma combinação de substâncias substitui essa conversa."
        ]
      },
      {
        "title": "Cuidar do sono é cuidar da vida",
        "paras": [
          "Uma noite melhor não depende de uma única escolha. Ela se constrói com ambiente seguro, rotina acolhedora, alimentação variada, movimento regular e cuidado com as emoções. O sono é uma necessidade diária de recuperação do corpo e da mente, não um prêmio que só algumas pessoas merecem.",
          "Se o problema persiste, deixe a comparação de lado e busque ajuda. Conversar com um adulto, investigar as causas e tratar com um profissional é um caminho mais seguro do que arriscar remédios por conta própria. E escolher bem colchão e travesseiro faz parte desse cuidado."
        ]
      }
    ],
    "glossary": [
      {
        "term": "Automedicação",
        "definition": "Usar medicamentos sem orientação profissional, por conta própria ou com base em informação de outra pessoa."
      },
      {
        "term": "Indutor do sono",
        "definition": "Medicamento que ajuda a induzir o sono; deve ser usado apenas com orientação e acompanhamento profissional."
      },
      {
        "term": "Efeito rebote",
        "definition": "Retorno ou piora de sintomas depois de interromper um medicamento, como a insônia ao parar um remédio para dormir."
      },
      {
        "term": "Interação medicamentosa",
        "definition": "Quando duas ou mais substâncias interferem uma na outra, alterando efeitos ou riscos."
      }
    ],
    "quiz": [
      {
        "question": "O que deve ser observado em um colchão?",
        "choices": [
          "Que seja sempre o mais duro possível.",
          "Que ceda de maneira a sustentar ombros, quadris e coluna sem deixar o corpo torto.",
          "Que dure para sempre sem precisar de cuidado."
        ],
        "answer": 1,
        "feedback": "O colchão deve oferecer conforto e apoio, adaptando-se ao corpo. Muito duro ou muito mole pode prejudicar o alinhamento da coluna."
      },
      {
        "question": "Qual afirmação sobre remédios para dormir é mais correta?",
        "choices": [
          "Pode-se usar um remédio emprestado para uma noite ruim.",
          "Quanto mais remédio, melhor sempre.",
          "Só devem ser usados com indicação e acompanhamento de profissional de saúde."
        ],
        "answer": 2,
        "feedback": "Indutores do sono exigem avaliação profissional, pois podem causar efeitos indesejados e dependência. Não devem ser usados por conta própria."
      },
      {
        "question": "Qual é o risco de misturar álcool com remédios para dormir?",
        "choices": [
          "Os efeitos podem se somar e causar sedação intensa e problemas respiratórios.",
          "O álcool aumenta a qualidade do sono e cura a insônia.",
          "Não há nenhum risco se a pessoa já estiver com sono."
        ],
        "answer": 0,
        "feedback": "A combinação de álcool e remédios pode potencializar a sedação e trazer riscos graves. Álcool também fragmenta o sono e não trata a insônia."
      }
    ],
    "care": [
      "Escolher colchão e travesseiro avaliando conforto e alinhamento do corpo.",
      "Não tomar remédio para dormir sem orientação e nunca usar o de outra pessoa.",
      "Evitar álcool como ajuda para adormecer e não misturá-lo com medicamentos.",
      "Procurar um adulto e um profissional de saúde se a insônia persistir."
    ],
    "takeaway": "Conforto, segurança e orientação profissional caminham juntos: remédio não substitui o cuidado.",
    "bncc": [
      "CG2",
      "CG8",
      "CG10"
    ]
  }
];
  const BNCC_CODES = 
{
  "CG2": {
    "code": "CG 2",
    "label": "Competência geral 2",
    "description": "Exercitar a curiosidade intelectual e recorrer à abordagem própria das ciências: investigar, refletir, analisar criticamente, imaginar, criar, testar hipóteses e resolver problemas."
  },
  "CG8": {
    "code": "CG 8",
    "label": "Competência geral 8",
    "description": "Conhecer-se, apreciar-se e cuidar da própria saúde física e emocional, reconhecendo emoções e compreendendo-se na diversidade humana."
  },
  "CG10": {
    "code": "CG 10",
    "label": "Competência geral 10",
    "description": "Agir pessoal e coletivamente com autonomia, responsabilidade, flexibilidade, resiliência e determinação, tomando decisões com base em princípios éticos, democráticos, inclusivos, sustentáveis e solidários."
  }
};
  const TOTAL = MISSIONS.length;
  const STORAGE_KEY = 'expedicao-bem-estar-livro8-v1';
  const LETTERS = 'ABCDEFGH';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const pad = (n) => String(n).padStart(2, '0');
  const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const scrollTop = () => { try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); } catch (_) { window.scrollTo(0, 0); } };

  let state = loadState();
  let currentMission = null;
  let storageOK = testStorage();

  function defaultState() { return { v: 2, answers: {}, plans: {} }; }

  function testStorage() {
    try {
      const key = '__expedicao_livro7_teste__';
      localStorage.setItem(key, '1');
      localStorage.removeItem(key);
      return true;
    } catch (_) { return false; }
  }

  function missionOf(id) { return MISSIONS.find((m) => m.id === id); }
  function stationOf(id) { return STATIONS.find((s) => s.id === id); }

  function loadState() {
    const base = defaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const data = JSON.parse(raw);
      if (!data || data.v !== 2) return base;
      MISSIONS.forEach((m) => {
        const rawAnswers = data.answers && data.answers[m.id];
        if (rawAnswers && typeof rawAnswers === 'object') {
          const a = {};
          m.quiz.forEach((q, qi) => {
            const chosen = rawAnswers[qi] !== undefined ? rawAnswers[qi] : rawAnswers[String(qi)];
            if (Number.isInteger(chosen) && chosen === q.answer) a[qi] = chosen;
          });
          if (Object.keys(a).length) base.answers[m.id] = a;
        }
        const p = data.plans && data.plans[m.id];
        if (Array.isArray(p)) {
          base.plans[m.id] = [...new Set(p.filter((i) => Number.isInteger(i) && i >= 0 && i < m.care.length))].slice(0, 2);
        }
      });
      return base;
    } catch (_) { return base; }
  }

  function saveState() {
    if (!storageOK) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function correctCount(id) {
    const m = missionOf(id); const a = state.answers[id] || {};
    return m ? m.quiz.filter((q, qi) => a[qi] === q.answer).length : 0;
  }
  function isDone(id) { const m = missionOf(id); return !!m && correctCount(id) === m.quiz.length; }
  function doneCount() { return MISSIONS.filter((m) => isDone(m.id)).length; }

  function updateProgress() {
    const done = doneCount();
    $('#progressText').textContent = `${done} de ${TOTAL}`;
    $('#progressChip').setAttribute('aria-label', `${done} de ${TOTAL} capítulos concluídos`);
    const first = MISSIONS.find((m) => !isDone(m.id));
    const start = $('#startBtn');
    if (start) start.textContent = done === TOTAL ? 'Ver meu passaporte' : (done === 0 ? 'Começar pelo capítulo 1' : (first ? `Continuar pelo capítulo ${first.id}` : 'Ver meu passaporte'));
    const fill = $('#passportFill');
    if (fill) fill.style.width = `${Math.round(done / TOTAL * 100)}%`;
  }

  function cardFor(m) {
    const correct = correctCount(m.id); const done = correct === m.quiz.length;
    return `<li><button type="button" class="mission-card${done ? ' is-done' : ''}" data-mission="${m.id}" aria-label="Capítulo ${m.id}: ${esc(m.title)}. ${correct} de ${m.quiz.length} desafios corretos. ${done ? 'Concluído.' : 'Não concluído.'}"><span class="mission-num" aria-hidden="true">${pad(m.id)}</span><span class="mission-copy"><span class="mission-title">${esc(m.title)}</span><span class="mission-pages">p. ${esc(m.pages)} <span aria-hidden="true">•</span> <span class="mission-count">${correct}/${m.quiz.length} desafios</span></span></span><span class="mission-state" aria-hidden="true">${done ? '✓' : '→'}</span></button></li>`;
  }

  function renderMap() {
    $('#stations').innerHTML = STATIONS.map((st) => {
      const list = MISSIONS.filter((m) => m.station === st.id).map(cardFor).join('');
      return `<section class="station" data-station="${st.id}" aria-labelledby="station-title-${st.id}"><header class="station-head"><span class="station-num" aria-hidden="true">${pad(st.id)}</span><div><p class="eyebrow">${esc(st.kicker)}</p><h3 id="station-title-${st.id}">${esc(st.title)}</h3><p>${esc(st.summary)}</p></div></header><ol class="mission-grid">${list}</ol></section>`;
    }).join('');
    updateProgress();
  }

  function showFeedback(ok, text) {
    const el = $('#missionFeedback');
    el.textContent = text;
    el.classList.toggle('is-correct', ok);
    el.classList.toggle('is-wrong', !ok);
  }

  function renderReading(m) {
    $('#missionObjectives').innerHTML = m.objectives.map((o) => `<li>${esc(o)}</li>`).join('');
    $('#missionReadingPages').textContent = m.pages;
    $('#missionReading').innerHTML = m.reading.map((section) => `<section class="reading-section"><h3>${esc(section.title)}</h3>${section.paras.map((p) => `<p>${esc(p)}</p>`).join('')}</section>`).join('');
    $('#missionGlossary').innerHTML = m.glossary.map((g) => `<div class="glossary-item"><dt>${esc(g.term)}</dt><dd>${esc(g.definition)}</dd></div>`).join('');
    $('#missionBncc').innerHTML = m.bncc.map((key) => {
      const item = BNCC_CODES[key];
      if (!item) return '';
      return `<li class="bncc-item"><span class="bncc-code">${esc(item.code)}</span><span class="bncc-info"><strong>${esc(item.label)}</strong><br>${esc(item.description)}</span></li>`;
    }).join('');
  }

  function renderQuiz(m) {
    const answers = state.answers[m.id] || {};
    $('#missionQuiz').innerHTML = m.quiz.map((q, qi) => {
      const solved = answers[qi] === q.answer;
      const qid = `quiz-${m.id}-${qi}`;
      const choices = q.choices.map((choice, ci) => {
        const correct = solved && ci === q.answer;
        return `<button type="button" class="quiz-choice${correct ? ' is-correct' : ''}" data-question="${qi}" data-choice="${ci}"${solved ? ' disabled' : ''}${correct ? ` aria-label="Resposta correta: ${esc(choice)}"` : ''}><span class="choice-letter" aria-hidden="true">${LETTERS[ci]}</span><span>${esc(choice)}</span>${correct ? '<span class="choice-status" aria-hidden="true">✓</span>' : ''}</button>`;
      }).join('');
      return `<article class="quiz-item${solved ? ' is-solved' : ''}" data-question="${qi}"><div class="quiz-item-head"><span class="quiz-number">Desafio ${qi + 1}</span>${solved ? '<span class="quiz-done">✓ corrigido</span>' : ''}</div><h3 id="${qid}">${esc(q.question)}</h3><div class="quiz-choices" role="group" aria-labelledby="${qid}">${choices}</div>${solved ? `<p class="quiz-item-feedback" tabindex="-1">${esc(q.feedback)}</p>` : ''}</article>`;
    }).join('');
  }

  function renderPlan(m) {
    const chosen = state.plans[m.id] || [];
    $('#missionPlanOptions').innerHTML = m.care.map((text, i) => `<label class="plan-option"><input type="checkbox" data-care="${i}"${chosen.includes(i) ? ' checked' : ''}><span>${esc(text)}</span></label>`).join('');
    updatePlanSummary(m);
  }

  function updatePlanSummary(m, override) {
    const count = (state.plans[m.id] || []).length;
    const el = $('#missionPlanSummary');
    if (override) el.textContent = override;
    else if (count === 0) el.textContent = 'Nenhum cuidado marcado. Você pode voltar depois ou este plano pode ficar em branco.';
    else if (count === 1) el.textContent = 'Você escolheu 1 cuidado. Pode trocar quando quiser.';
    else el.textContent = 'Você escolheu 2 cuidados. Pode trocar quando quiser.';
  }

  function answerQuestion(qi, ci) {
    if (currentMission === null) return;
    const m = missionOf(currentMission); const q = m.quiz[qi];
    const previous = state.answers[m.id] || {};
    if (previous[qi] === q.answer) return;
    if (ci === q.answer) {
      previous[qi] = ci; state.answers[m.id] = previous;
      saveState(); renderQuiz(m); updateProgress(); renderMap();
      const done = isDone(m.id);
      if (done) {
        $('#missionTakeaway').hidden = false;
        $('#missionTakeawayText').textContent = m.takeaway;
        showFeedback(true, `Você concluiu os ${m.quiz.length} desafios! Leia a frase para guardar e escolha um cuidado possível.`);
      } else {
        showFeedback(true, `Desafio ${qi + 1} de ${m.quiz.length} corrigido.`);
      }
      const inline = $('#missionQuiz').querySelector(`.quiz-item[data-question="${qi}"] .quiz-item-feedback`);
      if (inline) inline.focus({ preventScroll: true });
      else $('#missionFeedback').focus({ preventScroll: true });
    } else {
      const button = $('#missionQuiz').querySelector(`[data-question="${qi}"][data-choice="${ci}"]`);
      if (button) { button.classList.add('is-wrong'); button.setAttribute('aria-label', `Resposta incorreta: ${q.choices[ci]}`); }
      showFeedback(false, 'Ainda não. Releia a leitura ampliada e tente outra alternativa.');
    }
  }

  function pausePodcast() {
    $$('.podcast-video, .podcast-audio').forEach((v) => { try { v.pause(); } catch (_) {} });
  }

  function openMission(id, opts) {
    const m = missionOf(Number(id));
    if (!m) return;
    currentMission = m.id;
    const st = stationOf(m.station);
    $('#mapView').hidden = true; $('#passportView').hidden = true; $('#missionView').hidden = false;
    $('#progressChip').hidden = false;
    $('#missionStation').textContent = st.kicker + ' · ' + st.title;
    $('#missionProgress').textContent = `Capítulo ${m.id} de ${TOTAL}`;
    $('#missionTitle').textContent = m.title;
    $('#missionMeta').textContent = `Capítulo ${m.id} • p. ${m.pages} • leitura ampliada e 3 desafios`;
    renderReading(m); renderQuiz(m); renderPlan(m);
    $('#missionGlossaryDetails').open = false;
    $$('.transcript-details').forEach((d) => { d.open = false; });
    $('#missionFeedback').textContent = '';
    $('#missionFeedback').className = 'quiz-feedback';
    const done = isDone(m.id); const solved = correctCount(m.id);
    if (done) showFeedback(true, 'Você já concluiu esta missão. Pode reler e revisar os desafios quando quiser.');
    else if (solved > 0) showFeedback(true, `Você já acertou ${solved} de ${m.quiz.length} desafios. Continue de onde parou.`);
    $('#missionTakeaway').hidden = !done;
    $('#missionTakeawayText').textContent = done ? m.takeaway : '';





























    $$('.podcast-box').forEach((box) => { box.hidden = Number(box.dataset.podcastFor) !== m.id; });
    pausePodcast();
    $('#prevMission').disabled = m.id === 1;
    $('#nextMission').textContent = m.id === TOTAL ? 'Ver passaporte →' : 'Próximo capítulo →';
    document.title = `Capítulo ${m.id} — ${m.title} • Livro 8 ANO`;
    scrollTop();
    if (!opts || opts.focus !== false) window.setTimeout(() => $('#missionTitle')?.focus({ preventScroll: true }), 50);
  }

  function showMap(opts) {
    currentMission = null; pausePodcast();
    $('#missionView').hidden = true; $('#passportView').hidden = true; $('#mapView').hidden = false;
    $('#progressChip').hidden = true;
    renderMap();
    document.title = 'Livro 8 ANO — Expedição Bem-Estar';
    scrollTop();
    if (!opts || opts.focus !== false) window.setTimeout(() => $('#mapTitle')?.focus({ preventScroll: true }), 50);
  }

  function showPassport() {
    currentMission = null; pausePodcast();
    $('#mapView').hidden = true; $('#missionView').hidden = true; $('#passportView').hidden = false;
    $('#progressChip').hidden = false;
    const done = doneCount();
    $('#passportCount').textContent = done === 0 ? 'Você ainda não concluiu nenhum capítulo. Escolha uma missão no mapa para começar.' : `Você visitou e concluiu ${done} de ${TOTAL} capítulos.`;
    $('#passportFill').style.width = `${Math.round(done / TOTAL * 100)}%`;
    const list = $('#passportList');
    if (done === 0) {
      list.innerHTML = '<p class="passport-empty">Seu passaporte está em branco por enquanto. Cada capítulo concluído deixa uma marca aqui.</p>';
    } else {
      const doneMissions = MISSIONS.filter((m) => isDone(m.id));
      list.innerHTML = '<h2 class="passport-list-title">Capítulos do seu percurso</h2><ol class="passport-list">' + doneMissions.map((m) => `<li><span class="passport-check" aria-hidden="true">✓</span><span><strong>${esc(m.title)}</strong> <span>(${esc(m.pages)})</span></span></li>`).join('') + '</ol>';
    }
    document.title = 'Meu passaporte • Livro 8 ANO';
    scrollTop();
    window.setTimeout(() => $('#passportTitle')?.focus({ preventScroll: true }), 50);
  }

  function renderAnswerKey() {
    const host = $('#answerKey');
    if (!host) return;
    host.innerHTML = STATIONS.map((st) => {
      const missions = MISSIONS.filter((m) => m.station === st.id);
      const items = missions.map((m) => {
        const questions = m.quiz.map((q, qi) => `<li><p class="answer-question">${esc(q.question)}</p><p><strong>Resposta ${LETTERS[q.answer]}:</strong> ${esc(q.choices[q.answer])}. ${esc(q.feedback)}</p></li>`).join('');
        return `<details class="answer-chapter"><summary>${m.id}. ${esc(m.title)}</summary><ol class="answer-list">${questions}</ol></details>`;
      }).join('');
      return `<details class="teacher-details"><summary>${esc(st.kicker)} — ${esc(st.title)} (${missions.length} capítulos)</summary>${items}</details>`;
    }).join('');
  }

  function switchView(view) {
    if (view !== 'student' && view !== 'teacher') return;
    const isTeacher = view === 'teacher';
    $('#view-student').hidden = isTeacher; $('#view-teacher').hidden = !isTeacher;
    $('#tab-student').setAttribute('aria-selected', String(!isTeacher)); $('#tab-teacher').setAttribute('aria-selected', String(isTeacher));
    $('#tab-student').tabIndex = isTeacher ? -1 : 0; $('#tab-teacher').tabIndex = isTeacher ? 0 : -1;
    const toggle = $('#mobileViewToggle');
    toggle.textContent = isTeacher ? 'Aluno(a)' : 'Professor(a)';
    toggle.setAttribute('aria-label', isTeacher ? 'Voltar à visão do aluno' : 'Abrir área do professor');
    document.body.dataset.view = view;
    if (isTeacher) pausePodcast();
    scrollTop();
    if (isTeacher) window.setTimeout(() => $('#teacherTitle')?.focus({ preventScroll: true }), 50);
    else window.setTimeout(() => ($('#missionView').hidden ? $('#mapTitle') : $('#missionTitle'))?.focus({ preventScroll: true }), 50);
  }

  function openReset() {
    const dialog = $('#resetDialog');
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') { if (!dialog.open) dialog.showModal(); }
    else if (window.confirm('Apagar seu progresso neste dispositivo?')) resetAll();
  }

  function resetAll() {
    state = defaultState(); saveState(); renderMap(); showMap({ focus: false }); switchView('student');
    const toast = $('#toast');
    if (toast) { toast.textContent = 'Expedição reiniciada. Um novo caminho espera por você.'; toast.classList.add('is-visible'); window.setTimeout(() => toast.classList.remove('is-visible'), 4200); }
  }

  function initEvents() {
    $('#headerMapBtn').addEventListener('click', () => { switchView('student'); showMap(); });
    $('#tab-student').addEventListener('click', () => switchView('student'));
    $('#tab-teacher').addEventListener('click', () => switchView('teacher'));
    $('#mobileViewToggle').addEventListener('click', () => switchView(document.body.dataset.view === 'teacher' ? 'student' : 'teacher'));
    const tabList = $('.view-tabs');
    if (tabList) tabList.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const target = event.key === 'ArrowLeft' || event.key === 'Home' ? 'student' : 'teacher';
      switchView(target); (target === 'teacher' ? $('#tab-teacher') : $('#tab-student')).focus();
    });
    $('#stations').addEventListener('click', (event) => { const card = event.target.closest('[data-mission]'); if (card) openMission(Number(card.dataset.mission)); });
    $('#startBtn').addEventListener('click', () => {
      if (doneCount() === TOTAL) showPassport();
      else { const next = MISSIONS.find((m) => !isDone(m.id)) || MISSIONS[0]; openMission(next.id); }
    });
    $('#passportBtn').addEventListener('click', showPassport);
    $('#passportBack').addEventListener('click', () => showMap());
    $('#backToMap').addEventListener('click', () => showMap());
    $('#prevMission').addEventListener('click', () => { if (currentMission && currentMission > 1) openMission(currentMission - 1); });
    $('#nextMission').addEventListener('click', () => { if (currentMission === null) return; if (currentMission < TOTAL) openMission(currentMission + 1); else showPassport(); });
    $('#missionQuiz').addEventListener('click', (event) => {
      const b = event.target.closest('button[data-choice]');
      if (b && !b.disabled) answerQuestion(Number(b.dataset.question), Number(b.dataset.choice));
    });
    $('#missionPlanOptions').addEventListener('change', (event) => {
      if (currentMission === null) return;
      const m = missionOf(currentMission); const input = event.target.closest('input[data-care]');
      if (!input) return;
      const chosen = [...(state.plans[m.id] || [])]; const i = Number(input.dataset.care);
      if (input.checked) {
        if (chosen.length >= 2) { input.checked = false; updatePlanSummary(m, 'Você pode escolher no máximo 2 cuidados. Desmarque um para escolher outro.'); return; }
        if (!chosen.includes(i)) chosen.push(i);
      } else { const pos = chosen.indexOf(i); if (pos >= 0) chosen.splice(pos, 1); }
      chosen.sort((a, b) => a - b); state.plans[m.id] = chosen; saveState(); updatePlanSummary(m);
    });
    $('#printPassportBtn').addEventListener('click', () => { document.body.classList.add('printing-passport'); window.print(); });
    window.addEventListener('afterprint', () => document.body.classList.remove('printing-passport'));
    $('#resetBtn').addEventListener('click', openReset);
    $('#cancelReset').addEventListener('click', () => $('#resetDialog').close('cancel'));
    $('#confirmReset').addEventListener('click', () => { $('#resetDialog').close('confirm'); resetAll(); });
    $('#resetDialog').addEventListener('click', (event) => { if (event.target === event.currentTarget) event.currentTarget.close('cancel'); });
  }

  function init() {
    if (!storageOK) $('#storageNotice').hidden = false;
    renderMap(); renderAnswerKey(); initEvents();
    document.documentElement.dataset.app = 'ready';
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

// No pacote offline (6-ano/index.html etc.), a marca volta ao portal local.
(function () {
  if (location.protocol !== 'file:' || !/\/[6789]-ano\/index\.html$/i.test(location.pathname)) return;
  document.querySelectorAll('a[data-escola-saudavel]').forEach((link) => {
    link.href = '../index.html#topo';
  });
})();
