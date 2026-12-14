import type { HolidayContent } from "../lib/holidayTypes";

/**
 * Country-specific holiday copy for holidays shared across two or more
 * countries, keyed as `<country_lower>:<slug>` (e.g. `br:new-years-day`).
 * Each entry opens with the country name and includes country-specific
 * observance, legal/substitute-day rules, and local planning details so
 * sibling holiday pages stay factually accurate and distinct.
 */
export const SHARED_HOLIDAY_CONTENT: Record<string, HolidayContent> = {
  /* ---------------- New Year's Day (BR, US, GB, CA, AU, FR, DE, IT) ---------------- */
  "br:new-years-day": {
    summary:
      "Confraternização Nacional em 1º de janeiro é um feriado federal no Brasil. Contagem regressiva ao vivo, datas dos próximos cinco anos e regras de observância brasileiras.",
    about:
      "No Brasil, a Confraternização Nacional em 1º de janeiro marca o início do ano civil e é um dos feriados nacionais estabelecidos. Agências federais, o Correio Brasileiro e as principais instituições financeiras fecham no dia.",
    history:
      "1º de janeiro foi designado como feriado nacional ao longo do período republicano do Brasil, consolidando a data como início oficial do ano civil em todo o território nacional.",
    observance:
      "Regra federal: se 1º de janeiro cair em sábado, os órgãos federais fecham na sexta-feira anterior (31 de dezembro); se cair em domingo, fecham na segunda-feira seguinte (2 de janeiro). Empresas privadas e varejistas costumam abrir no feriado, enquanto bancos e tribunais ficam fechados.",
    planning:
      "Como os órgãos federais e as transferências do sistema de compensação bancária pausam em 1º de janeiro (ou na data observada), folhas de pagamento e liquidações de transferências costumam compensar um dia útil depois.",
  },
  "us:new-years-day": {
    summary:
      "O Dia de Ano Novo, em 1º de janeiro, é um feriado federal dos EUA. Contagem regressiva ao vivo, datas dos próximos cinco anos e regras de observância americanas.",
    about:
      "Nos Estados Unidos, o Dia de Ano Novo em 1º de janeiro abre o ano civil e é um dos onze feriados federais previstos no Título 5 do Código dos EUA. Agências federais, o Serviço Postal e as principais bolsas de valores fecham no dia.",
    history:
      "O Congresso designou 1º de janeiro como feriado federal para trabalhadores do Distrito de Colúmbia em 1870 e estendeu o feriado a todo o país em 1885. As tradições modernas incluem a Times Square em Nova York, os jogos de futebol universitário e o desfile das Rosas em Pasadena.",
    observance:
      "Pelas regras federais, se 1º de janeiro cair em sábado, os órgãos federais fecham na sexta-feira, 31 de dezembro; se cair em domingo, fecham na segunda-feira, 2 de janeiro. Empregadores privados e redes de varejo costumam abrir no feriado, enquanto bancos e tribunais ficam fechados.",
    planning:
      "Como os órgãos federais e as transferências bancárias do sistema ACH pausam em 1º de janeiro (ou na data observada), folhas de pagamento e liquidações de transferências no fim do ano costumam compensar um dia útil depois.",
  },
  "gb:new-years-day": {
    summary:
      "O Dia de Ano Novo, em 1º de janeiro, é um feriado bancário no Reino Unido. Contagem regressiva ao vivo, calendário de cinco anos e regras britânicas de substituição.",
    about:
      "No Reino Unido, o Dia de Ano Novo em 1º de janeiro é um feriado bancário legal na Inglaterra, no País de Gales, na Escócia e na Irlanda do Norte. Bancos, departamentos do governo e a Bolsa de Londres fecham.",
    history:
      "O Dia de Ano Novo tornou-se feriado bancário na Escócia com o Bank Holidays Act de 1871 e foi acrescentado à Inglaterra, ao País de Gales e à Irlanda do Norte em 1974 por proclamação real, sob o Banking and Financial Dealings Act de 1971.",
    observance:
      "Quando 1º de janeiro cai em sábado ou domingo no Reino Unido, o feriado bancário é transferido para a segunda-feira seguinte. Na Escócia, 2 de janeiro também é um feriado bancário separado (movido para terça-feira quando 1º ou 2 de janeiro colidem com o fim de semana), como parte das comemorações do Hogmanay.",
    planning:
      "Trens britânicos e o metrô de Londres costumam operar com horários reduzidos de domingo em 1º de janeiro, e a compensação BACS/CHAPS só processa no próximo dia útil.",
  },
  "ca:new-years-day": {
    summary:
      "O Dia de Ano Novo, em 1º de janeiro, é um feriado legal no Canadá. Contagem regressiva ao vivo, datas de cinco anos e regras federais de observância.",
    about:
      "No Canadá, o Dia de Ano Novo em 1º de janeiro é um feriado legal nacional reconhecido pelo Código do Trabalho do Canadá e por todas as leis de emprego provinciais e territoriais.",
    history:
      "Celebrado como Jour de l'An no Quebec e como New Year's Day nas províncias de língua inglesa, 1º de janeiro está na legislação federal canadense desde a Confederação, em 1867, herdando costumes britânicos anteriores.",
    observance:
      "Para os locais de trabalho de jurisdição federal no Canadá, quando 1º de janeiro cai em sábado ou domingo, o empregado recebe o feriado remunerado na sexta-feira anterior ou na segunda-feira seguinte (normalmente segunda-feira nos calendários bancários e do funcionalismo). As regras provinciais definem se o setor privado folga na segunda-feira.",
    planning:
      "Repartições do governo, os Correios do Canadá e os bancos canadenses fecham em 1º de janeiro (e na data substituta de segunda-feira para compensação), enquanto as principais empresas de transporte público operam com horários de feriado.",
  },
  "au:new-years-day": {
    summary:
      "O Dia de Ano Novo, em 1º de janeiro, é um feriado público nacional na Austrália. Contagem regressiva ao vivo, próximos cinco anos e regras estaduais de substituição.",
    about:
      "Na Austrália, o Dia de Ano Novo é um feriado público nacional comemorado no auge do verão nos oito estados e territórios, sob o Fair Work Act e as Normas Nacionais de Emprego.",
    history:
      "1º de janeiro tem significado histórico extra na Austrália porque a Comunidade da Austrália foi oficialmente inaugurada em 1º de janeiro de 1901, quando as seis colônias se federaram.",
    observance:
      "Nos estados e territórios australianos, quando o Dia de Ano Novo cai em sábado ou domingo, um feriado público adicional ou substituto é declarado na segunda-feira, 2 ou 3 de janeiro. As regras exatas de adicional por trabalho no dia real ou na segunda-feira variam entre Nova Gales do Sul, Victoria e Austrália Ocidental.",
    planning:
      "Espere praias cheias de verão e horários restritos de comércio em estados como Austrália do Sul e Austrália Ocidental, além do fechamento total de bancos e repartições públicas.",
  },
  "fr:new-years-day": {
    summary:
      "O Jour de l'An, em 1º de janeiro, é um feriado público na França. Contagem regressiva ao vivo e as datas dos próximos cinco anos.",
    about:
      "Na França, 1º de janeiro — conhecido localmente como Jour de l'An — é um dos onze feriados públicos (jours fériés) definidos no Artigo L3133-1 do Código do Trabalho francês.",
    history:
      "A França padronizou formalmente 1º de janeiro como início do ano civil com o Édito de Roussillon, emitido pelo rei Carlos IX em 1564, muito antes da reforma gregoriana.",
    observance:
      "A legislação trabalhista francesa não transfere o Jour de l'An para a segunda-feira quando 1º de janeiro cai em sábado ou domingo. Como a data cai nas férias escolares de Natal (vacances de Noël), as escolas ficam fechadas independentemente do dia da semana.",
    planning:
      "Prefeituras, postos de correio (La Poste) e a maioria das padarias e supermercados fecham em 1º de janeiro, e os trens interurbanos da SNCF operam com horários reduzidos de feriado.",
  },
  "de:new-years-day": {
    summary:
      "O Neujahr, em 1º de janeiro, é um feriado federal na Alemanha. Contagem regressiva ao vivo e calendário de cinco anos para a Alemanha.",
    about:
      "Na Alemanha, o Neujahr em 1º de janeiro é feriado público legal nos dezesseis estados federais (Bundesländer), regido pela lei de feriados (Feiertagsgesetz) de cada estado.",
    history:
      "1º de janeiro foi estabelecido de forma uniforme nos territórios alemães junto com o calendário gregoriano e depois codificado nas leis estaduais modernas após 1949, após as comemorações de Silvester em 31 de dezembro.",
    observance:
      "A lei alemã nunca transfere o Neujahr para uma segunda-feira quando 1º de janeiro cai em fim de semana. Lojas e supermercados são obrigados a fechar pelas leis estaduais de fechamento do comércio, exceto em estações de trem e aeroportos.",
    planning:
      "Na Alemanha, faça compras antes da noite de 31 de dezembro: os supermercados fecham cedo no Silvester e permanecem fechados durante todo o dia 1º de janeiro.",
  },
  "it:new-years-day": {
    summary:
      "O Capodanno, em 1º de janeiro, é um feriado nacional na Itália. Contagem regressiva ao vivo e datas dos próximos cinco anos para a Itália.",
    about:
      "Na Itália, 1º de janeiro é celebrado como Capodanno e reconhecido em todo o país como feriado civil público pela Lei 260 de 1949, unindo a véspera de Ano Novo (San Silvestro) à temporada da Epifania.",
    history:
      "Continuando a escolha do calendário romano para 1º de janeiro — quando os novos cônsules assumiam — a Itália moderna mantém o Capodanno como dia de almoços em família, pratos tradicionais com lentilha e concertos municipais.",
    observance:
      "A Itália não concede segunda-feira substituta quando o Capodanno cai em sábado ou domingo, então a redução de dias úteis só ocorre quando 1º de janeiro cai entre segunda e sexta-feira.",
    planning:
      "Repartições do governo, bancos, escolas e a maioria das lojas fecham em toda a Itália em 1º de janeiro, enquanto alguns museus estaduais abrem gratuitamente ou com horário de feriado.",
  },

  /* ---------------- Christmas Day (BR, US, GB, CA, AU, FR, DE, IT, IN) ---------------- */
  "br:christmas": {
    summary:
      "Natal em 25 de dezembro é um feriado federal no Brasil. Contagem regressiva ao vivo, datas dos próximos cinco anos e regras de observância brasileiras.",
    about:
      "No Brasil, o Natal em 25 de dezembro é um feriado federal marcado por celebrações religiosas e reuniões familiares em todo o país.",
    history:
      "25 de dezembro tornou-se feriado federal brasileiro em 1870, quando o Congresso legislou designando Natal, Confraternização Nacional, Independência do Brasil e Ação de Graças como dias de pagamento para trabalhadores federais em Brasília.",
    observance:
      "Quando 25 de dezembro cai em sábado no Brasil, o governo federal observa o Natal em 24 de dezembro; quando cai em domingo, o feriado passa para segunda-feira, 26 de dezembro. A B3 e a Bolsa de Valores do Brasil fecham na data federal observada.",
    planning:
      "Quase todas as lojas varejistas, redes de supermercado, bancos e transportadoras de encomendas do Brasil param as operações em 25 de dezembro, com horários reduzidos na véspera de Natal.",
  },
  "us:christmas": {
    summary:
      "O Natal, em 25 de dezembro, é um feriado federal dos EUA. Contagem regressiva ao vivo, datas dos próximos cinco anos e regras de observância americanas.",
    about:
      "Nos Estados Unidos, o Natal em 25 de dezembro é um dos onze feriados públicos federais, marcado em todo o país por cultos religiosos e reuniões familiares.",
    history:
      "25 de dezembro tornou-se feriado federal dos EUA em 1870, quando o Congresso aprovou lei designando Natal, Ano Novo, Dia da Independência e Ação de Graças como dias pagos de folga para os servidores federais de Washington, D.C.",
    observance:
      "Quando 25 de dezembro cai em sábado nos EUA, o governo federal observa o Natal na sexta-feira, 24 de dezembro; quando cai em domingo, o feriado federal passa para segunda-feira, 26 de dezembro. A Bolsa de Nova York e a Nasdaq fecham na data federal observada.",
    planning:
      "Quase todas as lojas, redes de supermercado, bancos e transportadoras dos EUA interrompem as operações em 25 de dezembro, com horários reduzidos na véspera.",
  },
  "gb:christmas": {
    summary:
      "O Natal, em 25 de dezembro, é um feriado bancário no Reino Unido. Contagem regressiva ao vivo, calendário de cinco anos e regras britânicas de substituição.",
    about:
      "No Reino Unido, o Natal em 25 de dezembro é um feriado bancário tradicional e legal na Inglaterra, no País de Gales, na Escócia e na Irlanda do Norte.",
    history:
      "Sob o Bank Holidays Act de 1871 e o Banking and Financial Dealings Act de 1971, o Natal (junto com a Sexta-feira Santa) tem status especial na Inglaterra e no País de Gales como feriado público consuetudinário, apoiado por proclamação real quando há substituição de fim de semana.",
    observance:
      "Se o Natal cair em sábado no Reino Unido, o Boxing Day cai em domingo, e segunda, 27 de dezembro, e terça, 28 de dezembro, tornam-se feriados bancários substitutos consecutivos. Se o Natal cair em domingo, a segunda-feira, 26 de dezembro, serve ao Boxing Day e a terça, 27 de dezembro, torna-se o feriado substituto do Natal.",
    planning:
      "A maioria das operadoras ferroviárias britânicas não opera trens em 25 de dezembro, o metrô de Londres fecha por completo e grandes lojas com mais de 280 metros quadrados na Inglaterra e no País de Gales são proibidas de abrir pelo Christmas Day (Trading) Act de 2004.",
  },
  "ca:christmas": {
    summary:
      "O Natal, em 25 de dezembro, é um feriado legal no Canadá. Contagem regressiva ao vivo, datas de cinco anos e regras de substituição.",
    about:
      "No Canadá, o Natal em 25 de dezembro é um feriado público legal universal em todas as províncias, territórios e setores de jurisdição federal.",
    history:
      "Presente na legislação canadense desde o século 19, 25 de dezembro é seguido pelo Boxing Day em 26 de dezembro, formando um período de dois dias de folga em locais de trabalho federais e em Ontário.",
    observance:
      "Pelo Código do Trabalho do Canadá, quando 25 de dezembro cai em sábado ou domingo, os servidores federais recebem um feriado substituto no próximo dia útil (normalmente segunda-feira, 27 de dezembro, deslocando o Boxing Day para terça quando ambos caem no fim de semana).",
    planning:
      "Bancos canadenses, órgãos federais, escolas e quase todas as lojas fecham em 25 de dezembro, e o transporte intermunicipal opera com horários de feriado.",
  },
  "au:christmas": {
    summary:
      "O Natal, em 25 de dezembro, é um feriado público nacional na Austrália. Contagem regressiva ao vivo, datas de cinco anos e regras de substituição.",
    about:
      "Na Austrália, o Natal em 25 de dezembro é um feriado público nacional no início do verão, reconhecido pelo Fair Work Act em todos os estados e territórios.",
    history:
      "Trazido pelos colonos britânicos nos séculos 18 e 19, o Natal na Austrália desenvolveu costumes de verão próprios — como os Carols by Candlelight, churrascos ao ar livre e almoços com frutos do mar — mantendo a proteção legal de 25 de dezembro.",
    observance:
      "Quando 25 de dezembro cai em sábado ou domingo na Austrália, os estados declaram um feriado público adicional ou substituto na segunda ou terça-feira, além do dia 25, de modo que quem trabalha em 25 de dezembro ainda recebe o adicional de feriado na maioria das jurisdições.",
    planning:
      "Grandes supermercados e lojas de departamento fecham em toda a Austrália em 25 de dezembro por leis de comércio restrito, enquanto aeroportos e praias registram o pico das viagens de verão.",
  },
  "fr:christmas": {
    summary:
      "O Natal (Noël), em 25 de dezembro, é um feriado público na França. Contagem regressiva ao vivo e calendário de cinco anos para a França.",
    about:
      "Na França, 25 de dezembro é celebrado como Noël e é um dos onze feriados oficiais (jours fériés) do Código do Trabalho francês.",
    history:
      "Os costumes natalinos franceses misturam tradições católicas — como o jantar de Réveillon em 24 de dezembro e a missa do galo — com mercados de Natal municipais (marchés de Noël), especialmente na Alsácia.",
    observance:
      "Na França continental, 25 de dezembro nunca é transferido para segunda-feira quando cai em fim de semana. Nos departamentos orientais de Baixo Reno, Alto Reno e Mosela (Alsácia-Mosela), 26 de dezembro (Santo Estêvão) também é feriado local previsto em lei.",
    planning:
      "Órgãos públicos, bancos e escolas francesas (em férias de inverno) fecham em 25 de dezembro, embora muitas padarias e brasseries abram por algumas horas pela manhã.",
  },
  "de:christmas": {
    summary:
      "O Natal (1. Weihnachtstag), em 25 de dezembro, é um feriado federal na Alemanha. Contagem regressiva ao vivo e datas de cinco anos para a Alemanha.",
    about:
      "Na Alemanha, 25 de dezembro é o Primeiro Dia de Natal (Erster Weihnachtstag) e é feriado legal obrigatório nos dezesseis estados federais.",
    history:
      "Depois do Heiligabend (véspera de Natal) em 24 de dezembro — quando acontecem a troca de presentes e o jantar em família — 25 e 26 de dezembro (Zweiter Weihnachtstag) formam dois feriados legais consecutivos.",
    observance:
      "A Alemanha não prevê segunda-feira substituta quando 25 de dezembro cai em sábado ou domingo. Pelas leis estaduais de fechamento do comércio, as lojas permanecem fechadas durante 25 e 26 de dezembro.",
    planning:
      "Faça compras em 24 de dezembro antes do meio-dia (ou das 14h, conforme o estado), pois os supermercados ficam fechados por dois dias consecutivos em 25 e 26 de dezembro.",
  },
  "it:christmas": {
    summary:
      "O Natal (Natale), em 25 de dezembro, é um feriado nacional na Itália. Contagem regressiva ao vivo e calendário de cinco anos para a Itália.",
    about:
      "Na Itália, 25 de dezembro é o Natale, feriado civil e religioso reconhecido em todo o país e seguido imediatamente pelo Santo Stefano, em 26 de dezembro.",
    history:
      "As tradições natalinas italianas remontam à Roma cristã antiga e aos presépios (presepi) de São Francisco de Assis no século 13, estendendo-se por uma temporada festiva de 8 de dezembro até a Epifania, em 6 de janeiro.",
    observance:
      "O Natale permanece fixo em 25 de dezembro, sem segunda-feira substituta quando cai em fim de semana. A maioria dos locais de trabalho, bancos e lojas fica fechada em 25 e 26 de dezembro.",
    planning:
      "Restaurantes na Itália costumam exigir reserva antecipada para o almoço de Natal, e ônibus locais e linhas regionais da Trenitalia operam com horários reduzidos de feriado.",
  },
  "in:christmas": {
    summary:
      "O Natal, em 25 de dezembro, é um feriado oficial na Índia. Contagem regressiva ao vivo, calendário de cinco anos e detalhes de fechamento para a Índia.",
    about:
      "Na Índia, o Natal (Bada Din) em 25 de dezembro é feriado público oficial do governo central, observado em todos os estados e territórios da união.",
    history:
      "O cristianismo tem raízes históricas profundas na Índia — especialmente em Kerala, Goa, Mumbai e nos estados do nordeste —, o que faz de 25 de dezembro um dos feriados religiosos nacionais do país, ao lado de observâncias hindus, islâmicas, siques, jainistas e budistas.",
    observance:
      "Órgãos do governo central, tribunais, escolas e bancos fecham em toda a Índia em 25 de dezembro, sem transferência para o fim de semana. Em estados de maioria cristã como Goa, Mizoram, Meghalaya e Nagaland, as festas e fechamentos regionais costumam se estender pela véspera de Natal e por 26 de dezembro.",
    planning:
      "Enquanto bancos e órgãos do governo fecham em todo o país em 25 de dezembro, shopping centers, restaurantes e pontos turísticos da Índia geralmente abrem com horários festivos estendidos.",
  },

  /* ---------------- Good Friday (GB, CA, AU, DE, IN) ---------------- */
  "gb:good-friday": {
    summary:
      "A Sexta-feira Santa, antes do Domingo de Páscoa, é um feriado bancário no Reino Unido. Contagem regressiva ao vivo, datas de cinco anos e regras britânicas de comércio.",
    about:
      "No Reino Unido, a Sexta-feira Santa é um feriado bancário legal observado dois dias antes do Domingo de Páscoa na Inglaterra, no País de Gales, na Escócia e na Irlanda do Norte.",
    history:
      "Historicamente tratada como feriado consuetudinário ao lado do Natal na Inglaterra e no País de Gales, a Sexta-feira Santa foi listada formalmente no Bank Holidays Act de 1871 para a Escócia e codificada em todo o Reino Unido no Banking and Financial Dealings Act de 1971.",
    observance:
      "Como a Sexta-feira Santa sempre cai em uma sexta-feira, entre o fim de março e abril, nunca precisa de substituição de fim de semana. Junto com a Segunda-feira de Páscoa (exceto onde ela não existe em partes da Escócia), forma um fim de semana prolongado de quatro dias na Inglaterra, no País de Gales e na Irlanda do Norte.",
    planning:
      "Bancos de compensação, escolas, órgãos do governo e a Bolsa de Londres fecham na Sexta-feira Santa, enquanto muitos supermercados abrem com horário de domingo ou levemente reduzido.",
  },
  "ca:good-friday": {
    summary:
      "A Sexta-feira Santa é um feriado legal no Canadá, antes do Domingo de Páscoa. Contagem regressiva ao vivo, datas de cinco anos e regras provinciais.",
    about:
      "No Canadá, a Sexta-feira Santa é feriado legal federal pelo Código do Trabalho do Canadá e feriado público em quase todas as províncias e territórios.",
    history:
      "Seguindo a tradição jurídica britânica, a Sexta-feira Santa está nas leis trabalhistas canadenses desde o século 19 como o principal feriado público da primavera antes da Páscoa.",
    observance:
      "Em nove províncias e nos três territórios, a Sexta-feira Santa é feriado legal, enquanto a lei trabalhista do Quebec permite que o empregador escolha entre Sexta-feira Santa e Segunda-feira de Páscoa como o dia pago de folga (a maioria dos locais financeiros e federais fecha na Sexta-feira Santa).",
    planning:
      "Órgãos federais, os Correios do Canadá, escolas e os mercados financeiros canadenses (TSX) fecham na Sexta-feira Santa; a Segunda-feira de Páscoa não é feriado legal e afeta principalmente servidores federais e escolas.",
  },
  "au:good-friday": {
    summary:
      "A Sexta-feira Santa é um feriado público nacional na Austrália. Contagem regressiva ao vivo, datas de cinco anos e restrições australianas de comércio.",
    about:
      "Na Austrália, a Sexta-feira Santa é um dos poucos feriados públicos rigorosamente observados em todos os estados e territórios sob o Fair Work Act.",
    history:
      "A Sexta-feira Santa é há muito tempo um dos dias de comércio mais restritos do ano na Austrália, ao lado do Natal e da manhã do ANZAC Day.",
    observance:
      "A Sexta-feira Santa sempre cai em uma sexta-feira e traz restrições obrigatórias ao comércio, à hotelaria e à venda de bebidas alcoólicas na maioria dos estados australianos, com as grandes redes de supermercado obrigadas a fechar em todo o país.",
    planning:
      "Abasteça a despensa na quinta-feira antes da Sexta-feira Santa na Austrália, pois supermercados e lojas de bebidas fecham na maioria dos estados e o transporte público opera com horários de domingo.",
  },
  "de:good-friday": {
    summary:
      "A Sexta-feira Santa (Karfreitag) é um feriado federal na Alemanha. Contagem regressiva ao vivo, calendário de cinco anos e regras alemãs de dia silencioso.",
    about:
      "Na Alemanha, o Karfreitag (Sexta-feira Santa) é feriado público legal observado nos dezesseis estados federais (Bundesländer).",
    history:
      "Enraizado na observância cristã da Paixão, o Karfreitag tornou-se feriado público protegido em todos os estados alemães e tem status legal especial de dia silencioso (stiller Tag).",
    observance:
      "Todos os estados alemães aplicam o Tanzverbot (proibição de dança pública, música ao vivo em clubes e certos eventos esportivos ou de entretenimento) no Karfreitag, embora os horários variem por estado. Junto com o Ostermontag, forma um fim de semana de Páscoa de quatro dias.",
    planning:
      "Lojas e supermercados ficam fechados na Alemanha no Karfreitag, abrem no sábado para as compras normais entre a Sexta-feira Santa e o Domingo de Páscoa e fecham de novo no Domingo e na Segunda-feira de Páscoa.",
  },
  "in:good-friday": {
    summary:
      "A Sexta-feira Santa é um feriado oficial do governo central na Índia. Contagem regressiva ao vivo, datas de cinco anos e detalhes de fechamento dos bancos indianos.",
    about:
      "Na Índia, a Sexta-feira Santa é feriado oficial do governo central, observado dois dias antes do Domingo de Páscoa e previsto no Negotiable Instruments Act para os bancos.",
    history:
      "Introduzida como feriado oficial no século 19 e mantida no calendário central da Índia independente, a Sexta-feira Santa reflete o reconhecimento das principais observâncias religiosas das comunidades do país.",
    observance:
      "Órgãos do governo central, tribunais e bancos fecham na Sexta-feira Santa na maioria dos estados indianos, embora alguns governos estaduais a listem como feriado restrito ou regional conforme o calendário local.",
    planning:
      "Confira os calendários de feriados bancários estaduais e das bolsas (NSE/BSE costumam fechar na Sexta-feira Santa) antes de agendar prazos de liquidação no fim de março ou em abril.",
  },

  /* ---------------- Easter Monday (GB, AU, FR, DE, IT) ---------------- */
  "gb:easter-monday": {
    summary:
      "A Segunda-feira de Páscoa é um feriado bancário no Reino Unido, após o Domingo de Páscoa. Contagem regressiva ao vivo, calendário de cinco anos e notas regionais.",
    about:
      "No Reino Unido, a Segunda-feira de Páscoa é feriado bancário legal na Inglaterra, no País de Gales e na Irlanda do Norte, encerrando o fim de semana de Páscoa de quatro dias.",
    history:
      "Codificada no Bank Holidays Act de 1871 para Inglaterra, País de Gales e Irlanda, a Segunda-feira de Páscoa é há muito tempo um dia de lazer na primavera, com feiras, eventos esportivos e viagens em família.",
    observance:
      "Observe que a Segunda-feira de Páscoa não é feriado bancário legal na Escócia (onde as autoridades locais definem feriados escolares e municipais de primavera separados), embora os bancos de compensação e os mercados financeiros de todo o Reino Unido permaneçam fechados.",
    planning:
      "Espere trânsito pesado nas rodovias na tarde de segunda-feira na Inglaterra e no País de Gales, obras ferroviárias e horários de comércio de domingo em muitos parques comerciais.",
  },
  "au:easter-monday": {
    summary:
      "A Segunda-feira de Páscoa é um feriado público na Austrália, após o Domingo de Páscoa. Contagem regressiva ao vivo, datas de cinco anos e regras estaduais.",
    about:
      "Na Austrália, a Segunda-feira de Páscoa é feriado público em todos os estados e territórios sob o Fair Work Act, completando o feriadão nacional de Páscoa de quatro dias.",
    history:
      "Observada desde os tempos coloniais ao lado da Sexta-feira Santa, a Segunda-feira de Páscoa é um dia tradicional para feiras regionais, eventos esportivos e a volta das viagens em família pelas cidades litorâneas.",
    observance:
      "Todos os estados e territórios australianos tratam a Segunda-feira de Páscoa como feriado público (com o Sábado e o Domingo de Páscoa também oficializados em vários estados, como Nova Gales do Sul, Victoria, Queensland e Austrália do Sul).",
    planning:
      "Bancos, correios e repartições públicas ficam fechados na Segunda-feira de Páscoa na Austrália, enquanto a maioria dos supermercados e shopping centers reabre com horário de feriado.",
  },
  "fr:easter-monday": {
    summary:
      "A Segunda-feira de Páscoa (Lundi de Pâques) é um feriado público na França. Contagem regressiva ao vivo e calendário de cinco anos.",
    about:
      "Na França, o Lundi de Pâques (Segunda-feira de Páscoa) é um dos onze feriados legais (jours fériés) listados no Artigo L3133-1 do Código do Trabalho francês.",
    history:
      "Marcando tradicionalmente o início da Oitava da Páscoa na Europa católica, a Segunda-feira de Páscoa tornou-se feriado civil na França na era da Concordata e permanece protegida pela legislação trabalhista moderna.",
    observance:
      "Diferentemente do Dia do Trabalho em 1º de maio, as regras de trabalho e horas extras na Segunda-feira de Páscoa dependem de acordos coletivos, embora administrações públicas, escolas e bancos fechem em toda a França.",
    planning:
      "Espere trânsito intenso nas autoestradas voltando para Paris e Lyon na noite de segunda-feira, com museus e pontos turísticos abertos, enquanto correios e prefeituras permanecem fechados.",
  },
  "de:easter-monday": {
    summary:
      "A Segunda-feira de Páscoa (Ostermontag) é um feriado federal na Alemanha. Contagem regressiva ao vivo e datas de cinco anos para a Alemanha.",
    about:
      "Na Alemanha, o Ostermontag (Segunda-feira de Páscoa) é feriado público legal nos dezesseis estados federais, completando o Osterwochenende de quatro dias.",
    history:
      "Mantido tanto nos estados protestantes quanto católicos após séculos de observância religiosa, o Ostermontag é celebrado com almoços em família, caça aos ovos de Páscoa e tradicionais Osterwanderungen (caminhadas de primavera).",
    observance:
      "Diferentemente do Karfreitag, o Ostermontag não impõe proibição de dança do dia silencioso, embora as leis estaduais de fechamento mantenham lojas e supermercados fechados em toda a Alemanha.",
    planning:
      "Lembre-se de que os supermercados alemães fecham no Karfreitag, no domingo e no Ostermontag — só o sábado entre eles tem horário normal de comércio.",
  },
  "it:easter-monday": {
    summary:
      "A Segunda-feira de Páscoa (Pasquetta) é um feriado nacional na Itália. Contagem regressiva ao vivo, datas de cinco anos e costumes da Pasquetta.",
    about:
      "Na Itália, a Segunda-feira de Páscoa — oficialmente Lunedì dell'Angelo e chamada popularmente de Pasquetta ('Páscoa pequena') — é feriado público nacional.",
    history:
      "Criada como feriado civil nacional após a Segunda Guerra Mundial para estender o Domingo de Páscoa, a Pasquetta relembra o relato do Evangelho dos discípulos a caminho de Emaús.",
    observance:
      "Diferentemente do Domingo de Páscoa, quando as famílias se reúnem em casa, a Pasquetta na Itália é tradicionalmente passada ao ar livre, com piqueniques no campo, viagens ao litoral e festas nas cidades.",
    planning:
      "Repartições públicas, bancos e escolas fecham em toda a Itália na Pasquetta; as estradas para lagos, praias e agroturismos ficam especialmente movimentadas, enquanto muitos museus turísticos permanecem abertos.",
  },

  /* ---------------- Boxing Day (GB, CA, AU) ---------------- */
  "gb:boxing-day": {
    summary:
      "O Boxing Day, em 26 de dezembro, é um feriado bancário no Reino Unido. Contagem regressiva ao vivo, calendário de cinco anos e regras britânicas de substituição.",
    about:
      "No Reino Unido, o Boxing Day em 26 de dezembro é feriado bancário legal na Inglaterra, no País de Gales, na Escócia e na Irlanda do Norte.",
    history:
      "O nome remonta aos costumes dos séculos 18 e 19 de dar caixas de Natal com dinheiro ou presentes a comerciantes e empregados domésticos no primeiro dia útil após o Natal; o Boxing Day foi oficializado como feriado bancário na Inglaterra, no País de Gales e na Irlanda em 1871 e acrescentado na Escócia em 1974.",
    observance:
      "Quando 26 de dezembro cai em sábado ou domingo no Reino Unido, um feriado bancário substituto é declarado na segunda-feira, 28 de dezembro (ou terça-feira, 28 de dezembro, se o Natal já tiver sido movido para segunda, 27 de dezembro).",
    planning:
      "O Boxing Day é tradicionalmente um grande dia de liquidações no comércio britânico e de partidas de futebol, embora bancos, correios e serviços do governo permaneçam fechados.",
  },
  "ca:boxing-day": {
    summary:
      "O Boxing Day, em 26 de dezembro, é um feriado federal no Canadá. Contagem regressiva ao vivo, datas de cinco anos e diferenças provinciais.",
    about:
      "No Canadá, o Boxing Day em 26 de dezembro é feriado legal para trabalhadores de jurisdição federal — como bancos, telecomunicações e ministérios federais — e feriado legal provincial em Ontário.",
    history:
      "Herdado da tradição da Commonwealth britânica, 26 de dezembro evoluiu no Canadá das doações de caridade e eventos esportivos para um grande dia de compras e convívio após o Natal.",
    observance:
      "Fora de Ontário e dos setores de jurisdição federal, o Boxing Day é feriado opcional ou não legal em províncias como Colúmbia Britânica, Alberta e Quebec, mesmo quando muitos escritórios ficam fechados entre o Natal e o Ano Novo.",
    planning:
      "Quando 26 de dezembro cai em fim de semana, empregadores federais e bancos canadenses transferem a data observada para segunda-feira (ou terça, se o Natal já ocupou a segunda). As lojas canadenses costumam abrir para as promoções da Boxing Week.",
  },
  "au:boxing-day": {
    summary:
      "O Boxing Day, em 26 de dezembro, é um feriado público na Austrália. Contagem regressiva ao vivo, datas de cinco anos e regras estaduais.",
    about:
      "Na Austrália, 26 de dezembro é feriado público nacional — chamado de Boxing Day na maior parte do país e Proclamation Day na Austrália do Sul.",
    history:
      "Observado desde a era colonial australiana, 26 de dezembro está enraizado na cultura nacional pelo teste de críquete do Boxing Day no Melbourne Cricket Ground e pela largada da regata Sydney-Hobart.",
    observance:
      "Quando 26 de dezembro cai em sábado ou domingo na Austrália, os estados definem um feriado público adicional ou substituto na segunda ou terça-feira (coordenando com a substituição do Natal quando ambos caem no fim de semana).",
    planning:
      "Bancos, órgãos do governo e correios australianos fecham em 26 de dezembro, enquanto grandes shopping centers abrem cedo para as liquidações do Boxing Day.",
  },

  /* ---------------- St. Stephen's Day (DE, IT) ---------------- */
  "de:st-stephens-day": {
    summary:
      "O St. Stephen's Day (2. Weihnachtstag), em 26 de dezembro, é um feriado federal na Alemanha. Contagem regressiva ao vivo e datas de cinco anos.",
    about:
      "Na Alemanha, 26 de dezembro é oficialmente o Zweiter Weihnachtstag (Segundo Dia de Natal, também ligado a Santo Estêvão) e é feriado legal obrigatório nos dezesseis estados federais.",
    history:
      "A Alemanha observa há muito tempo dois feriados legais consecutivos de Natal, para que as famílias extensas possam visitar parentes em 26 de dezembro após as celebrações mais tranquilas da véspera e do dia 25.",
    observance:
      "A lei alemã de feriados não prevê substituição de fim de semana quando 26 de dezembro cai em sábado ou domingo. Pelas leis estaduais de fechamento, todas as lojas e supermercados permanecem fechados em 26 de dezembro.",
    planning:
      "Espere dois dias consecutivos de supermercados fechados na Alemanha, em 25 e 26 de dezembro; restaurantes costumam exigir reserva para os almoços do Zweiter Weihnachtstag.",
  },
  "it:st-stephens-day": {
    summary:
      "O St. Stephen's Day (Santo Stefano), em 26 de dezembro, é um feriado nacional na Itália. Contagem regressiva ao vivo e datas de cinco anos.",
    about:
      "Na Itália, 26 de dezembro é o Santo Stefano, feriado civil e católico nacional em homenagem a Santo Estêvão, o primeiro mártir cristão, logo após o Natale.",
    history:
      "O Santo Stefano foi incluído na lista oficial de feriados italianos pela Lei 260 de 1949 para dar aos trabalhadores um dia adicional de descanso após o Natal, ao lado das visitas em família.",
    observance:
      "Como os outros feriados nacionais italianos, o Santo Stefano não é transferido para segunda-feira quando 26 de dezembro cai em sábado ou domingo. Repartições, bancos e escolas ficam fechados em todo o país.",
    planning:
      "Muitas famílias italianas aproveitam o Santo Stefano para visitar presépios (presepi), almoçar em família ou viajar para estações de montanha, enquanto o transporte opera com horários de feriado.",
  },

  /* ---------------- Ascension Day (FR, DE) ---------------- */
  "fr:ascension-day": {
    summary:
      "A Quinta-feira da Ascensão (l'Ascension) é um feriado público na França, 39 dias após a Páscoa. Contagem regressiva ao vivo e datas de cinco anos.",
    about:
      "Na França, o Jeudi de l'Ascension cai na quinta-feira 39 dias após o Domingo de Páscoa e é um dos onze feriados legais (jours fériés).",
    history:
      "Celebrada pela igreja cristã ocidental desde o século 4, a Quinta-feira da Ascensão foi mantida no direito civil francês pelo Artigo L3133-1 do Code du travail.",
    observance:
      "Como a Ascensão sempre cai em uma quinta-feira, em maio ou no início de junho, é a ocasião mais comum na França para 'faire le pont' — tirar a sexta-feira de folga e emendar um fim de semana de quatro dias. As escolas francesas muitas vezes fecham na sexta-feira após a Ascensão (Pont de l'Ascension).",
    planning:
      "Repartições públicas, bancos e escolas fecham em toda a França na Quinta-feira da Ascensão, e muitos pequenos negócios também fecham na sexta-feira.",
  },
  "de:ascension-day": {
    summary:
      "A Quinta-feira da Ascensão (Christi Himmelfahrt) é um feriado federal na Alemanha, 39 dias após a Páscoa. Contagem regressiva ao vivo e datas de cinco anos.",
    about:
      "Na Alemanha, o Christi Himmelfahrt cai na quinta-feira 39 dias após o Domingo de Páscoa e é feriado público legal nos dezesseis estados federais.",
    history:
      "Observada desde a Idade Média como festa da Ascensão, a quinta-feira também passou a ser amplamente celebrada na Alemanha como Vatertag (Dia dos Pais) ou Herrentag no fim do século 19.",
    observance:
      "Muitos funcionários alemães tiram a sexta-feira seguinte como Brückentag (dia de emenda), enquanto lojas e escritórios devem fechar na quinta-feira pelas leis estaduais de feriados.",
    planning:
      "Espere ruas de comércio tranquilas na quinta-feira, trilhas e cervejarias ao ar livre movimentadas nas saídas do Vatertag e mais viagens regionais de trem até domingo.",
  },

  /* ---------------- Whit Monday (FR, DE) ---------------- */
  "fr:whit-monday": {
    summary:
      "A Segunda-feira de Pentecostes (Lundi de Pentecôte) é um feriado público na França, 50 dias após a Páscoa. Contagem regressiva ao vivo e datas de cinco anos.",
    about:
      "Na França, o Lundi de Pentecôte cai na segunda-feira após Pentecostes (50 dias após o Domingo de Páscoa) e continua sendo um dos onze feriados legais do Código do Trabalho francês.",
    history:
      "Entre 2005 e 2007, a França tornou brevemente o Lundi de Pentecôte o dia padrão não remunerado da 'Journée de solidarité pour l'autonomie', para financiar o cuidado de idosos e pessoas com deficiência; desde 2008, empregadores e sindicatos podem escolher outro dia.",
    observance:
      "Por isso, escolas e administrações públicas francesas fecham na Segunda-feira de Pentecostes na maioria dos casos, enquanto algumas empresas privadas abrem e designam os funcionários para trabalhar como dia de solidariedade.",
    planning:
      "Confirme diretamente com escritórios, bancos e fornecedores franceses se eles observam o Lundi de Pentecôte como folga ou o designam como Journée de solidarité.",
  },
  "de:whit-monday": {
    summary:
      "A Segunda-feira de Pentecostes (Pfingstmontag) é um feriado federal na Alemanha, 50 dias após a Páscoa. Contagem regressiva ao vivo e datas de cinco anos.",
    about:
      "Na Alemanha, o Pfingstmontag (Segunda-feira de Pentecostes) cai 50 dias após o Domingo de Páscoa e é feriado público legal obrigatório em todos os estados federais.",
    history:
      "Marcando o segundo dia de Pentecostes (Pfingsten), o Pfingstmontag permanece protegido de forma uniforme nos dezesseis estados, muitas vezes abrindo uma ou duas semanas de férias escolares (Pfingstferien) em estados do sul, como Baviera e Baden-Württemberg.",
    observance:
      "Não há exceção opcional de 'dia de solidariedade' na Alemanha: lojas, bancos, escolas e repartições públicas fecham em todo o país no Pfingstmontag.",
    planning:
      "Planeje-se para o fechamento do comércio no Domingo e na Segunda-feira de Pentecostes na Alemanha, e espere pico de trânsito de feriado nas autobahns do sul do país.",
  },

  /* ---------------- All Saints' Day (FR, IT) ---------------- */
  "fr:all-saints-day": {
    summary:
      "O Dia de Todos os Santos (Toussaint), em 1º de novembro, é um feriado público na França. Contagem regressiva ao vivo e datas de cinco anos para a França.",
    about:
      "Na França, 1º de novembro — conhecido localmente como La Toussaint — é um dos onze feriados legais (jours fériés), dedicado a homenagear os santos e lembrar os parentes falecidos.",
    history:
      "Enraizado nas comemorações cristãs antigas fixadas em 1º de novembro nos séculos 8 e 9, o La Toussaint passou a integrar o calendário escolar de outono francês (vacances de la Toussaint).",
    observance:
      "A lei francesa não transfere 1º de novembro quando cai em fim de semana. As famílias tradicionalmente visitam cemitérios para colocar crisântemos em vasos nos túmulos antes ou no dia 1º de novembro.",
    planning:
      "Prefeituras, bancos e correios franceses fecham em 1º de novembro, enquanto floriculturas e as áreas dos cemitérios recebem muito movimento local.",
  },
  "it:all-saints-day": {
    summary:
      "O Dia de Todos os Santos (Tutti i Santi), em 1º de novembro, é um feriado nacional na Itália. Contagem regressiva ao vivo e datas de cinco anos.",
    about:
      "Na Itália, 1º de novembro é a Festa di Ognissanti (ou Tutti i Santi), feriado civil e católico nacional reconhecido pela lei italiana.",
    history:
      "Fixado em 1º de novembro pelo Papa Gregório IV no século 9, o Ognissanti antecede a Comemoração dos Mortos (Il Giorno dei Morti) em 2 de novembro, que não é feriado público.",
    observance:
      "Quando 1º de novembro cai em sábado ou domingo na Itália, não é concedida segunda-feira substituta. Em dias úteis, escolas, repartições públicas e a maioria das empresas fecham em todo o país.",
    planning:
      "Espere estradas movimentadas para os cemitérios em 1º e 2 de novembro em toda a Itália, além de horários de transporte público de feriado no dia 1º.",
  },

  /* ---------------- India Republic Day (separates IN from IT) ---------------- */
  "republic-day-in": {
    summary:
      "O Dia da República na Índia, em 26 de janeiro, celebra a Constituição de 1950. Contagem regressiva ao vivo e calendário de cinco anos para a Índia.",
    about:
      "O Dia da República é um dos três feriados públicos nacionais da Índia, celebrado anualmente em 26 de janeiro para homenagear a data de 1950 em que a Constituição da Índia entrou em vigor e substituiu o Government of India Act de 1935.",
    history:
      "26 de janeiro foi escolhido porque o Congresso Nacional Indiano havia proclamado o Purna Swaraj (independência completa) em 26 de janeiro de 1930. A cerimônia principal tem o desfile do Dia da República ao longo do Kartavya Path, em Nova Délhi.",
    observance:
      "Observado em todos os estados e territórios da união indianos em 26 de janeiro, sem substituição de fim de semana, o Dia da República é obrigatório pelas regras nacionais de feriados para órgãos do governo, escolas, bancos e tribunais.",
    planning:
      "Órgãos do governo central e estadual, bancos e as bolsas indianas (NSE/BSE) fecham em 26 de janeiro, com grandes restrições de trânsito e perímetros de segurança no centro de Nova Délhi durante o desfile da manhã.",
  },

  /* ---------------- Portugal holidays ---------------- */
  "pt:new-years-day": {
    summary:
      "O Dia de Ano Novo (Ano Novo), em 1º de janeiro, é um feriado público em Portugal. Contagem regressiva ao vivo, datas dos próximos cinco anos e regras de observância portuguesas.",
    about:
      "Em Portugal, 1º de janeiro é um feriado público nacional comemorado em todo o país pela Decreto-Lei n.º 7/99.",
    history:
      "1º de janeiro foi estabelecido como feriado público em Portugal desde o século 19, tradição hereditária dos domínios portugueses.",
    observance:
      "Em Portugal, o Ano Novo é um feriado fixo, não há substituição de fim de semana. Escritórios públicos, bancos e escolas fecham em todo o país.",
    planning:
      "Empresas e bancos portugueses fecham em 1º de janeiro. Reserve viagens e verifique horários de funcionamento de lojas e serviços.",
  },
  "pt:good-friday": {
    summary:
      "A Sexta-feira Santa (Sexta-Feira Santa) é um feriado público em Portugal. Contagem regressiva ao vivo, datas dos próximos cinco anos e regras de observância.",
    about:
      "Em Portugal, a Sexta-feira Santa é um feriado público nacional, comemorada dois dias antes do Domingo de Páscoa.",
    history:
      "A tradição da Sexta-feira Santa como feriado remonta ao período católico em Portugal, consolidada na legislação pública.",
    observance:
      "A Sexta-feira Santa não é transferida em Portugal. Bancos, escritórios governamentais e escolas fecham no dia.",
    planning:
      "Muitas empresas e bancos fecham. Reserve verificações de serviços essenciais se precisar de atendimento específico.",
  },
  "pt:labor-day": {
    summary:
      "O Dia do Trabalho (1º de maio) é um feriado público em Portugal. Contagem regressiva ao vivo, datas dos próximos cinco anos e regras de observância.",
    about:
      "Em Portugal, o Dia do Trabalho em 1º de maio é um feriado público nacional, comemorado por toda a União Europeia.",
    history:
      "1º de maio foi estabelecido como feriado em Portugal em 1919, inspirado nos comemorativos internacionais do movimento operário.",
    observance:
      "Em Portugal, o Dia do Trabalho é um feriado fixo. Escritórios públicos, bancos e empresas fecham em todo o país.",
    planning:
      "Muitas comemorações sindicais e eventos públicos ocorrem em 1º de maio. Evite agendar atividades comerciais ou serviços essenciais neste dia.",
  },
  "pt:portugal-day": {
    summary:
      "O Dia de Portugal e dos Enfantamentos, em 10 de junho, é um feriado nacional. Contagem regressiva ao vivo, datas dos próximos cinco anos e regras de observância.",
    about:
      "Em Portugal, 10 de junho é o Dia de Portugal e dos Enfantamentos, comemorando a bandeira portuguesa e o descobrimento do país por Vasco da Gama em 1498.",
    history:
      "10 de junho foi escolhido como Dia de Portugal em 1911, em homenagem ao dia em que Vasco da Gama chegou à Índia em 1498. O 'Enfantamentos' faz referência aos países ultramarinos colonizados.",
    observance:
      "Em Portugal, o Dia de Portugal é um feriado nacional em todo o território. Escritórios públicos, bancos e escolas fecham.",
    planning:
      "Celebrações cívicas, desfiles e festivais ocorrem em todo o país, especialmente em Lisboa. Evite agendar atividades neste dia.",
  },
  "pt:assumption-day": {
    summary:
      "A Assunção de Nossa Senhora, em 15 de agosto, é um feriado público em Portugal. Contagem regressiva ao vivo, datas dos próximos cinco anos e regras de observância.",
    about:
      "Em Portugal, a Assunção de Nossa Senhora em 15 de agosto é um feriado público nacional, celebrado especialmente nas regiões do Algarve e Aveiro.",
    history:
      "A Assunção foi estabelecida como feriado público em Portugal no século 20, como parte das celebrações católicas do Ano de los Munduxis (1950).",
    observance:
      "Em Portugal, a Assunção é um feriado fixo. Bancos, escritórios e escolas fecham em todo o país. No Algarve, muitas empresas também fecham ou abrem com horário reduzido.",
    planning:
      "Dia de pico de turismo no Algarve. Evite agendar atividades no final de agosto, especialmente no sul do país.",
  },
  "pt:all-saints-day": {
    summary:
      "O Dia de Todos os Santos, em 1º de novembro, é feriado público em Portugal. Contagem regressiva ao vivo, datas dos próximos cinco anos e regras de observância.",
    about:
      "Em Portugal, o Dia de Todos os Santos em 1º de novembro é um feriado público nacional para lembrar e homenagear os defuntos.",
    history:
      "A celebração do Dia de Todos os Santos remonta à Idade Média em Portugal, consolidada como feriado cultural e religioso.",
    observance:
      "Em Portugal, o Dia de Todos os Santos é um feriado fixo. Bancos e escritórios públicos fecham em todo o país.",
    planning:
      "Famílias visitam cemitérios para homenagear os entes queridos. Evite agendar atividades comerciais neste dia.",
  },
  "pt:armistice-day": {
    summary:
      "O Dia do Armistício, em 11 de novembro, é um feriado público em Portugal. Contagem regressiva ao vivo, datas dos próximos cinco anos e regras de observância.",
    about:
      "Em Portugal, o Dia do Armistício em 11 de novembro comemora o fim da Primeira Guerra Mundial em 1918.",
    history:
      "11 de novembro foi estabelecido como feriado em Portugal em 1919, como memória do armistício de 1918.",
    observance:
      "Em Portugal, o Dia do Armistício é um feriado fixo. Cerimônias oficiais acontecem em todo o país, especialmente em Lisboa.",
    planning:
      "Eventos comemorativos e cerimônias militares são realizados. Bancos e escritórios fecham.",
  },
  "pt:christmas": {
    summary:
      "O Natal, em 25 de dezembro, é um feriado público em Portugal. Contagem regressiva ao vivo, datas dos próximos cinco anos e regras de observância.",
    about:
      "Em Portugal, o Natal em 25 de dezembro é um feriado público nacional, celebrado por família e com muitas tradições como a comidinha de Natal e os reis magos.",
    history:
      "O Natal foi estabelecido como feriado público em Portugal no século 19, tradição trazida pelos colonizadores portugueses e influenciada pelo catolicismo.",
    observance:
      "Em Portugal, o Natal é um feriado fixo. Bancos, escritórios e escolas fecham em todo o país. A Epifania em 6 de janeiro também é um dia de celebração importante.",
    planning:
      "É o maior período de fechamento comercial no ano. Lojas e supermercados têm horários limitados antes e depois do Natal.",
  },
  "independence-day-in": {
    summary:
      "A Independência da Índia, em 15 de agosto, celebra o fim do domínio britânico. Contagem regressiva ao vivo, calendário de cinco anos para a Índia.",
    about:
      "A Independência da Índia em 15 de agosto é um feriado nacional, comemorando o fim do domínio colonial britânico em 1947.",
    history:
      "15 de agosto foi escolhido como Dia da Independência da Índia por Mahatma Gandhi e o Congresso Nacional Indiano, em homenagem à revolta de 1857. A data foi oficializada como feriado federal em 1950.",
    planning:
      "Órgãos do governo, bancos e escolas fecham em toda a Índia. Eventos cívicos e desfiles são realizados em Nova Délhi e outras cidades maiores.",
  },
};
