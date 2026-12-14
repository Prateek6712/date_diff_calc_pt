import type {
  CountryCode,
  HolidayRule,
  HolidayRuleDefinition,
} from "../lib/holidayTypes";

const fixed = (month: number, day: number): HolidayRule => ({
  kind: "fixed",
  month,
  day,
});

const nth = (month: number, weekday: number, n: number): HolidayRule => ({
  kind: "nth-weekday",
  month,
  weekday,
  nth: n,
});

const beforeDate = (
  month: number,
  day: number,
  weekday: number,
): HolidayRule => ({
  kind: "before-date",
  month,
  day,
  weekday,
});

const easter = (offset: number): HolidayRule => ({
  kind: "easter",
  offset,
});

const explicit = (dates: Record<number, string>): HolidayRule => ({
  kind: "explicit",
  dates,
});

type RuleOptions = Partial<
  Pick<
    HolidayRuleDefinition,
    | "slug"
    | "shortName"
    | "localName"
    | "type"
    | "observed"
    | "coverageStart"
    | "coverageEnd"
    | "aliases"
    | "contentId"
  >
>;

function h(
  country: CountryCode,
  id: string,
  name: string,
  rule: HolidayRule,
  options: RuleOptions = {},
): HolidayRuleDefinition {
  return {
    country,
    id,
    slug: options.slug ?? id,
    name,
    rule,
    type: options.type ?? "Public",
    observed: options.observed ?? true,
    coverageStart: options.coverageStart ?? 2025,
    coverageEnd: options.coverageEnd ?? 2100,
    ...options,
  };
}

/* ------------------------------------------------------------------ */
/* Brazil                                                              */
/* ------------------------------------------------------------------ */

const BR: HolidayRuleDefinition[] = [
  h(
    "BR",
    "new-years-day",
    "Confraternização Nacional",
    fixed(1, 1),
    { type: "Federal" },
  ),
  h("BR", "carnaval", "Carnaval", explicit({}), {
    type: "Federal",
    observed: false,
    coverageEnd: 2027,
  }),
  h("BR", "tiradentes", "Tiradentes", fixed(4, 21), {
    type: "Federal",
  }),
  h("BR", "dia-do-trabalho", "Dia do Trabalho", fixed(5, 1), {
    type: "Federal",
  }),
  h("BR", "secao-festas-juninas", "Festas Juninas", explicit({}), {
    type: "Federal",
    observed: false,
    coverageEnd: 2027,
  }),
  h("BR", "independencia", "Independência do Brasil", fixed(9, 7), {
    type: "Federal",
  }),
  h("BR", "nossa-senhora-aparecida", "Nossa Senhora Aparecida", fixed(10, 12), {
    type: "Federal",
  }),
  h("BR", "finados", "Dia de Finados", fixed(11, 2), {
    type: "Federal",
  }),
  h("BR", "natal", "Natal", fixed(12, 25), {
    type: "Federal",
  }),
  h("BR", "confraternizacao", "Confraternização", fixed(12, 31), {
    type: "Federal",
    observed: false,
  }),
];

/* ------------------------------------------------------------------ */
/* United States                                                       */
/* ------------------------------------------------------------------ */

const US: HolidayRuleDefinition[] = [
  h("US", "new-years-day", "Ano Novo", fixed(1, 1), { type: "Federal" }),
  h("US", "mlk-day", "Dia de Martin Luther King Jr.", nth(1, 1, 3), {
    type: "Federal",
  }),
  h("US", "presidents-day", "Dia dos Presidentes", nth(2, 1, 3), { type: "Federal" }),
  h("US", "memorial-day", "Dia do Memorial", nth(5, 1, -1), { type: "Federal" }),
  h("US", "juneteenth", "Dia Nacional de Independência de Juneteenth", fixed(6, 19), {
    type: "Federal",
    shortName: "Juneteenth",
    aliases: ["juneteenth national independence day", "freedom day"],
  }),
  h("US", "independence-day", "Independência dos EUA", fixed(7, 4), {
    type: "Federal",
    contentId: "independence-day-us",
    aliases: ["fourth of july", "4th of july"],
  }),
  h("US", "labor-day", "Dia do Trabalho", nth(9, 1, 1), {
    type: "Federal",
    contentId: "labor-day-us",
  }),
  h("US", "columbus-day", "Dia de Columbus", nth(10, 1, 2), { type: "Federal" }),
  h("US", "veterans-day", "Dia dos Veteranos", fixed(11, 11), { type: "Federal" }),
  h("US", "thanksgiving", "Dia de Ação de Graças", nth(11, 4, 4), {
    type: "Federal",
    contentId: "thanksgiving-us",
  }),
  h("US", "christmas", "Natal", fixed(12, 25), {
    type: "Federal",
    contentId: "christmas",
    aliases: ["christmas"],
  }),
];

