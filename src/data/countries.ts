import type { CountryInfo } from "../lib/holidayTypes";

const countries: Record<string, CountryInfo> = {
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
    adjective: "US Federal",
    observedRule: "us-federal",
    businessSeoTitle: "Calculadora de Dias Úteis e Feriados nos EUA",
    businessSeoDescription: (year: number) =>
      `Contar dias úteis nos EUA entre duas datas, excluindo finais de semana e feriados federais dos EUA usando datas observadas. Veja dias de trabalho restantes em ${year}.`,
    businessGuide: {
      heading: "Como os feriados federais dos EUA afetam a contagem",
      intro:
        "O calendário federal dos Estados Unidos inclui onze feriados públicos previstos no Título 5 do Código dos EUA. Agências federais, o Serviço Postal e as principais bolsas de valores fecham no dia.",
      rules:
        "Pelas regras federais, se um feriado cair em sábado, os órgãos federais fecham na sexta-feira; se cair em domingo, fecham na segunda-feira. Empregadores privados e redes de varejo costumam abrir no feriado, enquanto bancos e tribunais ficam fechados.",
      scheduleNote:
        "Agências federais, o Serviço Postal dos EUA e os mercados de valores mobiliários fecham nos feriados federais. Muitos empregadores e bancos também seguem o calendário do Federal Reserve."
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
    adjective: "UK Bank",
    observedRule: "next-weekday",
    businessSeoTitle: "Calculadora de Dias Úteis e Feriados do Reino Unido",
    businessSeoDescription: (year: number) =>
      `Contar dias úteis no Reino Unido entre duas datas, excluindo finais de semana e feriados públicos do Reino Unido usando datas observadas. Veja dias de trabalho restantes em ${year}.`,
    businessGuide: {
      heading: "Como os feriados bancários do Reino Unido afetam a contagem",
      intro:
        "O calendário padrão da Inglaterra e Gales cobre oito feriados bancários anuais: Ano Novo, Sexta-feira Santa, Segunda-feira de Páscoa, dois feriados de Maio, o feriado de Agosto e o feriado de Natal, além do feriado de Boxing Day.",
      rules:
        "Sempre que um feriado bancário fixo cair em sábado ou domingo, é transferido para o próximo dia útil disponível. Se Natal e Boxing Day caírem em fim de semana, dois dias úteis consecutivos são designados como feriados substitutos.",
      scheduleNote:
        "Bancos de compensação, escritórios governamentais e a maioria dos escritórios corporativos fecham nos feriados bancários. Na Escócia, 2 de janeiro também é um feriado bancário separado (movido para terça-feira quando 1º ou 2 de janeiro coincidem com o fim de semana), como parte das comemorações do Hogmanay."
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
    adjective: "Canadian Statutory",
    observedRule: "next-weekday",
    businessSeoTitle: "Calculadora de Dias Úteis e Feriados do Canadá",
    businessSeoDescription: (year: number) =>
      `Contar dias úteis no Canadá entre duas datas, excluindo finais de semana e feriados estatutários canadenses. Veja dias de trabalho restantes em ${year}.`,
    businessGuide: {
      heading: "Como os feriados estatutários canadenses afetam a contagem",
      intro:
        "O Canadá combina feriados nacionais federais - como Ano Novo, Sexta-feira Santa, Dia de Canada, Dia do Trabalho, Dia de Ação de Graças e Natal - com feriados civis e provinciais como Dia da Família, Feriado Cívico e o Dia Nacional da Verdade e Reconciliação.",
      rules:
        "Quando Ano Novo, Dia de Canada, Dia de Lembrança, Natal ou Boxe de Natal caem em fim de semana, os servidores federais e bancos observam o feriado no próximo dia útil. As regras provinciais definem se o setor privado folga na segunda-feira.",
      scheduleNote:
        "As normas de emprego no Canadá são divididas entre setores federais e dez províncias mais três territórios, resultando em variações nos feriados como o Dia da Família, o Feriado Cívico ou o Dia Nacional da Verdade e Reconciliação."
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
    adjective: "Australian National",
    observedRule: "next-weekday",
    businessSeoTitle: "Calculadora de Dias Úteis e Feriados da Austrália",
    businessSeoDescription: (year: number) =>
      `Contar dias úteis na Austrália entre duas datas, excluindo fins de semana e feriados públicos australianos. Veja dias de trabalho restantes em ${year}.`,
    businessGuide: {
      heading: "Como os feriados públicos australianos afetam a contagem",
      intro:
        "O calendário nacional de feriados públicos da Austrália inclui Ano Novo, Dia da Austrália, Sexta-feira Santa, Segunda-feira de Páscoa, Dia do ANZAC, Aniversário do Rei, Natal e Boxing Day.",
      rules:
        "A maioria dos feriados fixos na Austrália - exceto o Dia do ANZAC - recebe um feriado substituto ou adicional quando cai em sábado ou domingo, garantindo dois dias consecutivos quando Natal e Boxing Day se sobrepõem ao fim de semana.",
      scheduleNote:
        "Cada estado e território australiano adiciona feriados regionais como o Melbourne Cup Day na Victoria ou datas diferentes do Aniversário do Rei em Queensland e Austrália Ocidental, exigindo verificação dos gazetários estaduais para prazos de folha ou corte."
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
    adjective: "French National",
    observedRule: "none",
    businessSeoTitle: "Calculadora de Dias Úteis e Feriados da França",
    businessSeoDescription: (year: number) =>
      `Contar dias úteis na França entre duas datas, excluindo fins de semana e feriados públicos franceses. Veja dias de trabalho restantes em ${year}.`,
    businessGuide: {
      heading: "Como os feriados públicos franceses (jours fériés) afetam a contagem",
      intro:
        "A França reconhece onze feriados públicos (jours fériés) no Código do Trabalho, combinando aniversários civis como o Dia da Bastilha com feriados móveis cristãos ligados à Páscoa.",
      rules:
        "A França não transfere feriados públicos para segunda-feira quando caem em fim de semana. Se o Bastille Day ou o Dia da Assunção caírem em sábado ou domingo, não há substituição automática, e a redução de dias úteis ocorre apenas quando o feriado cai de segunda a sexta-feira.",
      scheduleNote:
        "Maio na França frequentemente concentra o Dia do Trabalho, o Dia da Vitória, o Dia de Ascensão e a Segunda-feira de Pentecostes em poucos dias, criando popularmente 'faire le pont' - dias de feriado prolongados em que muitos funcionários tiram sexta-feira de folga."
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
    adjective: "German Federal",
    observedRule: "none",
    businessSeoTitle: "Calculadora de Dias Úteis e Feriados da Alemanha",
    businessSeoDescription: (year: number) =>
      `Contar dias úteis na Alemanha entre duas datas, excluindo fins de semana e feriados públicos alemães. Veja dias de trabalho restantes em ${year}.`,
    businessGuide: {
      heading: "Como os feriados federais alemães (Feiertage) afetam a contagem",
      intro:
        "A Alemanha observa nove feriados públicos nacionais em todos os dezesseis estados federais: Ano Novo, Sexta-feira Santa, Segunda-feira de Páscoa, Dia do Trabalho, Dia da Ascensão, Segunda-feira de Pentecostes, Dia da Unidade Alemã e os dois dias de Natal.",
      rules:
        "A lei alemã não transfere feriados públicos para segunda-feira quando caem em fim de semana. Lojas e supermercados permanecem fechados em 25 e 26 de dezembro por leis estaduais de fechamento do comércio.",
      scheduleNote:
        "Várias festas cristãs e regionais - como Epifania, Corpus Christi, Todos os Santos e a Reforma - são observadas apenas em alguns estados, como Baviera, Baden-Württemberg e Renânia do Norte-Vestfália."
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
    adjective: "Italian National",
    observedRule: "none",
    businessSeoTitle: "Calculadora de Dias Úteis e Feriados da Itália",
    businessSeoDescription: (year: number) =>
      `Contar dias úteis na Itália entre duas datas, excluindo fins de semana e feriados públicos italianos. Veja dias de trabalho restantes em ${year}.`,
    businessGuide: {
      heading: "Como os feriados nacionais italianos afetam a contagem",
      intro:
        "A Itália observa doze feriados nacionais que combinam marcos civis - como o Dia da Liberdade e o Dia do Trabalho - com feriados católicos como Epifania, Ferragosto, Todos os Santos, a Imaculada Conceição, o Natal e o Dia de Santo Estêvão.",
      rules:
        "Os feriados italianos são fixos em suas datas de calendário, sem transferência para segunda-feira quando caem em fim de semana. A redução de dias úteis ocorre apenas quando o feriado cai de segunda a sexta-feira.",
      scheduleNote:
        "Em agosto, a maioria das empresas italianas reduz suas operações para o Ferragosto, feriado em 15 de agosto que coincide com a Assunção. Muitas cidades e praias ficam movimentadas durante esse período."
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
    adjective: "Indian Gazetted",
    observedRule: "none",
    businessSeoTitle: "Calculadora de Dias Úteis e Feriados da Índia",
    businessSeoDescription: (year: number) =>
      `Contar dias úteis na Índia entre duas datas, excluindo fins de semana e feriados oficiais gazetted. Veja dias de trabalho restantes em ${year}.`,
    businessGuide: {
      heading: "Como os feriados oficiais indianos afetam a contagem",
      intro:
        "O calendário central da Índia inclui três feriados nacionais fixos - Dia da República, Dia da Independência e o Dia de Gandhi - além de feriados gazetted hindus, islâmicos, siques, jainistas, budistas e cristãos, cujas datas variam anualmente conforme o calendário lunar.",
      rules:
        "Os feriados gazetted no nível central da Índia são observados em suas datas exatas sem transferência para o próximo dia útil, mesmo que caiam em domingo.",
      scheduleNote:
        "Embora os órgãos governamentais federais sigam o calendário nacional, bancos e empresas privadas seguem calendários estaduais específicos e muitas vezes combinam meias-noites de sábado com feriados estaduais."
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
    businessSeoTitle: "Calculadora de Dias Úteis em Portugal",
    businessSeoDescription: (year: number) =>
      `Contar dias úteis em Portugal entre duas datas, excluindo fins de semana e feriados portugueses usando datas observadas. Veja dias de trabalho restantes em ${year}.`,
    businessGuide: {
      heading: "Como os feriados portugueses afetam a contagem",
      intro:
        "O calendário de feriados nacionais de Portugal inclui feriados como Ano Novo, Dia do Trabalho, Dia de Portugal e Natal ao longo do ano, com feriados regionais e municipais variando por distrito.",
      rules:
        "Quando um feriado cai em sábado no Portugal, é observado na sexta-feira anterior; quando cai em domingo, é observado na segunda-feira seguinte. Feriados regionais e municipais podem não ser incluídos automaticamente.",
      scheduleNote:
        "Agências federais, os Correios e os mercados financeiros fecham nos feriados nacionais. Empresas privadas e bancos podem seguir o calendário do Banco de Portugal, mas feriados regionais e locais não são padronizados nacionalmente."
    },
  },
};

export const COUNTRIES = countries;
export const COUNTRY_LIST = Object.values(countries);
export const COUNTRY_BY_SLUG: Record<string, CountryInfo> = Object.fromEntries(
  COUNTRY_LIST.map((country) => [country.slug, country]),
);

export function resolveCountryParam(param: string | null | undefined): (typeof COUNTRIES)[keyof typeof COUNTRIES] | undefined {
  if (!param) return undefined;
  const needle = param.trim().toLowerCase();
  if (!needle) return undefined;
  return Object.values(COUNTRIES).find(
    (country) =>
      country.slug.toLowerCase() === needle ||
      country.code.toLowerCase() === needle ||
      country.businessSlug.toLowerCase() === needle ||
      country.shortName.toLowerCase() === needle
  );
}