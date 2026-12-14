import type { CountryCode, CountryInfo } from "../lib/holidayTypes";

export const COUNTRIES: Record<CountryCode, CountryInfo> = {
  BR: {
    code: "BR",
    slug: "br",
    businessSlug: "br",
    name: "Brasil",
    shortName: "BR",
    flag: "🇧🇷",
    flagUrl: "/flags/br.svg",
    adjective: "Brasileira",
    observedRule: "none",
    businessSeoTitle: "Calculadora de Dias Úteis e Feriados no Brasil",
    businessSeoDescription: (year: number) =>
      `Contar dias úteis no Brasil entre duas datas, excluindo finais de semana e feriados brasileiros usando datas observadas. Veja dias de trabalho restantes em ${year}.`,
    businessGuide: {
      heading: "Como os feriados brasileiros afetam a contagem",
      intro:
        "O calendário de feriados nacionais do Brasil inclui feriários nacionais e regionais ao longo do ano, como o Carnaval, Tiradentes, Dia do Trabalho e Natal.",
      rules:
        "Segundo regras federais, se um feriado cair em sábado, é observado na sexta-feira anterior. Se cair em domingo, é observado na segunda-feira seguinte. Os feriados estaduais e municipais variam por região e podem não ser incluídos automaticamente.",
      scheduleNote:
        "Agências federais, o Correio Brasileiro e os mercados financeiros fecham nos feriados nacionais. Empresas privadas e bancos também podem seguir o calendário do Banco Central, mas feriados estaduais e locais não são padronizados nacionalmente.",
    },
  },
  US: {
    code: "US",
    slug: "us",
    businessSlug: "us",
    name: "Estados Unidos",
    shortName: "US",
    flag: "🇺🇸",
    flagUrl: "/flags/us.svg",
    adjective: "Federal dos EUA",
    observedRule: "us-federal",
    businessSeoTitle: "Calculadora de Dias Úteis e Feriados dos EUA",
    businessSeoDescription: (year: number) =>
      `Contar dias úteis nos Estados Unidos entre duas datas, excluindo fins de semana e feriados federais dos EUA usando datas observadas. Veja dias de trabalho restantes em ${year}.`,
    businessGuide: {
      heading: "Como os feriados federais dos EUA afetam a contagem",
      intro:
        "O calendário federal dos Estados Unidos inclui onze feriados públicos anuais, desde o Dia de Ano Novo e o Dia de Martin Luther King Jr. até o Dia de Ação de Graças e o Natal.",
      rules:
        "De acordo com as regras federais, um feriado que cair em sábado é observado na sexta-feira anterior, e um feriado que cair em domingo é observado no dia útil seguinte. Ao calcular dias úteis, esta ferramenta exclui o dia da semana observado em vez da data do fim de semana.",
      scheduleNote:
        "Agências federais, o Serviço Postal dos EUA e os mercados de valores fecham em todos os onze feriados federais, enquanto muitos empregadores privados e bancos de varejo também seguem o calendário da Reserva Federal. Observâncias estaduais como o Dia dos Patriotas ou dias eleitorais locais não são incluídas automaticamente.",
    },
  },
  GB: {
    code: "GB",
    slug: "gb",
    businessSlug: "uk",
    name: "Reino Unido",
    shortName: "UK",
    flag: "🇬🇧",
    flagUrl: "/flags/gb.svg",
    adjective: "Bancário do Reino Unido",
    observedRule: "next-weekday",
    businessSeoTitle: "Calculadora de Dias Úteis e Feriados do Reino Unido",
    businessSeoDescription: (year: number) =>
      `Contar dias úteis no Reino Unido entre duas datas, excluindo fins de semana e feriados públicos do Reino Unido usando datas observadas. Veja dias de trabalho restantes em ${year}.`,
    businessGuide: {
      heading: "Como os feriados bancários do Reino Unido afetam a contagem",
      intro:
        "O calendário padrão da Inglaterra e da Paés do Gales cobre oito feriados bancários anuais: Dia de Ano Novo, Sexta-feira Santa, Segunda-feira de Páscoa, dois feriados bancários de maio, o Feriado Bancário de Verão de Agosto, Natal e Boxing Day.",
      rules:
        "Sempre que um feriado bancário fixo do Reino Unido cair em sábado ou domingo, um dia substituto é movido para o próximo dia útil disponível. Se Natal e Boxing Day caírem ambos em fim de semana, dois dias úteis consecutivos são atribuídos (como segunda e terça-feira) para que nenhum feriado seja perdido.",
      scheduleNote:
        "Bancos, departamentos governamentais e a maioria das escritórios corporativos fecham nos feriados bancários. A Escócia e a Nova Irlanda observam datas regionais adicionais, como o Dia de Santa André ou a Batalha do Boyne, que podem ser tratados ajustando os dias não trabalháveis.",
    },
  },
  CA: {
    code: "CA",
    slug: "ca",
    businessSlug: "canada",
    name: "Canadá",
    shortName: "Canada",
    flag: "🇨🇦",
    flagUrl: "/flags/ca.svg",
    adjective: "Estatutária Canadense",
    observedRule: "next-weekday",
    businessSeoTitle: "Calculadora de Dias Úteis e Feriados do Canadá",
    businessSeoDescription: (year: number) =>
      `Contar dias úteis no Canadá entre duas datas, excluindo fins de semana e feriados estatutários canadenses. Veja dias de trabalho restantes em ${year}.`,
    businessGuide: {
      heading: "Como os feriados estatutários canadenses afetam a contagem",
      intro:
        "O Canadá mescla feriados estatutários federais em todo o país—como o Dia de Ano Novo, Sexta-feira Santa, Dia da Independência Canadense, Dia do Trabalho, Opgan do Colheito e Natal—com feriados cívicos e provinciais amplamente observados, incluindo Family Day e Victoria Day.",
      rules:
        "Quando o Dia de Ano Novo, Aniversário do Canadá, Dia da Remembrança, Natal ou Boxing Day cair em fim de semana, os ambientes feederais e bancos observam um feriado substituto no próximo dia útil disponível, adiantando Boxing Day se Natal já tiver reclamado segunda-feira.",
      scheduleNote:
        "Como as normas de emprego no Canadá são divididas entre indústrias federais e dez províncias mais três territórios, certos feriados como Family Day, Civic Holiday ou National Day for Truth and Reconciliation variam por província e empregador.",
    },
  },
  AU: {
    code: "AU",
    slug: "au",
    businessSlug: "australia",
    name: "Austrália",
    shortName: "Australia",
    flag: "🇦🇺",
    flagUrl: "/flags/au.svg",
    adjective: "Nacional Australiana",
    observedRule: "next-weekday",
    businessSeoTitle: "Calculadora de Dias Úteis e Feriados da Austrália",
    businessSeoDescription: (year: number) =>
      `Contar dias úteis na Austrália entre duas datas, excluindo fins de semana e feriados públicos australianos. Veja dias de trabalho restantes em ${year}.`,
    businessGuide: {
      heading: "Como os feriados públicos australianos afetam a contagem",
      intro:
        "O quadro nacional de feriados públicos australianos inclui o Dia de Ano Novo, Australia Day, Sexta-feira Santa, Segunda-feira de Páscoa, ANZAC Day, Aniversário do Rei, Natal e Boxing Day.",
      rules:
        "A maioria dos feriados fixos australianos—exceto ANZAC Day—recebe um feriado público de dia útil substituto ou adicional quando caem em sábado ou domingo, garantindo dias substitutos consecutivos quando Natal e Boxing Day se sobreponham ao fim de semana.",
      scheduleNote:
        "Diferentes estados e territórios australianos adicionam datas regionais, como Melbourne Cup Day na Vitória ou datas distintas de Aniversário do Rei no Queensland e na Austrália Ocidental, então verifique os gabinetes estaduais para prazos de folha de pagamento ou tribunal.",
    },
  },
  FR: {
    code: "FR",
    slug: "fr",
    businessSlug: "france",
    name: "França",
    shortName: "France",
    flag: "🇫🇷",
    flagUrl: "/flags/fr.svg",
    adjective: "Nacional Francesa",
    observedRule: "none",
    businessSeoTitle: "Calculadora de Dias Úteis e Feriados da França",
    businessSeoDescription: (year: number) =>
      `Contar dias úteis na França entre duas datas, excluindo fins de semana e feriados públicos franceses. Veja dias de trabalho restantes em ${year}.`,
    businessGuide: {
      heading: "Como os feriados públicos franceses (jours fériés) afetam a contagem",
      intro:
        "A França metropolitana reconhece onze feriados públicos estatutários (jours fériés), combinando aniversários civis como o Dia da Bastilha, Dia da Vitória e Armistício com festas cristãs móveis ligadas à Páscoa.",
      rules:
        "A França não desloca feriados públicos no fim de semana para segunda-feira ou sexta-feira anterior. Se o Dia da Bastilha ou a Assunção caírem em sábado ou domingo, nenhum dia útil substituto é concedido automaticamente, então a contagem de dias úteis só diminui quando o feriado cair de segunda a sexta.",
      scheduleNote:
        "Maio na França frequentemente concentra Labore Day, Dia da Vitória, Quinta-feira da Ascensão e Segunda-feira de Pentecostes em algumas semanas, criando 'faire le pont' dias de ponte populares onde escritórios tomam um sexta-feira extra—embora apenas datas estatutárias sejam excluídas automaticamente.",
    },
  },
  DE: {
    code: "DE",
    slug: "de",
    businessSlug: "germany",
    name: "Alemanha",
    shortName: "Germany",
    flag: "🇩🇪",
    flagUrl: "/flags/de.svg",
    adjective: "Federal Alemã",
    observedRule: "none",
    businessSeoTitle: "Calculadora de Dias Úteis e Feriados da Alemanha",
    businessSeoDescription: (year: number) =>
      `Contar dias úteis na Alemanha entre duas datas, excluindo fins de semana e feriados públicos alemães. Veja dias de trabalho restantes em ${year}.`,
    businessGuide: {
      heading: "Como os feriados federais alemães (Feiertage) afetam a contagem",
      intro:
        "A Alemanha observa nove feriados públicos em todo o país através de todos os dezesseis Bundesländer: Dia de Ano Novo, Sexta-feira Santa, Segunda-feira de Páscoa, Tag der Arbeit, Quinta-feira da Ascensão, Segunda-feira de Pentecostes, German Unity Day, Natal e o segundo dia de Natal.",
      rules:
        "De acordo com a lei alemã, os feriados públicos permanecem fixos na data real do calendário sem transferência para fim de semana. Quando o German Unity Day ou Natal cair em sábado ou domingo, os escritórios não fecham na segunda-feira em substituição.",
      scheduleNote:
        "Vários feriados cristãos e regionais adicionais—incluindo Epifania, Corpo de Deus, Todos os Santos e Dia da Reforma—apenas se aplicam em estados específicos da Alemanha como Baviera, Baden-Württemberg ou Renânia do Norte-Vestfália.",
    },
  },
  IT: {
    code: "IT",
    slug: "it",
    businessSlug: "italy",
    name: "Itália",
    shortName: "Italy",
    flag: "🇮🇹",
    flagUrl: "/flags/it.svg",
    adjective: "Nacional Italiana",
    observedRule: "none",
    businessSeoTitle: "Calculadora de Dias Úteis e Feriados da Itália",
    businessSeoDescription: (year: number) =>
      `Contar dias úteis na Itália entre duas datas, excluindo fins de semana e feriados públicos italianos. Veja dias de trabalho restantes em ${year}.`,
    businessGuide: {
      heading: "Como os feriados nacionais italianos afetam a contagem",
      intro:
        "A Itália observa doze feriados públicos nacionais em marcos civis—Dia da Liberdade, Dia do Trabalho e Festa della República—e festas católicas como Epifania, Ferragosto, Todos os Santos, Immaculada Conceição, Natal e San Estêvão.",
      rules:
        "Os feriados estatutários italianos não são deslocados para um dia da semana próximo quando caem em fim de semana, então apenas feriados que cairem de segunda a sexta reduzem a contagem de dias úteis.",
      scheduleNote:
        "Além do calendário nacional, grandes cidades italianas fecham escritórios nos feriados das suas santa patronagens—como San Giovanni em Turim e Florença, ou Santos Pedro e Paulo em Roma no dia 29 de junho—e muitos negócios desaceleram em torno de meados de agosto no Ferragosto.",
    },
  },
  IN: {
    code: "IN",
    slug: "in",
    businessSlug: "india",
    name: "Índia",
    shortName: "India",
    flag: "🇮🇳",
    flagUrl: "/flags/in.svg",
    adjective: "Gazeteada Indiana",
    observedRule: "none",
    businessSeoTitle: "Calculadora de Dias Úteis e Feriados da Índia",
    businessSeoDescription: (year: number) =>
      `Contar dias úteis na Índia entre duas datas, excluindo fins de semana e feriados gazetados indianos. Veja dias de trabalho restantes em ${year}.`,
    businessGuide: {
      heading: "Como os feriados gazetados indianos afetam a contagem",
      intro:
        "O calendário central da Índia abrange três feriados nacionais fixos—Dia da República, Dia da Independência e Gandhi Jayanti—junto com principais feriados hindus, islâmicos, sikh, jain, budistas e cristãos gazetados cujas datas mudam anualmente por calendários lunares.",
      rules:
        "Os feriados gazetados centrais na Índia são observados na data exata do calendário sem transferência para fim de semana, então uma festa que cair em domingo não é automaticamente transferida para segunda-feira.",
      scheduleNote:
        "Enquanto os escritórios federais do governo central seguem a lista principal de gazetados, os bancos indianos seguem calendários específicos por estado para títulos negociáveis e negócios privados frequentemente combinam meias jornadas de sábado ou sábados alternados com feriados de festival estaduais.",
    },
  },
  PT: {
    code: "PT",
    slug: "pt",
    businessSlug: "pt",
    name: "Portugal",
    shortName: "PT",
    flag: "🇵🇹",
    flagUrl: "/flags/pt.svg",
    adjective: "Portuguesa",
    observedRule: "none",
    businessSeoTitle: "Calculadora de Dias úteis em Portugal",
    businessSeoDescription: (year: number) =>
      `Contar dias úteis em Portugal entre duas datas, excluindo fins de semana e feriados portugueses usando datas observadas. Veja dias de trabalho restantes em ${year}.`,
    businessGuide: {
      heading: "Como os feriados portugueses afetam a contagem",
      intro:
        "O calendário de feriados nacionais de Portugal inclui feriados nacionais ao longo do ano, como o Dia de Ano Novo, o Dia do Trabalho, o Dia de Portugal e o Natal.",
      rules:
        "Segundo regras gerais, se um feriado cair em sábado, é observado na sexta-feira anterior. Se cair em domingo, é observado na segunda-feira seguinte. Os feriados regionais e municipais variam por distrito e podem não ser incluídos automaticamente.",
      scheduleNote:
        "Agências federais, os Correios e os mercados financeiros fecham nos feriados nacionais. Empresas privadas e bancos também podem seguir o calendário do Banco de Portugal, mas feriados regionais e locais não são padronizados nacionalmente.",
    },
  },
};

export const COUNTRY_LIST = Object.values(COUNTRIES);

export const COUNTRY_BY_SLUG: Record<string, CountryInfo> = Object.fromEntries(
  COUNTRY_LIST.map((country) => [country.slug, country]),
);

export const COUNTRY_BY_BUSINESS_SLUG: Record<string, CountryInfo> = Object.fromEntries(
  COUNTRY_LIST.map((country) => [country.businessSlug, country]),
);

/**
 * Resolve a country from any URL-friendly value. Accepts the ISO code (`BR`),
 * the holiday slug (`br`) and the business-days slug (`br`), so old links and
 * parameterized deep links keep working.
 */
export function resolveCountryParam(
  value: string | null | undefined,
): CountryInfo | undefined {
  if (!value) return undefined;
  const normalized = value.trim().toLowerCase();
  return COUNTRY_LIST.find(
    (country) =>
      country.code.toLowerCase() === normalized ||
      country.slug.toLowerCase() === normalized ||
      country.businessSlug.toLowerCase() === normalized,
  );
}

export function isCountryCode(value: unknown): value is CountryCode {
  return typeof value === "string" && value in COUNTRIES;
}