/* ------------------------------------------------------------------ */
/* United Kingdom                                                      */
/* ------------------------------------------------------------------ */

const GB: HolidayRuleDefinition[] = [
  h("GB", "new-years-day", "Ano Novo", fixed(1, 1), {
    type: "Bank Holiday",
  }),
  h("GB", "good-friday", "Sexta-Feira Santa", easter(-2), {
    type: "Bank Holiday",
  }),
  h("GB", "easter-monday", "Segunda-Feira de Páscoa", easter(1), {
    type: "Bank Holiday",
  }),
  h("GB", "early-may-bank-holiday", "Fins de Semana de Maio", nth(5, 1, 1), {
    type: "Bank Holiday",
  }),
  h("GB", "spring-bank-holiday", "Fins de Semana de Primavera", nth(5, 1, -1), {
    type: "Bank Holiday",
  }),
  h("GB", "summer-bank-holiday", "Fins de Semana de Verão", nth(8, 1, -1), {
    type: "Bank Holiday",
  }),
  h("GB", "christmas", "Natal", fixed(12, 25), {
    type: "Bank Holiday",
    contentId: "christmas",
  }),
  h("GB", "boxing-day", "Dia da Caixa", fixed(12, 26), {
    type: "Bank Holiday",
    contentId: "boxing-day",
  }),
];

/* ------------------------------------------------------------------ */
/* Canada                                                              */
/* ------------------------------------------------------------------ */

const CA: HolidayRuleDefinition[] = [
  h("CA", "new-years-day", "Ano Novo", fixed(1, 1), {
    type: "Statutory",
  }),
  h("CA", "family-day", "Dia da Família", nth(2, 1, 3), {
    type: "Statutory",
  }),
  h("CA", "good-friday", "Sexta-Feira Santa", easter(-2), {
    type: "Statutory",
  }),
  h("CA", "victoria-day", "Dia de Victoria", beforeDate(5, 25, 1), {
    type: "Statutory",
  }),
  h("CA", "canada-day", "Dia do Canadá", fixed(7, 1), {
    type: "Statutory",
  }),
  h("CA", "labour-day", "Dia do Trabalho", nth(9, 1, 1), {
    type: "Statutory",
    contentId: "labour-day-ca",
  }),
  h("CA", "truth-and-reconciliation", "Dia Nacional de Verdade e Reconciliação", fixed(9, 30), {
    type: "Federal",
    shortName: "Verdade e Reconciliação",
  }),
  h("CA", "thanksgiving", "Dia de Ação de Graças", nth(10, 1, 2), {
    type: "Statutory",
    contentId: "thanksgiving-ca",
  }),
  h("CA", "remembrance-day", "Dia da Memória", fixed(11, 11), {
    type: "Federal",
  }),
  h("CA", "christmas", "Natal", fixed(12, 25), {
    type: "Statutory",
    contentId: "christmas",
  }),
  h("CA", "boxing-day", "Dia da Caixa", fixed(12, 26), {
    type: "Federal",
    contentId: "boxing-day",
  }),
];

/* ------------------------------------------------------------------ */
/* Australia                                                           */
/* ------------------------------------------------------------------ */

