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
    // Education: the university and the department each have a logo in src/assets/logos/ (see About.astro).
    education: z.object({ university: localized, faculty: localized, major: localized }),
    // The graduation year, shown as "Class of 2027".
    graduation: z.number().int(),
    // The hero's picture of connected systems (HeroScene.astro): only the name of each kind of system.
    scene: z.object({
      portal: localized,
      website: localized,
      core: localized,
      dashboard: localized,
      calendar: localized,
      email: localized,
    }),
    principles: z.array(z.object({ icon: z.string(), title: localized, text: localized })),
  }),
});

const services = defineCollection({
  loader: yaml("services"),
  schema: z.object({
    order: z.number(),
    // A Lucide icon name.
    icon: z.string(),
    title: localized,
    text: localized,
    // The parts of the service, as short points. They break the sentence in `text` apart; nothing new.
    points: z.array(localized).min(2),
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
    // What I bring to the role. Optional metrics (real time savings) show as highlighted badges under the point.
    points: z.array(z.object({ icon: z.string(), text: localized, metrics: z.array(localized).default([]) })),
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
    // What was built, as short points rather than a paragraph. An optional Lucide icon name sets the point's icon.
    built: z.array(localized.extend({ icon: z.string().optional() })).min(1),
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

const money = z.number().nonnegative();

// Fictional data for the illustrated mockup of a project. The entry id is the project id, and `kind` picks the drawing.
// Nothing here is real: names, titles and prices are made up for the drawing.
const bookshopMock = z.object({
  kind: z.literal("bookshop"),
  labels: z.object({
    shop: localized,
    warehouse: localized,
    live: localized,
    total: localized,
    today: localized,
    confirm: localized,
    statusNew: localized,
    statusPreparing: localized,
    statusReady: localized,
    lowStock: localized,
  }),
  // Each order is one sale at the shop. They cycle: the shop rings one up and it lands on the warehouse screen.
  orders: z
    .array(z.object({ id: z.number().int(), lines: z.array(z.object({ name: localized, qty: z.number().int().positive(), price: money })).min(1) }))
    .min(4),
  lowStock: z.object({ name: localized, left: z.number().int() }),
  // The day's sales before the first order shown; each sale adds to it.
  todayBase: money,
});

const academyMock = z
  .object({
    kind: z.literal("academy"),
    labels: z.object({
      team: localized,
      parents: localized,
      live: localized,
      // The three steps of enrollment, in order.
      stages: z.tuple([localized, localized, localized]),
      join: localized,
    }),
    students: z.array(z.object({ name: localized })).min(3),
    // Each event is one thing the platform does. `stages` says where every student stands afterwards (0, 1 or 2),
    // and the title and detail are what the parent receives. The events cycle.
    events: z
      .array(
        z.object({
          stages: z.array(z.number().int().min(0).max(2)),
          icon: z.string(),
          title: localized,
          detail: localized,
          join: z.boolean().default(false),
        }),
      )
      .min(4),
  })
  .refine((m) => m.events.every((e) => e.stages.length === m.students.length), "Every event needs one stage per student");

// The weekly dashboard: a script reads the sources, a row lands in the sheet, and the dashboard moves one week on.
// `series` holds one list of weekly sign-ups per source (they stack in the chart). All lists have the same length
// and repeat after the last week, so the mockup can run for ever.
const weeklyMock = z
  .object({
    kind: z.literal("weekly"),
    labels: z.object({
      script: localized,
      sheet: localized,
      dashboard: localized,
      updates: localized,
      signups: localized,
      reach: localized,
      clicks: localized,
      vsAverage: localized,
      chart: localized,
      average: localized,
    }),
    sources: z.array(z.object({ icon: z.string(), name: localized })).length(3),
    firstWeek: z.number().int().min(1).max(52),
    series: z.array(z.object({ name: localized, values: z.array(money).min(14) })).length(4),
    reach: z.array(money).min(14),
    clicks: z.array(money).min(14),
  })
  .refine((m) => [...m.series.map((s) => s.values), m.reach, m.clicks].every((v) => v.length === m.reach.length), "Every list needs one number per week");

const mockups = defineCollection({
  loader: yaml("mockups"),
  schema: z.discriminatedUnion("kind", [bookshopMock, academyMock, weeklyMock]),
});

export const collections = { copy, settings, home, services, experience, projects, mockups };
