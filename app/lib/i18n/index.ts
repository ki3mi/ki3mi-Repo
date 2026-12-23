import { useLocation } from "react-router";
import { en } from "./en";
import { es } from "./es";

export type Lang = "es" | "en";

/** Cada idioma tiene su dirección; el español es el predeterminado. */
export const LANGUAGES: { lang: Lang; path: string; name: string }[] = [
  { lang: "es", path: "/", name: "Español" },
  { lang: "en", path: "/en", name: "English" },
];

export const dictionaries = { es, en };

/** Idioma de la dirección actual y sus textos. */
export function useI18n() {
  const { pathname } = useLocation();
  const lang: Lang = /^\/en(\/|$)/.test(pathname) ? "en" : "es";
  return { lang, t: dictionaries[lang] };
}