const AU: HolidayRuleDefinition[] = [
  h("AU", "new-years-day", "Ano Novo", fixed(1, 1), {
    type: "National",
  }),
  h("AU", "australia-day", "Dia da Austrália", fixed(1, 26), {
    type: "National",
  }),
  h("AU", "good-friday", "Sexta-Feira Santa", easter(-2), {
    type: "National",
  }),
  h("AU", "easter-monday", "Segunda-Feira de Páscoa", easter(1), {
    type: "National",
  }),
  h("AU", "anzac-day", "Dia ANZAC", fixed(4, 25), {
    type: "National",
    observed: false,
  }),
  h("AU", "kings-birthday", "Aniversário do Rei", nth(6, 1, 2), {
    type: "National",
  }),
  h("AU", "christmas", "Natal", fixed(12, 25), {
    type: "National",
    contentId: "christmas",
  }),
  h("AU", "boxing-day", "Dia da Caixa", fixed(12, 26), {
    type: "National",
    contentId: "boxing-day",
  }),
];

/* ------------------------------------------------------------------ */
/* France                                                              */
/* ------------------------------------------------------------------ */

const FR: HolidayRuleDefinition[] = [
  h("FR", "new-years-day", "Ano Novo", fixed(1, 1), {
    type: "National",
    localName: "Jour de l'An",
    observed: false,
  }),
  h("FR", "easter-monday", "Segunda-Feira de Páscoa", easter(1), {
    type: "National",
    localName: "Lundi de Pâques",
    observed: false,
  }),
  h("FR", "labor-day", "Dia do Trabalho", fixed(5, 1), {
    type: "National",
    localName: "Fête du Travail",
    contentId: "labor-day-fr",
    observed: false,
  }),
  h("FR", "victory-day", "Dia da Vitória", fixed(5, 8), {
    type: "National",
    localName: "Victoire 1945",
    contentId: "victory-day-fr",
    observed: false,
  }),
  h("FR", "ascension-day", "Ascensão", easter(39), {
    type: "National",
    localName: "Ascension",
    observed: false,
  }),
  h("FR", "whit-monday", "Segunda-Feira de Pentecostes", easter(50), {
    type: "National",
    localName: "Lundi de Pentecôte",
    observed: false,
  }),
  h("FR", "bastille-day", "Dia da Bastilha", fixed(7, 14), {
    type: "National",
    localName: "Fête Nationale",
    observed: false,
  }),
  h("FR", "assumption-day", "Assunção", fixed(8, 15), {
    type: "National",
    localName: "Assomption",
    observed: false,
  }),
  h("FR", "all-saints-day", "Dia de Todos os Santos", fixed(11, 1), {
    type: "National",
    localName: "Toussaint",
    observed: false,
  }),
  h("FR", "armistice-day", "Dia do Armistício", fixed(11, 11), {
    type: "National",
    localName: "Armistice 1918",
    observed: false,
  }),
  h("FR", "christmas", "Natal", fixed(12, 25), {
    type: "National",
    localName: "Noël",
    contentId: "christmas",
    observed: false,
  }),
];

/* ------------------------------------------------------------------ */
/* Germany                                                             */
/* ------------------------------------------------------------------ */

const DE: HolidayRuleDefinition[] = [
  h("DE", "new-years-day", "Ano Novo", fixed(1, 1), {
    type: "Federal",
    localName: "Neujahr",
    observed: false,
  }),
  h("DE", "good-friday", "Sexta-Feira Santa", easter(-2), {
    type: "Federal",
    localName: "Karfreitag",
    observed: false,
  }),
  h("DE", "easter-monday", "Segunda-Feira de Páscoa", easter(1), {
    type: "Federal",
    localName: "Ostermontag",
    observed: false,
  }),
  h("DE", "labor-day", "Dia do Trabalho", fixed(5, 1), {
    type: "Federal",
    localName: "Tag der Arbeit",
    contentId: "labor-day-de",
    observed: false,
  }),
  h("DE", "ascension-day", "Ascensão", easter(39), {
    type: "Federal",
    localName: "Christi Himmelfahrt",
    observed: false,
  }),
  h("DE", "whit-monday", "Segunda-Feira de Pentecostes", easter(50), {
    type: "Federal",
    localName: "Pfingstmontag",
    observed: false,
  }),
  h("DE", "german-unity-day", "Unidade da Alemanha", fixed(10, 3), {
    type: "Federal",
    localName: "Tag der Deutschen Einheit",
    observed: false,
  }),
  h("DE", "christmas", "Natal", fixed(12, 25), {
    type: "Federal",
    localName: "1. Weihnachtstag",
    contentId: "christmas",
    observed: false,
  }),
  h("DE", "st-stephens-day", "Dia de São Estêvão", fixed(12, 26), {
    type: "Federal",
    localName: "2. Weihnachtstag",
    contentId: "st-stephens-day",
    observed: false,
  }),
];

