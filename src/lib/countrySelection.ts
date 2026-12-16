import { COUNTRIES, resolveCountryParam } from "../data/countries";

type Country = (typeof COUNTRIES)[keyof typeof COUNTRIES];

const FALLBACK: Country = COUNTRIES.BR;

/**
 * Country currently selected in the UI.
 *
 * Priority: `?country=` URL → header selector → stored choice → page default →
 * site default. Reading the header selector keeps every label, flag and result
 * on the page in sync with what the user actually sees.
 */
export function resolveSelectedCountry(): Country {
  try {
    const fromUrl = resolveCountryParam(
      new URLSearchParams(window.location.search).get("country"),
    );
    if (fromUrl) return fromUrl;

    const select = document.querySelector<HTMLSelectElement>(
      ".country-selector-wrapper select",
    );
    const fromSelector = resolveCountryParam(select?.value);
    if (fromSelector) return fromSelector;

    const stored = localStorage.getItem("selected_country");
    const fromStorage = resolveCountryParam(stored);
    if (fromStorage) return fromStorage;

    const pageDefault = document
      .querySelector<HTMLElement>(".card-elevated[data-default-country]")
      ?.getAttribute("data-default-country");
    const fromPage = resolveCountryParam(pageDefault);
    if (fromPage) return fromPage;
  } catch {
    // Fall through to the site default.
  }
  return FALLBACK;
}

/** Resolve a `country-change` payload, falling back to the current selection. */
export function countryFromEvent(detail: unknown): Country {
  const code =
    detail && typeof detail === "object" && "code" in detail
      ? (detail as { code?: unknown }).code
      : undefined;
  return resolveCountryParam(typeof code === "string" ? code : undefined) ?? resolveSelectedCountry();
}

/** Look up a country by code/slug, falling back to the site default. */
export function countryInfoFor(code: string | null | undefined): Country {
  return resolveCountryParam(code) ?? FALLBACK;
}
