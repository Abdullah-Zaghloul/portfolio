# Fonts

- `noto-kufi-arabic-{400,700}.woff2` and `noto-kufi-symbols-{400,700}.woff2` are **Noto Kufi Arabic** (Copyright 2019-2022 Google LLC, SIL Open Font License 1.1), cut down: the first pair holds basic Arabic (17 KB a weight, against 44 KB for Fontsource's full Arabic subset), the second the space, digits and punctuation (3 KB). Covering the space and punctuation matters: otherwise an Arabic page takes them from the Latin font, which loads later, and the text re-wraps (a layout shift of 0.19 was measured). There are no Latin letters on purpose, so Latin words still use Familjen Grotesk.
- Latin text uses Familjen Grotesk, downloaded at build time by Astro's Fontsource provider (`astro.config.mjs`).

To rebuild them (needs `pip install fonttools brotli`), start from the Fontsource files
`https://cdn.jsdelivr.net/fontsource/fonts/noto-kufi-arabic@latest/{arabic,latin}-{400,700}-normal.woff2`:

```
python -m fontTools.subset arabic-400-normal.woff2 --unicodes="U+0600-06FF,U+200C-200F,U+2010-2011,U+25CC" --layout-features='*' --flavor=woff2 --no-hinting --desubroutinize --output-file=noto-kufi-arabic-400.woff2
python -m fontTools.subset latin-400-normal.woff2 --unicodes="U+0020-0040,U+005B-0060,U+007B-007E,U+00A0,U+00B7,U+00D7,U+2013-2014,U+2018-201D,U+2022,U+2026" --layout-features='kern,liga' --flavor=woff2 --no-hinting --desubroutinize --output-file=noto-kufi-symbols-400.woff2
```

The ranges are in `astro.config.mjs` too; keep both in step.

If the site ever needs Persian or Urdu letters, widen `--unicodes` (for example U+0750-077F).
