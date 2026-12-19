import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import {
  COLOUR_PALETTES,
  FAQ_ITEMS,
  LOGO_DESIGN_TIPS,
  PORTAL_TOOLS,
  STYLE_PRESETS,
} from '../data/presets';
import type { PaletteId, StylePresetId } from '../types/logo';
import { StyleMiniPreview } from './StyleMiniPreview';

interface SeoSectionsProps {
  onApplyStyle: (styleId: StylePresetId) => void;
  onApplyPalette: (paletteId: Exclude<PaletteId, 'custom'>, primary: string, accent: string) => void;
}

export function SeoSections({ onApplyStyle, onApplyPalette }: SeoSectionsProps) {
  return (
    <div className="border-t border-slate-200 bg-white">
      {/* How It Works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-violet-700">
            Workflow
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            How the AI Logo Maker works
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Go from a business name to download-ready vector marks in three straightforward steps.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-6">
            <span className="font-mono text-xs font-semibold text-violet-700">01.</span>
            <h3 className="mt-2 text-base font-bold text-slate-900">Enter your business name</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Type your exact brand name (up to 40 characters), add an optional tagline, pick your
              industry, and optionally describe a single icon idea like a leaf, shield, or letter.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-6">
            <span className="font-mono text-xs font-semibold text-violet-700">02.</span>
            <h3 className="mt-2 text-base font-bold text-slate-900">Pick style &amp; colours</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Choose from eight typography and mark styles, apply a curated two-colour palette or
              custom hex pickers, and select your preferred layout and background mode.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-6">
            <span className="font-mono text-xs font-semibold text-violet-700">03.</span>
            <h3 className="mt-2 text-base font-bold text-slate-900">Download PNG or SVG</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Compare six distinct vector concepts side by side, preview your favourite at full
              scale, and download either a 1024px PNG or an infinitely scalable SVG file.
            </p>
          </div>
        </div>
      </section>

      {/* Style Presets Guide */}
      <section id="styles" className="border-t border-slate-100 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-violet-700">
              Style Directory
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Eight logo styles and where each works best
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Typography weight, letter-spacing, and emblem geometry shift automatically to match
              your chosen aesthetic.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STYLE_PRESETS.map((style) => (
              <div
                key={style.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-violet-300"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-bold text-slate-900">{style.name}</h3>
                    <StyleMiniPreview
                      styleId={style.id}
                      primaryColor="#7C3AED"
                      accentColor="#2563EB"
                    />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {style.description}
                  </p>
                  <p className="mt-3 text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">Best for:</span> {style.bestFor}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onApplyStyle(style.id)}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-violet-700 hover:text-violet-800 focus-visible:outline-2 focus-visible:outline-violet-600 rounded self-start"
                >
                  Apply {style.name}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Colour Guide */}
      <section className="border-t border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-violet-700">
              Colour Psychology
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              What your brand palette communicates
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Colour shapes first impressions before a customer reads a word. Select a palette below
              to test it directly in the generator.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COLOUR_PALETTES.map((palette) => (
              <div
                key={palette.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900">{palette.name}</h3>
                    <div className="flex items-center gap-1.5">
                      <span
                        className="h-4 w-4 rounded-full border border-slate-200"
                        style={{ backgroundColor: palette.primary }}
                      />
                      <span
                        className="h-4 w-4 rounded-full border border-slate-200"
                        style={{ backgroundColor: palette.accent }}
                      />
                    </div>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-slate-500">
                    {palette.primary} / {palette.accent}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {palette.communicates}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">Suited for:</span>{' '}
                    {palette.bestFor}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onApplyPalette(palette.id, palette.primary, palette.accent)}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-violet-700 hover:text-violet-800 focus-visible:outline-2 focus-visible:outline-violet-600 rounded self-start"
                >
                  Apply palette
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tips for a Good Logo */}
      <section className="border-t border-slate-100 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-violet-700">
              Practical Guidelines
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Tips for choosing a durable business logo
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LOGO_DESIGN_TIPS.map((tip) => (
              <div
                key={tip.title}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <CheckCircle2 className="h-5 w-5 text-violet-600" aria-hidden="true" />
                <h3 className="mt-3 text-base font-bold text-slate-900">{tip.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{tip.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-slate-100 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-wide text-violet-700">FAQ</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Frequently asked questions
            </h2>
          </div>

          <div className="mt-8 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
            {FAQ_ITEMS.map((item) => (
              <details key={item.question} className="group px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-slate-900 focus-visible:outline-2 focus-visible:outline-violet-600 rounded">
                  <span>{item.question}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Other AiToolsE Tools */}
      <section className="border-t border-slate-100 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900">
                Explore more tools on AiToolsE
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                AI Logo Maker is tool #9 in the AiToolsE web utility collection.
              </p>
            </div>
            <a
              href="https://aitoolse.com/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-800"
            >
              Visit AiToolsE portal
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {PORTAL_TOOLS.map((tool) => (
              <a
                key={tool.name}
                href={tool.href}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-violet-300 hover:shadow-xs"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-violet-700">
                    {tool.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">{tool.description}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-violet-700">
                  Open on AiToolsE
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
