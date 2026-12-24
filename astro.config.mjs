// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// The only host-specific settings (D7). On a custom domain: site = the domain, base = "/".
const site = "https://abdullah-zaghloul.github.io";
const base = "/portfolio";

const ARABIC = "U+0600-06FF,U+200C-200F,U+2010-2011,U+25CC";
const SYMBOLS = "U+0020-0040,U+005B-0060,U+007B-007E,U+00A0,U+00B7,U+00D7,U+2013-2014,U+2018-201D,U+2022,U+2026";

// The pairing (D13): Familjen Grotesk for Latin and Noto Kufi Arabic for Arabic. Each carries only its own script,
// so a Latin word inside Arabic text (a tool name) takes the Latin face.
/** @param {string} name @param {string} cssVariable @param {"arabic" | "latin"} subset */
const family = (name, cssVariable, subset) => ({
  provider: fontProviders.fontsource(),
  name,
  cssVariable,
  weights: /** @type {[number, ...number[]]} */ ([400, 700]),
  styles: /** @type {["normal"]} */ (["normal"]),
  subsets: /** @type {[string]} */ ([subset]),
  // No generated fallback: Astro's Arial stand-in covers Arabic too, so it would answer before the Arabic family.
  // The CSS stack ends in system-ui instead (same for the Arabic family below).
  fallbacks: [],
  optimizedFallbacks: false,
});

export default defineConfig({
  site,
  base,
  trailingSlash: "always",
  // The CSS is small (about 4 KB gzipped), so inlining it removes a render-blocking request.
  build: { inlineStylesheets: "always" },
  i18n: {
    defaultLocale: "ar",
    locales: ["ar", "en"],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      // The CV page is for people who follow the button, not for search results.
      filter: (page) => !page.endsWith("/cv/"),
      i18n: { defaultLocale: "ar", locales: { ar: "ar", en: "en" } },
    }),
  ],
  fonts: [
    // Noto Kufi Arabic, local files cut down to what Arabic text needs (see src/assets/fonts/README.md).
    // It also covers the space, digits and punctuation, so an Arabic page never waits for the Latin font to lay out its
    // text. It has no Latin letters, so a Latin word still takes Familjen Grotesk.
    {
      provider: fontProviders.local(),
      name: "Noto Kufi Arabic",
      cssVariable: "--f-kufi",
      fallbacks: [],
      optimizedFallbacks: false,
      options: {
        variants: [
          { weight: 400, style: "normal", unicodeRange: [ARABIC], src: ["./src/assets/fonts/noto-kufi-arabic-400.woff2"] },
          { weight: 400, style: "normal", unicodeRange: [SYMBOLS], src: ["./src/assets/fonts/noto-kufi-symbols-400.woff2"] },
          { weight: 700, style: "normal", unicodeRange: [ARABIC], src: ["./src/assets/fonts/noto-kufi-arabic-700.woff2"] },
          { weight: 700, style: "normal", unicodeRange: [SYMBOLS], src: ["./src/assets/fonts/noto-kufi-symbols-700.woff2"] },
        ],
      },
    },
    family("Familjen Grotesk", "--f-familjen", "latin"),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
