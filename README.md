# AI Logo Maker | AiToolsE

Create and download clean business logos in seconds — tool #9 for the [AiToolsE](https://aitoolse.com/) portal.

**Live URL:** https://logomaker.aitoolse.com/

## What It Does

- **Logos only:** Generates clean brand marks paired strictly with your exact business name (and optional tagline) on a transparent, white, or dark background — never photos, scenes, mockups, or watermarks.
- **Custom inputs:** Supports business name (up to 40 characters), tagline, industry, simple symbol idea, layout (`Icon + Name`, `Stacked`, `Monogram`, `Wordmark only`), and background mode.
- **8 style presets & 8 colour palettes:** Choose from curated typography/mark presets and colour swatches (with hex codes) or override with custom primary and accent colour pickers.
- **6 instant vector concepts:** Generates six distinct inline SVG logo concepts per run with **Shuffle Variations**, **Download PNG (1024px)**, **Download SVG**, and **Copy Palette** actions.

## Local Development

```bash
npm install
npm run dev
```

Build and type-check:

```bash
npm run build
npm run lint
```

## API setup (last)

The optional AI image generation endpoint in `api/generate-logo.js` (with round-robin key rotation and `429`/`403` retry) is implemented and ready, but **not configured yet**. When unconfigured, the endpoint returns HTTP `501` and the app automatically provides the six instant local vector SVG concepts.

Supported server-side environment variable names (configure directly in your hosting environment when ready):

- `GEMINI_API_KEYS` (comma-separated list) **or** `GEMINI_API_KEY_1` .. `GEMINI_API_KEY_5`
- `GEMINI_IMAGE_MODEL` *(optional, defaults to `gemini-2.5-flash-image`)*
