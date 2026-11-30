import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { copyKeys, type CopyKey } from "./i18n/keys";

// Every piece of visible text is written once per language.
const localized = z.object({ ar: z.string().min(1), en: z.string().min(1) });

const yaml = (dir: string) => glob({ pattern: "*.yaml", base: `./src/content/${dir}` });

// Site copy: every key in src/i18n/keys.ts, each with both languages, and nothing else.
const copy = defineCollection({
  loader: yaml("copy"),
  schema: z.strictObject(Object.fromEntries(copyKeys.map((k) => [k, localized])) as Record<CopyKey, typeof localized>),
});

const settings = defineCollection({
  loader: yaml("settings"),
  schema: z.object({
    name: localized,
    availability: z.object({
      available: z.boolean(),
      note: z.object({ ar: z.string(), en: z.string() }).optional(),
    }),
    contact: z.object({
      whatsapp: z.string().regex(/^\d+$/, "Digits only, with the country code"),
      email: z.email(),
      linkedin: z.url(),
      // Optional: leave it out to hide the GitHub link.
      github: z.url().optional(),
    }),
    // Paths under public/. Leave a language out to hide its CV button.
    cv: z.object({ ar: z.string().optional(), en: z.string().optional() }),
  }),
});

const home = defineCollection({
  loader: yaml("home"),
  schema: z.object({
    headline: localized,
    subline: localized,
    about: localized,
    education: localized,
    graduation: z.number().int(),
    principles: z.array(z.object({ title: localized, text: localized })),
  }),
});

const services = defineCollection({
  loader: yaml("services"),
  schema: z.object({
    order: z.number(),
    title: localized,
    text: localized,
  }),
});

const experience = defineCollection({
  loader: yaml("experience"),
  schema: z.object({
    order: z.number(),
    role: localized,
    org: localized,
    type: z.enum(["remote", "project"]),
    // One line on what the role was. Dates are left out on purpose: this is a portfolio, not a CV.
    summary: localized,
    // Achievements. An optional metric shows as a highlighted badge next to the point.
    points: z.array(z.object({ text: localized, metric: localized.optional() })),
  }),
});

const projects = defineCollection({
  loader: yaml("projects"),
  schema: z.object({
    order: z.number(),
    featured: z.boolean().default(false),
    title: localized,
    summary: localized,
    problem: localized.optional(),
    // What was built, as short points rather than a paragraph.
    built: z.array(localized).min(1),
    result: localized.optional(),
    stack: z.array(z.string()),
    link: z.url().optional(),
    related: reference("projects").optional(),
    testimonial: z
      .object({
        quote: localized,
        credit: localized,
        // Placeholder quotes are for layout only and never reach a production build.
        placeholder: z.boolean().default(false),
      })
      .optional(),
  }),
});

export const collections = { copy, settings, home, services, experience, projects };