/* ------------------------------------------------------------------ */
/* Italy                                                               */
/* ------------------------------------------------------------------ */

const IT: HolidayRuleDefinition[] = [
  h("IT", "new-years-day", "Ano Novo", fixed(1, 1), {
    type: "National",
    localName: "Capodanno",
    observed: false,
  }),
  h("IT", "epiphany", "Epifania", fixed(1, 6), {
    type: "National",
    localName: "Epifania",
    observed: false,
  }),
  h("IT", "easter-monday", "Segunda-Feira de Páscoa", easter(1), {
    type: "National",
    localName: "Lunedì dell'Angelo",
    observed: false,
  }),
  h("IT", "liberation-day", "Dia da Liberdade", fixed(4, 25), {
    type: "National",
    localName: "Festa della Liberazione",
    observed: false,
  }),
  h("IT", "labor-day", "Dia do Trabalho", fixed(5, 1), {
    type: "National",
    localName: "Festa del Lavoro",
    contentId: "labor-day-it",
    observed: false,
  }),
  h("IT", "republic-day", "Dia da República", fixed(6, 2), {
    type: "National",
    localName: "Festa della Repubblica",
    observed: false,
  }),
  h("IT", "ferragosto", "Ferragosto / Assunção", fixed(8, 15), {
    type: "National",
    localName: "Ferragosto",
    observed: false,
  }),
  h("IT", "all-saints-day", "Dia de Todos os Santos", fixed(11, 1), {
    type: "National",
    localName: "Tutti i Santi",
    observed: false,
  }),
  h("IT", "immaculate-conception", "Imaculada Conceição", fixed(12, 8), {
    type: "National",
    localName: "Immacolata Concezione",
    observed: false,
  }),
  h("IT", "christmas", "Natal", fixed(12, 25), {
    type: "National",
    localName: "Natale",
    contentId: "christmas",
    observed: false,
  }),
  h("IT", "st-stephens-day", "Dia de São Estêvão", fixed(12, 26), {
    type: "National",
    localName: "Santo Stefano",
    contentId: "st-stephens-day",
    observed: false,
  }),
];

/* ------------------------------------------------------------------ */
/* India                                                               */
/* ------------------------------------------------------------------ */

