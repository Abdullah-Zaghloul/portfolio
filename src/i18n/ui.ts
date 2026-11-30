// Language plumbing. The site copy itself lives in src/content/copy/copy.yaml.
import { getEntry } from "astro:content";
import type { CopyKey } from "./keys";

export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];

export const dir = { ar: "rtl", en: "ltr" } as const;

// Section ids are shared by both languages, so the language switch can keep the reader's place.
export const sections = ["services", "work", "experience", "about", "contact"] as const;

export async function getTranslations(locale: Locale) {
  const copy = (await getEntry("copy", "copy"))!.data;
  return (key: CopyKey) => copy[key][locale];
}

export function otherLocale(locale: Locale): Locale {
  return locale === "ar" ? "en" : "ar";
}
