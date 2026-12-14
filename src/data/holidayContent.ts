import type { HolidayContent, HolidayRuleDefinition } from "../lib/holidayTypes";
import { COUNTRIES } from "./countries";
import { SHARED_HOLIDAY_CONTENT } from "./sharedHolidayContent";

export const HOLIDAY_CONTENT: Record<string, HolidayContent> = {
  "new-years-day": {
    summary:
      "O Dia de Ano Novo marca o início do ano civil do calendário gregoriano e é um feriado público em todos os oito países cobertos aqui.",
    about:
      "O Dia de Ano Novo é o primeiro dia do ano civil no calendário Gregoriano. É um feriado público nos Estados Unidos, Reino Unido, Canadá, Austrália, França, Alemanha, Itália e Índia, embora os costumes locais variem amplamente.",
    history:
      "A data 1 de janeiro vem do calendário romano; grande parte da Europa adotou-a como início do ano durante os períodos medievais e iniciais do período moderno.",
    planning:
      "Bancos, escritórios governamentais e muitas empresas fecham, e o transporte costuma operar com um horário reduzido. Reserve viagens e consultas com antecedência se precisar de algo em torno ou em 1º de janeiro.",
  },
  "mlk-day": {
    summary:
      "O Dia de Martin Luther King Jr. homenageia o líder dos direitos civis e cai na terceira segunda-feira de janeiro.",
    about:
      "O Dia de Martin Luther King Jr. é um feriado federal dos EUA que homenageia a vida e a obra do líder dos direitos civis. É observado na terceira segunda-feira de janeiro, próximo ao seu aniversário em 15 de janeiro.",
    history:
      "O feriado foi sancionado em lei federal em 1983 e foi observado pela primeira vez em 1986; tornou-se um dia nacional de serviço em 1994.",
    planning:
      "Repartições federais, escolas e muitos bancos fecham. É uma boa data para verificar antes de marcar negócios governamentais ou uma entrega nos EUA.",
  },
  "presidents-day": {
    summary:
      "O Presidents' Day cai na terceira segunda-feira de fevereiro e homenageia os presidentes dos EUA, especialmente George Washington e Abraham Lincoln.",
    about:
      "O Presidents' Day é um feriado federal dos EUA observado na terceira segunda-feira de fevereiro. Começou como uma celebração do aniversário de George Washington e agora homenageia a instituição da presidência de forma mais ampla.",
    history:
      "O Uniform Monday Holiday Act transferiu a data para uma segunda-feira em 1971, e muitos estados também usam o dia para homenagear Abraham Lincoln.",
    planning:
      "Espere que escritórios federais, correios e muitas escolas estejam fechados. Varejistas costumam promover liquidações de fim de semana longo, então tempos de entrega e viagem podem ser mais movimentados do que o usual.",
  },
  "memorial-day": {
    summary:
      "O Memorial Day é o dia de memória dos militares dos EUA que morreram em serviço, observado na última segunda-feira de maio.",
    about:
      "O Memorial Day homenageia os membros das forças armadas dos EUA que morreram enquanto serviram. É observado na última segunda-feira de maio e é frequentemente tratado como o início não oficial do verão.",
    history:
      "O feriado cresceu a partir das cerimônias de Decoration Day realizadas após a Guerra Civil Americana e tornou-se um feriado federal em 1971.",
    planning:
      "Repartições governamentais e muitas empresas fecham. Estradas e aeroportos costumam ficar movimentados, e alguns serviços operam em horário de feriado.",
  },
  juneteenth: {
    summary:
      "O Juneteenth marca o fim da escravidão nos Estados Unidos e é observado em 19 de junho.",
    about:
      "O Juneteenth National Independence Day comemora o anúncio da abolição da escravidão em Galveston, Texas, em 19 de junho de 1865. Tornou-se um feriado federal dos EUA em 2021.",
    history:
      "A data havia sido celebrada em Texas e outros estados mais de um século antes de ser reconhecida nacionalmente.",
    planning:
      "Repartições federais e muitos bancos fecham. Eventos comunitários e desfiles são comuns, então verifique a programação local se planejar assistir.",
  },
  "independence-day-us": {
    summary:
      "O Dia da Independência celebra a adoção da Declaração de Independência dos EUA em 4 de julho de 1776.",
    about:
      "O Dia da Independência é o dia nacional dos Estados Unidos. Marca a adoção da Declaração de Independência e é celebrado com fogos de artifício, desfiles e encontros familiares.",
    history:
      "O Congresso Continental adotou a Declaração em 4 de julho de 1776, e a data tornou-se um feriado federal em 1870.",
    planning:
      "Repartições federais e muitas empresas fecham. Quando 4 de julho cai em fim de semana, o feriado federal observado muda para o dia útil mais próximo.",
  },
  "labor-day-us": {
    summary:
      "O Labor Day homenageia os trabalhadores e é observado na primeira segunda-feira de setembro nos Estados Unidos.",
    about:
      "O Labor Day é um feriado federal dos EUA dedicado às conquistas sociais e econômicas dos trabalhadores. Cai na primeira segunda-feira de setembro e é frequentemente visto como o fim da estação do verão.",
    history:
      "O primeiro desfile do Labor Day foi realizado em Nova York em 1882, e o feriado tornou-se lei federal em 1894.",
    planning:
      "Muitas escritórios, escolas e bancos fecham, e viagens de fim de semana longo são comuns. Verifique o horário de funcionamento antes de planejar suas tarefas.",
  },
  "columbus-day": {
    summary:
      "O Columbus Day é um feriado federal dos EUA observado na segunda segunda-feira de outubro.",
    about:
      "O Columbus Day comemora a chegada de Cristóvão Colombo às Américas em 1492. É observado na segunda segunda-feira de outubro e é conhecido por nomes diferentes em alguns estados e cidades.",
    history:
      "Tornou-se um feriado federal em 1937 e foi movido para uma segunda-feira pelo Uniform Monday Holiday Act em 1971.",
    planning:
      "Repartições federais e alguns bancos fecham, mas as observâncias estaduais e locais variam. Confirme localmente antes de confiar em um fechamento.",
  },
  "veterans-day": {
    summary:
      "O Veterans Day homenageia todos que serviram nas forças armadas dos EUA e é observado em 11 de novembro.",
    about:
      "O Veterans Day presta homenagem a todos que serviram na força militar dos EUA, em tempo de guerra ou paz. É observado em 11 de novembro, o aniversário do armistício que encerrou a Primeira Guerra Mundial.",
    history:
      "Começou como Armistice Day em 1919 e foi renomeado Veterans Day em 1954.",
    planning:
      "Repartições federais e muitas escolas fecham. Quando 11 de novembro cai em fim de semana, o feriado federal observado muda para um dia útil próximo.",
  },
  "thanksgiving-us": {
    summary:
      "O Thanksgiving Day é um feriado federal dos EUA celebrado na quarta quinta-feira de novembro.",
    about:
      "O Thanksgiving Day é um feriado nacional centrado em gratidão e refeições compartilhadas. Cai na quarta quinta-feira de novembro e é seguido pela Black Friday.",
    history:
      "A data moderna foi fixada pelo Congresso em 1941, baseando-se em colheitas anteriores e proclamas presidenciais.",
    planning:
      "A maioria dos escritórios, escolas e bancos fecham, e as viagens são intensas nos dias antes e depois. Programações de supermercado e entrega podem mudar.",
  },
  christmas: {
    summary:
      "O Natal é celebrado em 25 de dezembro e é um feriado público em todos os oito países cobertos aqui.",
    about:
      "O Natal marca a celebração cristã do nascimento de Jesus e é um feriado público nos Estados Unidos, Reino Unido, Canadá, Austrália, França, Alemanha, Itália e Índia. Muitas pessoas também o tratam como um feriado familiar secular.",
    history:
      "25 de dezembro tem sido associado ao Natal desde pelo menos o quarto século, e a data tornou-se parte fixa do calendário ocidental.",
    planning:
      "A maioria dos escritórios, bancos e muitas lojas fecham ou operam com horário reduzido. Redes de viagem e entrega ficam especialmente movimentadas na semana antes do Natal.",
  },
  "good-friday": {
    summary:
      "Sexta-feira Santa é a sexta-feira anterior ao Domingo de Páscoa e um feriado público em vários dos países cobertos aqui.",
    about:
      "Sexta-feira Santa comemora a crucificação de Jesus e cai dois dias antes do Domingo de Páscoa. É um feriado público no Reino Unido, Canadá, Alemanha e Índia.",
    history:
      "A data está ligada ao calendário móvel da Páscoa, então cai entre o final de março e o final de abril.",
    planning:
      "Muitos escritórios, bancos e escolas fecham. Em alguns países, lojas e restaurantes permanecem abertos, mas funcionam com horário de domingo ou feriado.",
  },
  "easter-monday": {
    summary:
      "A Segunda-feira de Páscoa é a segunda-feira após o Domingo de Páscoa e um feriado público no Reino Unido, Canadá, França, Alemanha e Itália.",
    about:
      "A Segunda-feira de Páscoa é a segunda-feira após o Domingo de Páscoa e faz parte do período de Páscoa. É um feriado público em vários países europeus e em partes do Canadá.",
    history:
      "A data segue o cálculo ocidental da Páscoa, que se baseia na primeira lua cheia após o equinócio da primavera.",
    planning:
      "Bancos e escritórios geralmente fecham. Em alguns países, é um dia popular para passeios familiares e viagens curtas.",
  },
  "early-may-bank-holiday": {
    summary:
      "O Early May Bank Holiday é a primeira segunda-feira de maio no Reino Unido.",
    about:
      "O Early May Bank Holiday é um feriado público do Reino Unido observado na primeira segunda-feira de maio. Abre a temporada de feriados da primavera.",
    history:
      "Foi introduzido em 1978 como um feriado fixo em segunda-feira, substituindo a Segunda-feira de Pentecostes, que era móvel, na Inglaterra e no País de Gales.",
    planning:
      "Bancos e muitas escritórios fecham, e viagens de fim de semana longo são comuns. Verifique a programação de eventos locais se planejar uma viagem.",
  },
  "spring-bank-holiday": {
    summary:
      "O Spring Bank Holiday é a última segunda-feira de maio no Reino Unido.",
    about:
      "O Spring Bank Holiday é um feriado público do Reino Unido observado na última segunda-feira de maio. Às vezes é chamado de bank holiday de final de maio.",
    history:
      "Foi introduzido em 1971 como parte do movimento para feriados fixos em segunda-feira.",
    planning:
      "Espere fechamentos em bancos e escritórios governamentais, além de vias e aeroportos movimentados ao longo do fim de semana longo.",
  },
  "summer-bank-holiday": {
    summary:
      "O Summer Bank Holiday é a última segunda-feira de agosto na Inglaterra e País de Gales.",
    about:
      "O Summer Bank Holiday é um feriado público na Inglaterra e País de Gales, observado na última segunda-feira de agosto. A Escócia usa uma data diferente mais cedo no mês.",
    history:
      "A data remonta ao Bank Holidays Act de 1871 e foi fixada na última segunda-feira de agosto em 1971.",
    planning:
      "Muitos escritórios fecham e as viagens estão movimentadas. Alguns atrativos mantêm horário estendido para o fim de semana longo.",
  },
  "boxing-day": {
    summary:
      "O Boxing Day é celebrado em 26 de dezembro no Reino Unido, Canadá e países do Commonwealth.",
    about:
      "O Boxing Day é o dia após o Natal e um feriado público no Reino Unido, Canadá e Austrália. Suas origens estão ligadas à doação caridosa e a servidores recebendo caixas de presentes.",
    history:
      "O nome tem sido usado desde o século 18, e a data tornou-se um feriado bancário no Reino Unido em 1871.",
    planning:
      "Muitas lojas abrem com promoções, enquanto bancos e escritórios governamentais fecham. Quando 26 de dezembro cai em fim de semana, o feriado observado muda para o próximo dia útil.",
  },
  "family-day": {
    summary:
      "O Family Day é um feriado legal em várias províncias canadenses, geralmente na terceira segunda-feira de fevereiro.",
    about:
      "O Family Day é um feriado público em várias províncias canadenses, incluindo Ontario, Alberta e Colúmbia Britânica. Cai na terceira segunda-feira de fevereiro na maioria das províncias participantes.",
    history:
      "Alberta introduziu o feriado em 1990, e outras províncias adotaram suas próprias versões nas décadas seguintes.",
    planning:
      "Repartições provinciais, escolas e muitas empresas fecham. A data varia por província, então confirme localmente.",
  },
  "victoria-day": {
    summary:
      "O Victoria Day é uma festa canadense celebrada na segunda-feira antes de 25 de maio.",
    about:
      "O Victoria Day homenageia o aniversário da Rainha Victoria e é celebrado no Canadá na segunda-feira antes de 25 de maio. Também marca o início não oficial do verão em muitas comunidades.",
    history:
      "O feriado tem sido observado desde 1845 e foi fixado na segunda-feira antes de 25 de maio em 1952.",
    planning:
      "Muitas escritórios e escolas fecham, e fogos de artifício são comuns em algumas cidades. As viagens podem ficar movimentadas ao longo do fim de semana longo.",
  },
  "canada-day": {
    summary: "O Canada Day celebra a Confederação Canadense em 1º de julho.",
    about:
      "O Canada Day marca o aniversário da confederação do Canadá em 1º de julho de 1867. É um feriado legal em todo o país.",
    history:
      "Era originalmente chamado de Dominion Day e foi renomeado Canada Day em 1982.",
    planning:
      "Repartições governamentais e muitas empresas fecham. Quando 1º de julho cai em fim de semana, o feriado observado muda para o próximo dia útil.",
  },
  "labour-day-ca": {
    summary:
      "O Labour Day no Canadá homenageia os trabalhadores e cai na primeira segunda-feira de setembro.",
    about:
      "O Labour Day é um feriado legal dos trabalhadores no Canadá. É observado na primeira segunda-feira de setembro.",
    history:
      "O movimento trabalhista do Canadá ajudou a estabelecer o feriado no final do século 19, e tornou-se um observância nacional em 1894.",
    planning:
      "Escolas e muitas empresas fecham, e é o último fim de semana longo do verão para muitas famílias.",
  },
  "truth-and-reconciliation": {
    summary:
      "O National Day for Truth and Reconciliation é observado em 30 de setembro no Canadá.",
    about:
      "O National Day for Truth and Reconciliation homenageia os sobreviventes do sistema de escolas residenciais do Canadá e as crianças que não retornaram em casa. É observado em 30 de setembro.",
    history:
      "A data foi estabelecida como feriado legal federal em 2021, seguindo as chamados à ação da Comissão da Verdade e Reconciliação.",
    planning:
      "Repartições federais e algumas províncias e territoriais fecham. Eventos comunitários e atividades educativas são comuns.",
  },
  "thanksgiving-ca": {
    summary:
      "O Thanksgiving Day no Canadá cai na segunda segunda-feira de outubro.",
    about:
      "O Thanksgiving Day é um feriado legal centrado em gratidão e colheita no Canadá. É observado na segunda segunda-feira de outubro.",
    history:
      "A data moderna foi fixada em 1957, baseando-se em colheitas anteriores e proclamas parlamentares.",
    planning:
      "Muitos escritórios, escolas e bancos fecham. Reuniões familiares e viagens são comuns ao longo do fim de semana longo.",
  },
  "remembrance-day": {
    summary:
      "O Remembrance Day homenageia militares que morreram em serviço e é observado em 11 de novembro no Canadá.",
    about:
      "O Remembrance Day comemora os membros das forças armadas que morreram na linha de dever. É observado em 11 de novembro, o aniversário do armistício que encerrou a Primeira Guerra Mundial.",
    history:
      "A data tem sido observada no Canadá desde 1919 e é um feriado legal federal.",
    planning:
      "Cerimônias são realizadas em todo o país, e muitas empresas e escolas observam um momento de silêncio às 11h.",
  },
  "australia-day": {
    summary:
      "O Australia Day é celebrado em 26 de janeiro e marca a chegada da First Fleet em 1788.",
    about:
      "O Australia Day é o dia nacional da Austrália, observado em 26 de janeiro. Comemora a chegada da First Fleet a Sydney Cove em 1788 e tornou-se um foco de debate sobre identidade nacional.",
    history:
      "A data tem sido marcada desde o início do século 19 e tornou-se um feriado público nacional em 1994.",
    planning:
      "Repartições governamentais e muitas empresas fecham. Quando 26 de janeiro cai em fim de semana, o feriado observado muda para a segunda-feira seguinte.",
  },
  "anzac-day": {
    summary:
      "O ANZAC Day homenageia militares australianos e neozelandeses e é observado em 25 de abril.",
    about:
      "O ANZAC Day comemora o pouso do Australian and New Zealand Army Corps em Gallipoli em 1915 e homenageia todos que serviram em conflitos posteriores. É observado em 25 de abril.",
    history:
      "O primeiro ANZAC Day foi realizado em 1916, um ano após o pouso em Gallipoli.",
    planning:
      "Muitas empresas fecham ou abrem mais tarde, e serviços ao amanhecer são realizados em todo o país. A maioria dos estados não substitui uma segunda-feira quando 25 de abril cai em fim de semana.",
  },
  "kings-birthday": {
    summary:
      "O Aniversário do Rei é um feriado público na Austrália, observado na segunda segunda-feira de junho nos estados.",
    about:
      "O Aniversário do Rei homenageia o monarca britânico reinante e é um feriado público na Austrália. A maioria dos estados o observa na segunda segunda-feira de junho, enquanto a Austrália Ocidental e o Queensland usam datas diferentes.",
    history:
      "O feriado era anteriormente conhecido como Aniversário da Rainha e foi renomeado após o Rei Carlos III ascender ao trono em 2022.",
    planning:
      "Muitas escritórios e escolas fecham. A data varia por estado, então verifique seu calendário público de feriados local.",
  },
  "labor-day-fr": {
    summary:
      "O Labour Day na França é observado em 1º de maio e também conhecido como Fête du Travail.",
    about:
      "O Labour Day na França é um feriado público em 1º de maio. Está associado aos direitos dos trabalhadores e também é o dia em que o lírio-do-vale é tradicionalmente trocado.",
    history:
      "1º de maio tornou-se um feriado oficial remunerado na França em 1947, construindo sobre tradições anteriores do movimento trabalhista internacional.",
    planning:
      "Muitas empresas, bancos e escritórios governamentais fecham. Algumas lojas abrem com horário reduzido, e o transporte público pode operar com horário de domingo.",
  },
  "victory-day-fr": {
    summary:
      "O Victory Day na França é observado em 8 de maio e marca o fim da Segunda Guerra Mundial na Europa.",
    about:
      "O Victory Day na França comemora a vitória dos Aliados na Europa em 8 de maio de 1945. É um feriado público nacional.",
    history:
      "A data tem sido observada desde 1945, com uma breve interrupção no final da década de 1950 e 1960.",
    planning:
      "Repartições governamentais e muitas empresas fecham. Cerimônias são realizadas em Paris e outras cidades.",
  },
  "ascension-day": {
    summary:
      "A Ascensão é um feriado cristão observado 39 dias após o Domingo de Páscoa e um feriado público em França e Alemanha.",
    about:
      "A Ascensão comemora a crença cristã de que Jesus ascendeu ao céu quarenta dias após sua ressurreição. É um feriado público em França e Alemanha.",
    history:
      "A data está ligada ao calendário móvel da Páscoa e sempre cai em uma quinta-feira.",
    planning:
      "Bancos e muitas escritórios fecham. Em França e Alemanha, é um dia comum para short breaks e visitas familiares.",
  },
  "whit-monday": {
    summary:
      "A Segunda-feira de Pentecostes é a segunda-feira após Pentecostes e um feriado público na França e na Alemanha.",
    about:
      "A Segunda-feira de Pentecostes vem depois de Pentecostes, que cai 49 dias após o Domingo de Páscoa. É um feriado público na França e na Alemanha.",
    history:
      "A data faz parte do ciclo móvel da Páscoa e tem sido observada desde a igreja cristã primitiva.",
    planning:
      "Muitas escritórios e bancos fecham. Em algumas regiões, é um fim de semana longo popular para viagens.",
  },
  "bastille-day": {
    summary: "O Bastille Day é o dia nacional da França, celebrado em 14 de julho.",
    about:
      "O Bastille Day comemora a tomada da Bastilha em 1789 e o início da Revolução Francesa. É o dia nacional da França.",
    history:
      "A data tornou-se um feriado nacional em 1880, quase um século após o evento que comemora.",
    planning:
      "Repartições governamentais e muitas empresas fecham. Desfiles militares e fogos de artifício são realizados em todo o país.",
  },
  "assumption-day": {
    summary:
      "A Assunção é um feriado cristão observado em 15 de agosto e um feriado público em França e Itália.",
    about:
      "A Assunção comemora a crença católica de que Maria foi levada ao céu. É um feriado público em França e Itália, onde também é um grande feriado de verão.",
    history:
      "A data tem sido observada desde a era cristã antiga e foi fixada em 15 de agosto no século sete.",
    planning:
      "Muitas empresas fecham, especialmente na Itália, onde a data cai no meio da estação de férias de verão.",
  },
  "all-saints-day": {
    summary:
      "O Dia de Todos os Santos é observado em 1º de novembro e é um feriado público em França e Itália.",
    about:
      "O Dia de Todos os Santos homenageia todos os santos cristãos e é um feriado público em França e Itália. Famílias frequentemente visitam cemitérios para lembrar parentes.",
    history:
      "A data foi estabelecida na igreja ocidental no século oito.",
    planning:
      "Repartições governamentais e muitas empresas fecham. Cemitérios e igrejas ficam movimentados, e o transporte público pode operar com horário de feriado.",
  },
  "armistice-day": {
    summary:
      "O Armistice Day é observado em 11 de novembro na França e marca o fim da Primeira Guerra Mundial.",
    about:
      "O Armistice Day comemora o armistício que encerrou os combates na Primeira Guerra Mundial em 11 de novembro de 1918. É um feriado público nacional na França.",
    history:
      "A data tem sido observada desde 1918 e tornou-se um feriado público na França em 1922.",
    planning:
      "Cerimônias são realizadas em toda a França, e muitas escritórios e escolas fecham ou observam um momento de silêncio.",
  },
  "labor-day-de": {
    summary:
      "O Labour Day na Alemanha é observado em 1º de maio e é um feriado público federal.",
    about:
      "O Labour Day, ou Tag der Arbeit, é um feriado público na Alemanha em 1º de maio. Celebra os trabalhadores e o movimento trabalhista.",
    history:
      "1º de maio foi declarado um feriado público na Alemanha em 1933 e permaneceu um feriado após a reunificação.",
    planning:
      "Bancos e muitas escritórios fecham. Grandes manifestações e festivais de rua são comuns nas cidades alemãs.",
  },
  "german-unity-day": {
    summary:
      "O German Unity Day é o dia nacional da Alemanha, celebrado em 3 de outubro.",
    about:
      "O German Unity Day comemora a reunificação da Alemanha em 1990. É um feriado federal do país e o seu dia nacional.",
    history:
      "A data foi escolhida para marcar a adesão formal da República Democrática Alemã à República Federal da Alemanha.",
    planning:
      "Repartições governamentais e muitas empresas fecham. Celebrações são realizadas em uma cidade diferente da Alemanha a cada ano.",
  },
  "st-stephens-day": {
    summary:
      "O St. Stephen's Day é observado em 26 de dezembro e é um feriado público em Alemanha e Itália.",
    about:
      "O St. Stephen's Day homenageia o primeiro mártir cristão e é um feriado público em Alemanha e Itália. É o segundo dia do período natalino em ambos os países.",
    history:
      "A data tem sido observada desde a igreja cristã primitiva e é um feriado legal em ambos os países.",
    planning:
      "Muitas escritórios e bancos fecham, e muitas lojas operam com horário reduzido. As viagens podem ficar movimentadas durante o período natalino.",
  },
  epiphany: {
    summary:
      "A Epifania é celebrada em 6 de janeiro e é um feriado público em Itália.",
    about:
      "A Epifania comemora a visita dos Magos ao menino Jesus. Na Itália é um feriado público nacional e está associada à tradição da Befana.",
    history:
      "A data tem sido celebrada desde a igreja cristã primitiva e permanece um feriado majoritário na Itália e outros países.",
    planning:
      "Repartições governamentais e muitas empresas fecham. Crianças frequentemente recebem pequenos presentes, e o transporte público pode operar com horário de feriado.",
  },
  "liberation-day": {
    summary:
      "O Liberation Day na Itália é observado em 25 de abril e marca o fim da ocupação nazista.",
    about:
      "O Liberation Day comemora a resistência italiana e o fim da ocupação nazista em 1945. É um feriado público nacional na Itália.",
    history:
      "A data foi estabelecida em 1946 e tem sido um feriado nacional desde então.",
    planning:
      "Repartições governamentais e muitas empresas fecham. Cerimônias e desfiles são realizados em todo o país.",
  },
  "labor-day-it": {
    summary:
      "O Labour Day na Itália é observado em 1º de maio e é um feriado público nacional.",
    about:
      "O Labour Day, ou Festa do Lavoro, é um feriado público na Itália em 1º de maio. Celebra os trabalhadores e o movimento trabalhista.",
    history:
      "1º de maio tem sido observado na Itália desde o final do século 19 e tornou-se um feriado público após a Segunda Guerra Mundial.",
    planning:
      "Muitas escritórios, bancos e lojas fecham. Concertos e eventos políticos são comuns nas cidades italianas.",
  },
  "republic-day": {
    summary:
      "O Republic Day na Itália é celebrado em 2 de junho e marca o nascimento da República Italiana.",
    about:
      "O Republic Day comemora o referendo de 1946 no qual os italianos votaram para substituir a monarquia por uma república. É um feriado público nacional.",
    history:
      "A data foi estabelecida em 1948 e é celebrada com desfile militar em Roma.",
    planning:
      "Repartições governamentais e muitas empresas fecham. Os principais eventos ocorrem em Roma ao longo da Via dei Fori Imperiali.",
  },
  ferragosto: {
    summary:
      "O Ferragosto é celebrado em 15 de agosto na Itália e coincide com a Assunção.",
    about:
      "O Ferragosto é um grande feriado de verão italiano que coincide com a festa católica da Assunção. Muitas empresas fecham e as famílias dirigem para a costa ou montanhas.",
    history:
      "A data remontou ao festival romano de Augusto e foi posteriormente adotada pela igreja cristã.",
    planning:
      "Espere fechamentos generalizados, especialmente nas cidades, e praias e transportes movimentados. Alguns restaurantes e lojas permanecem abertos para turistas.",
  },
  "immaculate-conception": {
    summary:
      "A Imaculada Conceição é observada em 8 de dezembro e é um feriado público em Itália.",
    about:
      "A Festa da Imaculada Conceição celebra a crença católica de que Maria foi concebida sem pecado original. É um feriado público nacional na Itália.",
    history:
      "A doutrina foi definida em 1854, e a data tem sido um feriado público na Itália desde o século 19.",
    planning:
      "Muitas escritórios e lojas fecham, e a data marca o início da estação do Natal na Itália.",
  },
  "maha-shivratri": {
    summary:
      "Maha Shivratri é um festival hindu dedicado a Lord Shiva, observado em uma data que muda cada ano.",
    about:
      "Maha Shivratri é um festival hindu celebrado em homenagem a Lord Shiva. É um feriado público gazetted em muitos estados indianos e cai na noite catorze da lua minguante no mês hindu de Phalguna.",
    history:
      "O festival tem raízes antigas e é observado com jejum, vigílias noturnas e visitas a templos.",
    planning:
      "Repartições governamentais e muitas empresas fecham em estados onde é um feriado gazetted. Multidões de templos são pesadas, especialmente na parte da tarde.",
  },
  holi: {
    summary:
      "Holi é o festival hindu de cores, celebrado em março em uma data que muda cada ano.",
    about:
      "Holi é um festival hindu majoritário que celebra a chegada da primavera e a vitória do bem sobre o mal. É um feriado público gazetted em muitos estados indianos.",
    history:
      "O festival tem sido celebrado por séculos e está ligado ao lenda de Holika e Prahlad.",
    planning:
      "Muitas escritórios e escolas fecham. Espere celebrações de rua coloridas e horários reduzidos de negócios em algumas áreas.",
  },
  "eid-ul-fitr": {
    summary:
      "Eid-ul-Fitr marca o fim do Ramadã e é um feriado gazetted na Índia.",
    about:
      "Eid-ul-Fitr é o festival islâmico que marca o fim do mês de Ramadã. Na Índia é um feriado público gazetted, e a data exata depende da visão da nova lua.",
    history:
      "O festival tem sido celebrado desde o tempo do Profeta Muhammad e é uma das duas grandes festas islâmicas.",
    planning:
      "Repartições governamentais e muitas empresas fecham. A data pode ser confirmada apenas pouco antes do feriado, pois depende da visão da lua.",
  },
  "mahavir-jayanti": {
    summary:
      "Mahavir Jayanti celebra o nascimento de Lord Mahavir e é um feriado gazetted na Índia.",
    about:
      "Mahavir Jayanti homenageia o nascimento de Lord Mahavir, o 24º Tirthankara do Jainismo. É um feriado público gazetted na Índia e é observado por comunidades jainas em todo o país.",
    history:
      "A data cai no mês hindu de Chaitra e tem sido celebrada por séculos.",
    planning:
      "Muitas escritórios e empresas fecham. Templos jainas realizam cerimônias e procissões especiais.",
  },
  "buddha-purnima": {
    summary:
      "Buddha Purnima celebra o nascimento, iluminação e morte de Gautama Buddha.",
    about:
      "Buddha Purnima, também chamado Vesak, comemora o nascimento, iluminação e passagem de Gautama Buddha. É um feriado gazetted na Índia e cai na lua cheia de abril ou maio.",
    history:
      "O festival tem sido observado por comunidades budistas há mais de dois milênios.",
    planning:
      "Repartições governamentais e muitas empresas fecham. Templos e mosteiros budistas realizam serviços especiais.",
  },
  bakrid: {
    summary:
      "Bakrid, ou Eid-ul-Adha, é o Festival do Sacrifício Islâmico e um feriado gazetted na Índia.",
    about:
      "Bakrid, também conhecido como Eid-ul-Adha, comemora a disposição de Ibrahim em sacrificar seu filho como ato de obediência a Deus. É um feriado público gazetted na Índia, e a data depende do calendário islâmico.",
    history:
      "O festival é um dos dois grandes feriados islâmicos e é celebrado com orações, caridade e refeições compartilhadas.",
    planning:
      "Repartições governamentais e muitas empresas fecham. A data é confirmada pela visão da lua e pode variar por região.",
  },
  muharram: {
    summary:
      "Muharram é o primeiro mês do calendário islâmico e um feriado gazetted na Índia.",
    about:
      "Muharram marca o início do ano islâmico e inclui Ashura, um dia de luto para muçulmanos shiitas. É um feriado público gazetted na Índia, e a data depende do calendário islâmico.",
    history:
      "A observância comemora a Batalha de Karbala e tem sido marcada por séculos.",
    planning:
      "Repartições governamentais e muitas empresas fecham. Procissões e reuniões de luto são comuns em algumas comunidades.",
  },
  "independence-day-in": {
    summary:
      "O Independence Day na Índia é celebrado em 15 de agosto e marca o fim do domínio britânico.",
    about:
      "O Independence Day comemora a independência da Índia do domínio britânico em 15 de agosto de 1947. É um feriado público nacional.",
    history:
      "A data foi marcada pelo discurso 'Tryst with Destiny' de Jawaharlal Nehru e tem sido celebrada anualmente desde 1947.",
    planning:
      "Repartições governamentais, escolas e muitas empresas fecham. O primeiro-ministro da Índia aborda a nação do Forte Vermelho em Nova Délhi.",
  },
  janmashtami: {
    summary:
      "Janmashtami celebra o nascimento de Lord Krishna e é um feriado gazetted na Índia.",
    about:
      "Janmashtami marca o nascimento de Lord Krishna, um dos hinduístas mais importantes. É um feriado público gazetted em muitos estados indianos e cai em agosto ou setembro.",
    history:
      "O festival tem sido celebrado por séculos e é especialmente popular em Mathura e Vrindavan.",
    planning:
      "Muitas escritórios e escolas fecham. Templos realizam celebrações noturnas e reencenações dramáticas da vida de Krishna.",
  },
  "milad-un-nabi": {
    summary:
      "Milad-un-Nabi celebra o nascimento do Profeta Muhammad e é um feriado gazetted na Índia.",
    about:
      "Milad-un-Nabi, também chamado Id-e-Milad, comemora o nascimento do Profeta Muhammad. É um feriado público gazetted na Índia e cai no mês islâmico de Rabi' al-awwal.",
    history:
      "A observância tem sido parte da tradição islâmica por séculos e é marcada com orações e procissões.",
    planning:
      "Repartições governamentais e muitas empresas fecham. A data depende do calendário islâmico e da visão da lua.",
  },
  "gandhi-jayanti": {
    summary:
      "Gandhi Jayanti celebra o nascimento de Mahatma Gandhi em 2 de outubro.",
    about:
      "Gandhi Jayanti homenageia o nascimento de Mahatma Gandhi, líder do movimento de independência da Índia. É um feriado público nacional e também é observado como o Dia Internacional da Não-Violência.",
    history:
      "A data tem sido observada desde 1948, o ano após a independência da Índia.",
    planning:
      "Repartições governamentais, escolas e muitas empresas fecham. Reuniões de oração e eventos comemorativos são realizados em todo o país.",
  },
  dussehra: {
    summary:
      "Dussehra, ou Vijayadashami, celebra a vitória do bem sobre o mal e é um feriado gazetted na Índia.",
    about:
      "Dussehra marca a derrota do rei demônio Ravana por Lord Rama e a vitória da deusa Durga sobre Mahishasura. É um feriado público gazetted em muitos estados indianos.",
    history:
      "O festival segue os nove nights de Navaratri e tem sido celebrado por séculos.",
    planning:
      "Muitas escritórios e escolas fecham. Queima de efígies e apresentações de Ramlila são comuns no norte da Índia.",
  },
  diwali: {
    summary:
      "Diwali, ou Deepavali, é o festival hindu das luzes e um feriado gazetted na Índia.",
    about:
      "Diwali celebra a vitória da luz sobre a escuridão e é um dos festivais mais amplamente observados na Índia. É um feriado público gazetted em muitos estados e cai em outubro ou novembro.",
    history:
      "O festival está ligado ao retorno de Lord Rama a Ayodhya e tem sido celebrado por séculos.",
    planning:
      "Muitas escritórios e empresas fecham. Espere fogos de artifício, lâmpadas e mercados movimentados nos dias antes do festival.",
  },
  "guru-nanak-jayanti": {
    summary:
      "Guru Nanak Jayanti celebra o nascimento de Guru Nanak e é um feriado gazetted na Índia.",
    about:
      "Guru Nanak Jayanti, também chamado Gurpurab, homenageia o nascimento de Guru Nanak, o fundador do Sikhismo. É um feriado público gazetted na Índia e cai em outubro ou novembro.",
    history:
      "A data segue o calendário lunar e tem sido observada por comunidades sikistas por séculos.",
    planning:
      "Muitas escritórios e empresas fecham. Gurdwaras realizam procissões e refeições comunitárias.",
  },
};

/**
 * Retrieves holiday content based on a rule definition.
 * First checks shared content, then specific rule content, then generates default content.
 */
export function getHolidayContent(rule: HolidayRuleDefinition): HolidayContent {
  const countryKey = `${rule.country.toLowerCase()}:${rule.slug}`;
  if (SHARED_HOLIDAY_CONTENT[countryKey]) {
    return SHARED_HOLIDAY_CONTENT[countryKey];
  }

  const key = rule.contentId ?? rule.id;
  if (SHARED_HOLIDAY_CONTENT[key]) {
    return SHARED_HOLIDAY_CONTENT[key];
  }

  const content = HOLIDAY_CONTENT[key];
  if (content) return content;

  const country = COUNTRIES[rule.country];
  return {
    summary: `${rule.name} é um feriado público em ${country.name}.`,
    about: `${rule.name} é observado como um feriado público em ${country.name}. A data e o dia da semana mudam de ano para ano de acordo com a regra do calendário do feriado.`,
    planning: `Devido a ${rule.name} ser um feriado público, escritórios governamentais, bancos e muitos negócios podem fechar ou operar com horários reduzidos. Verifique os horários de funcionamento locais antes de planejar.`,
  };
}