const IN: HolidayRuleDefinition[] = [
  h("IN", "republic-day", "Dia da República", fixed(1, 26), {
    type: "National",
    contentId: "republic-day-in",
    observed: false,
  }),
  h("IN", "maha-shivratri", "Maha Shivratri", explicit({
    2025: "2025-02-26",
    2026: "2026-02-15",
    2027: "2027-03-06",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2027,
  }),
  h("IN", "holi", "Holi", explicit({
    2025: "2025-03-14",
    2026: "2026-03-04",
    2027: "2027-03-22",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2027,
  }),
  h("IN", "eid-ul-fitr", "Eid-ul-Fitr", explicit({
    2025: "2025-03-31",
    2026: "2026-03-20",
    2027: "2027-03-10",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2027,
  }),
  h("IN", "mahavir-jayanti", "Mahavir Jayanti", explicit({
    2025: "2025-04-10",
    2026: "2026-03-31",
    2027: "2027-04-19",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2027,
  }),
  h("IN", "good-friday", "Sexta-Feira Santa", easter(-2), {
    type: "Gazetted",
    observed: false,
  }),
  h("IN", "buddha-purnima", "Buddha Purnima", explicit({
    2025: "2025-05-12",
    2026: "2026-05-01",
    2027: "2027-05-20",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2027,
  }),
  h("IN", "bakrid", "Bakrid / Eid-ul-Adha", explicit({
    2025: "2025-06-07",
    2026: "2026-05-27",
    2027: "2027-05-17",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2027,
  }),
  h("IN", "muharram", "Muharram", explicit({
    2025: "2025-07-06",
    2026: "2026-06-25",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2027,
  }),
  h("IN", "independence-day", "Independência da Índia", fixed(8, 15), {
    type: "National",
    contentId: "independence-day-in",
    observed: false,
  }),
  h("IN", "janmashtami", "Janmashtami", explicit({
    2025: "2025-08-16",
    2026: "2026-09-04",
    2027: "2027-08-25",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2027,
  }),
  h("IN", "milad-un-nabi", "Milad-un-Nabi / Id-e-Milad", explicit({
    2025: "2025-09-05",
    2026: "2026-08-26",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2027,
  }),
  h("IN", "gandhi-jayanti", "Mahatma Gandhi Jayanti", fixed(10, 2), {
    type: "National",
    observed: false,
  }),
  h("IN", "dussehra", "Dussehra / Vijayadashami", explicit({
    2025: "2025-10-02",
    2026: "2026-10-20",
    2027: "2027-10-09",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2027,
  }),
  h("IN", "diwali", "Diwali / Deepavali", explicit({
    2025: "2025-10-20",
    2026: "2026-11-08",
    2027: "2027-10-29",
  }), {
    type: "Gazetted",
    observed: false,
    coverageEnd: 2027,
  }),
  h("IN", "christmas", "Natal", fixed(12, 25), {
    type: "Gazetted",
    contentId: "christmas",
    observed: false,
  }),
];

/* ------------------------------------------------------------------ */
/* Portugal                                                            */
/* ------------------------------------------------------------------ */

const PT: HolidayRuleDefinition[] = [
  h("PT", "new-years-day", "Ano Novo", fixed(1, 1), {
    type: "Nacional",
  }),
  h("PT", "good-friday", "Sexta-Feira Santa", easter(-2), {
    type: "Nacional",
  }),
  h("PT", "labor-day", "Dia do Trabalho", fixed(5, 1), {
    type: "Nacional",
  }),
  h("PT", "portugal-day", "Dia de Portugal", fixed(6, 10), {
    type: "Nacional",
  }),
  h("PT", "assumption-day", "Assunção de Nossa Senhora", fixed(8, 15), {
    type: "Nacional",
  }),
  h("PT", "all-saints-day", "Todos os Santos", fixed(11, 1), {
    type: "Nacional",
  }),
  h("PT", "armistice-day", "Dia do Armistício", fixed(11, 11), {
    type: "Nacional",
  }),
  h("PT", "christmas", "Natal", fixed(12, 25), {
    type: "Nacional",
  }),
];

export const HOLIDAY_RULES: HolidayRuleDefinition[] = [
  ...BR,
  ...PT,
  ...US,
  ...GB,
  ...CA,
  ...AU,
  ...FR,
  ...DE,
  ...IT,
  ...IN,
];

export function getRulesForCountry(country: CountryCode): HolidayRuleDefinition[] {
  return HOLIDAY_RULES.filter((rule) => rule.country === country);
}

export function findRuleBySlug(
  country: CountryCode,
  slug: string,
): HolidayRuleDefinition | undefined {
  return HOLIDAY_RULES.find(
    (rule) => rule.country === country && rule.slug === slug,
  );
}

export function findRuleById(
  country: CountryCode,
  id: string,
): HolidayRuleDefinition | undefined {
  return HOLIDAY_RULES.find(
    (rule) => rule.country === country && rule.id === id,
  );
}