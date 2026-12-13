export type DateOffsetOperation = "add" | "subtract";

export interface DateOffsetPreset {
  /** URL segment under /add-subtract/. */
  slug: string;
  /** Number of calendar days to shift. */
  amount: number;
  operation: DateOffsetOperation;
  /** Visible label, e.g. "30 days from hoje". */
  label: string;
  /** Compact chip label, e.g. "+30 days". */
  shortLabel: string;
  /** Page title without the site suffix. */
  title: string;
  /** Meta description. */
  description: string;
  /** Intro paragraph shown under the H1. */
  intro: string;
}

export const DATE_OFFSETS: DateOffsetPreset[] = [
  {
    slug: "7-dias-de-hoje",
    amount: 7,
    operation: "add",
    label: "7 dias de hoje",
    shortLabel: "+7 dias",
    title: "7 Dias de Hoje – Data, Semana e Dia do Ano",
    description:
      "Qual a data 7 dias de hoje? Veja a data exata, semana, dia do ano e ISO week, depois calcule qualquer outro deslocamento de data.",
    intro:
      "Sete dias de hoje é um calendário semana adiante. Use esta página para ver a data exata, sua semana e quantos dias restam no ano.",
  },
  {
    slug: "14-dias-de-hoje",
    amount: 14,
    operation: "add",
    label: "14 dias de hoje",
    shortLabel: "+14 dias",
    title: "14 Dias de Hoje – Data, Semana e Dia do Ano",
    description:
      "Qual a data 14 dias de hoje? Veja a data exata, semana, dia do ano e ISO week, depois calcule qualquer outro deslocamento de data.",
    intro:
      "Quatorze dias de hoje são duas semanas adiante. Use esta página para ver a data exata e seus detalhes calendáricos.",
  },
  {
    slug: "30-dias-de-hoje",
    amount: 30,
    operation: "add",
    label: "30 dias de hoje",
    shortLabel: "+30 dias",
    title: "30 Dias de Hoje – Data, Semana e Dia do Ano",
    description:
      "Qual a data 30 dias de hoje? Veja a data exata, semana, dia do ano e ISO week, depois calcule qualquer outro deslocamento de data.",
    intro:
      "Trinta dias de hoje são aproximadamente um mês adiante, embora a data exata mude com o tamanho do mês. Esta página mostra o resultado preciso.",
  },
  {
    slug: "60-dias-de-hoje",
    amount: 60,
    operation: "add",
    label: "60 dias de hoje",
    shortLabel: "+60 dias",
    title: "60 Dias de Hoje – Data, Semana e Dia do Ano",
    description:
      "Qual a data 60 dias de hoje? Veja a data exata, semana, dia do ano e ISO week, depois calcule qualquer outro deslocamento de data.",
    intro:
      "60 dias de hoje são aproximadamente dois meses adiante. Esta página mostra a data exata, semana e número da semana.",
  },
  {
    slug: "90-dias-de-hoje",
    amount: 90,
    operation: "add",
    label: "90 dias de hoje",
    shortLabel: "+90 dias",
    title: "90 Dias de Hoje – Data, Semana e Dia do Ano",
    description:
      "Qual a data 90 dias de hoje? Veja a data exata, semana, dia do ano e ISO week, depois calcule qualquer outro deslocamento de data.",
    intro:
      "90 dias de hoje são aproximadamente três meses adiante. Use esta página para ver a data exata e seus detalhes calendáricos.",
  },
  {
    slug: "30-dias-atras",
    amount: 30,
    operation: "subtract",
    label: "30 dias atrás",
    shortLabel: "30 dias atrás",
    title: "30 Dias Atrás – Data, Semana e Dia do Ano",
    description:
      "Qual a data 30 dias atrás? Veja a data exata, semana, dia do ano e ISO week, depois calcule qualquer outro deslocamento de data.",
    intro:
      "30 dias atrás são aproximadamente um mês no passado, embora a data exata dependa do mês atual. Esta página mostra o resultado preciso.",
  },
];

export const DATE_OFFSET_BY_SLUG: Record<string, DateOffsetPreset> = Object.fromEntries(
  DATE_OFFSETS.map((preset) => [preset.slug, preset]),
);