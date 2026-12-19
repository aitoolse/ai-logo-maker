import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Download,
  Info,
  RefreshCw,
  Shuffle,
  SlidersHorizontal,
  Wand2,
} from 'lucide-react';
import {
  BACKGROUNDS,
  COLOUR_PALETTES,
  INDUSTRIES,
  LAYOUTS,
  STYLE_PRESETS,
} from '../data/presets';
import type {
  ApiConfigState,
  IndustryOption,
  LogoBackground,
  LogoConcept,
  LogoFormState,
  LogoLayout,
} from '../types/logo';
import {
  buildSingleLogoSvg,
  downloadDataUrlPng,
  generateLogoConcepts,
  slugifyBusinessName,
} from '../utils/logoGenerator';
import { ConceptGridCard, SelectedLogoStage } from './LogoPreviewCard';
import { StyleMiniPreview } from './StyleMiniPreview';

interface LogoToolProps {
  form: LogoFormState;
  setForm: React.Dispatch<React.SetStateAction<LogoFormState>>;
  apiState: ApiConfigState;
  setApiState: React.Dispatch<React.SetStateAction<ApiConfigState>>;
}

export function LogoTool({ form, setForm, apiState, setApiState }: LogoToolProps) {
  const [nameError, setNameError] = useState<string | null>(null);
  const [concepts, setConcepts] = useState<LogoConcept[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [apiNotice, setApiNotice] = useState<string | null>(null);
  const [aiImageUrl, setAiImageUrl] = useState<string | null>(null);
  const [aiLogoName, setAiLogoName] = useState<string>('Nova Studio');

  // Live sample logo shown in the empty state before first generation
  const samplePreview = useMemo(() => {
    const sampleName = form.businessName.trim() || 'Nova Studio';
    return buildSingleLogoSvg({
      businessName: sampleName,
      tagline: form.tagline.trim() || 'Creative Systems',
      styleId: form.style,
      primaryColor: form.primaryColor,
      accentColor: form.accentColor,
      industry: form.industry,
      symbolIdea: form.symbolIdea,
      layout: form.layout,
      background: form.background,
      variantIndex: 0,
      uid: 'sample_preview',
    });
  }, [
    form.accentColor,
    form.background,
    form.businessName,
    form.industry,
    form.layout,
    form.primaryColor,
    form.style,
    form.symbolIdea,
    form.tagline,
  ]);

  const selectedConcept = concepts[selectedIndex] ?? null;

  const handleBusinessNameChange = (value: string) => {
    const limited = value.slice(0, 40);
    setForm((prev) => ({ ...prev, businessName: limited }));
    if (limited.trim().length > 0 && nameError) {
      setNameError(null);
    }
  };

  const handleFillSample = () => {
    setForm((prev) => ({
      ...prev,
      businessName: 'Nova Studio',
      tagline: prev.tagline || 'Design & Technology',
      symbolIdea: prev.symbolIdea || 'star',
    }));
    setNameError(null);
  };

  const handlePaletteSelect = (paletteId: (typeof COLOUR_PALETTES)[number]['id']) => {
    const palette = COLOUR_PALETTES.find((p) => p.id === paletteId);
    if (!palette) return;
    setForm((prev) => ({
      ...prev,
      paletteId: palette.id,
      primaryColor: palette.primary,
      accentColor: palette.accent,
    }));
  };

  const handleGenerate = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    const trimmedName = form.businessName.trim();
    if (!trimmedName) {
      setNameError('Please enter your business name before generating logos.');
      return;
    }

    setNameError(null);
    setIsGenerating(true);
    setApiNotice(null);

    let receivedAiImage: string | null = null;
    let resolvedApiState: ApiConfigState = 'not-configured';

    try {
      const response = await fetch('/api/generate-logo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessName: trimmedName,
          tagline: form.tagline.trim(),
          industry: form.industry,
          symbolIdea: form.symbolIdea.trim(),
          style:
            STYLE_PRESETS.find((s) => s.id === form.style)?.name ?? form.style,
          primaryColor: form.primaryColor,
          accentColor: form.accentColor,
          layout: form.layout,
          background: form.background,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = (await response.json()) as {
          configured?: boolean;
          imageDataUrl?: string;
          message?: string;
        };

        if (response.ok && data.configured && data.imageDataUrl) {
          receivedAiImage = data.imageDataUrl;
          resolvedApiState = 'configured';
        } else {
          resolvedApiState = data.configured ? 'configured' : 'not-configured';
        }
      } else {
        resolvedApiState = 'not-configured';
      }
    } catch {
      resolvedApiState = 'not-configured';
    }

    setApiState(resolvedApiState);
    setAiImageUrl(receivedAiImage);
    setAiLogoName(trimmedName);

    if (!receivedAiImage) {
      setApiNotice(
        'AI image API is not configured yet — here are instant vector logo concepts you can download now.'
      );
    }

    const nextSeed = 0;
    setShuffleSeed(nextSeed);
    const nextConcepts = generateLogoConcepts(form, nextSeed);
    setConcepts(nextConcepts);
    setSelectedIndex(0);
    setIsGenerating(false);
  };

  const handleShuffle = () => {
    const trimmedName = form.businessName.trim();
    if (!trimmedName) {
      setNameError('Please enter your business name before shuffling concepts.');
      return;
    }
    const nextSeed = shuffleSeed + 1;
    setShuffleSeed(nextSeed);
    const nextConcepts = generateLogoConcepts(form, nextSeed);
    setConcepts(nextConcepts);
    setSelectedIndex(0);
  };

  const getApiStatusText = () => {
    if (apiState === 'configured') {
      return 'API status: AI image generation active · Instant vector SVG concepts also available';
    }
    if (apiState === 'not-configured') {
      return 'API status: AI image API is not configured yet · Local vector SVG engine active';
    }
    return 'API status: Ready · Local vector SVG engine active (AI image API not configured yet)';
  };

  return (
    <section id="tool" className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT COLUMN: Controls */}
          <form
            onSubmit={handleGenerate}
            noValidate
            className="border-b border-slate-200 bg-slate-50/50 p-5 sm:p-6 lg:col-span-5 lg:border-b-0 lg:border-r"
          >
            <div className="mb-5 flex items-center justify-between border-b border-slate-200/80 pb-3.5">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-violet-600" aria-hidden="true" />
                <h2 className="text-base font-bold text-slate-900">Logo Specifications</h2>
              </div>
              <button
                type="button"
                onClick={handleFillSample}
                className="rounded-md border border-violet-200 bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-700 transition hover:bg-violet-100 focus-visible:outline-2 focus-visible:outline-violet-600 whitespace-nowrap"
              >
                Try: Nova Studio
              </button>
            </div>

            <div className="space-y-5">
              {/* 1. Business Name */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="business-name"
                    className="text-sm font-semibold text-slate-800"
                  >
                    Business name <span className="text-rose-600">*</span>
                  </label>
                  <span className="font-mono text-xs tabular-nums text-slate-500">
                    {form.businessName.length}/40
                  </span>
                </div>
                <input
                  id="business-name"
                  type="text"
                  required
                  maxLength={40}
                  value={form.businessName}
                  onChange={(e) => handleBusinessNameChange(e.target.value)}
                  placeholder="e.g. Nova Studio"
                  aria-invalid={Boolean(nameError)}
                  aria-describedby={nameError ? 'business-name-error' : undefined}
                  className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-2 ${
                    nameError
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                      : 'border-slate-300 focus:border-violet-500 focus:ring-violet-200'
                  }`}
                />
                {nameError && (
                  <p
                    id="business-name-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {nameError}
                  </p>
                )}
              </div>

              {/* 2. Tagline */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label htmlFor="tagline" className="text-sm font-semibold text-slate-800">
                    Tagline <span className="font-normal text-slate-400">(optional)</span>
                  </label>
                  <span className="font-mono text-xs tabular-nums text-slate-400">
                    {form.tagline.length}/50
                  </span>
                </div>
                <input
                  id="tagline"
                  type="text"
                  maxLength={50}
                  value={form.tagline}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, tagline: e.target.value.slice(0, 50) }))
                  }
                  placeholder="e.g. Design & Technology"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
                />
              </div>

              {/* 3 & 4. Industry + Symbol Idea */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="industry-select"
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Industry
                  </label>
                  <select
                    id="industry-select"
                    value={form.industry}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        industry: e.target.value as IndustryOption,
                      }))
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 transition focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
                  >
                    {INDUSTRIES.map((ind) => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="symbol-idea"
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Symbol idea <span className="font-normal text-slate-400">(optional)</span>
                  </label>
                  <input
                    id="symbol-idea"
                    type="text"
                    maxLength={40}
                    value={form.symbolIdea}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, symbolIdea: e.target.value }))
                    }
                    placeholder="e.g. leaf, rocket, letter N"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
                  />
                </div>
              </div>

              {/* 5. Style Presets */}
              <div>
                <span className="mb-2 block text-sm font-semibold text-slate-800">
                  Style preset
                </span>
                <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Logo style preset">
                  {STYLE_PRESETS.map((preset) => {
                    const active = form.style === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setForm((prev) => ({ ...prev, style: preset.id }))}
                        className={`flex items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left transition focus-visible:outline-2 focus-visible:outline-violet-600 ${
                          active
                            ? 'border-violet-600 bg-violet-50/70 ring-1 ring-violet-600/30'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <StyleMiniPreview
                          styleId={preset.id}
                          primaryColor={form.primaryColor}
                          accentColor={form.accentColor}
                        />
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold text-slate-900">
                            {preset.name}
                          </div>
                          <div className="truncate text-[11px] text-slate-500">
                            {preset.tagline}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 6. Colour Presets + Custom Colour Pickers */}
              <div>
                <span className="mb-2 block text-sm font-semibold text-slate-800">
                  Colour palette
                </span>
                <div
                  className="grid grid-cols-2 gap-2"
                  role="radiogroup"
                  aria-label="Colour palette presets"
                >
                  {COLOUR_PALETTES.map((palette) => {
                    const active =
                      form.paletteId === palette.id &&
                      form.primaryColor.toUpperCase() === palette.primary.toUpperCase() &&
                      form.accentColor.toUpperCase() === palette.accent.toUpperCase();

                    return (
                      <button
                        key={palette.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => handlePaletteSelect(palette.id)}
                        className={`flex items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left transition focus-visible:outline-2 focus-visible:outline-violet-600 ${
                          active
                            ? 'border-violet-600 bg-violet-50/70 ring-1 ring-violet-600/30'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <div className="flex shrink-0 -space-x-1">
                          <span
                            className="h-5 w-5 rounded-full border border-white shadow-xs"
                            style={{ backgroundColor: palette.primary }}
                          />
                          <span
                            className="h-5 w-5 rounded-full border border-white shadow-xs"
                            style={{ backgroundColor: palette.accent }}
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold text-slate-900">
                            {palette.name}
                          </div>
                          <div className="truncate font-mono text-[10px] text-slate-500">
                            {palette.primary}/{palette.accent}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Custom colour pickers */}
                <div className="mt-3 grid grid-cols-2 gap-3 rounded-lg border border-slate-200 bg-white p-3">
                  <label className="flex items-center justify-between gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                    <span>Primary</span>
                    <span className="flex items-center gap-2">
                      <span className="font-mono text-[11px] uppercase text-slate-500">
                        {form.primaryColor}
                      </span>
                      <input
                        type="color"
                        aria-label="Custom primary colour"
                        value={form.primaryColor}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            paletteId: 'custom',
                            primaryColor: e.target.value,
                          }))
                        }
                        className="h-7 w-9 cursor-pointer rounded border border-slate-200 bg-transparent p-0.5"
                      />
                    </span>
                  </label>

                  <label className="flex items-center justify-between gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                    <span>Accent</span>
                    <span className="flex items-center gap-2">
                      <span className="font-mono text-[11px] uppercase text-slate-500">
                        {form.accentColor}
                      </span>
                      <input
                        type="color"
                        aria-label="Custom accent colour"
                        value={form.accentColor}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            paletteId: 'custom',
                            accentColor: e.target.value,
                          }))
                        }
                        className="h-7 w-9 cursor-pointer rounded border border-slate-200 bg-transparent p-0.5"
                      />
                    </span>
                  </label>
                </div>
              </div>

              {/* 7. Layout & Background Select */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="layout-select"
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Layout
                  </label>
                  <select
                    id="layout-select"
                    value={form.layout}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        layout: e.target.value as LogoLayout,
                      }))
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 transition focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-200"
                  >
                    {LAYOUTS.map((layout) => (
                      <option key={layout} value={layout}>
                        {layout}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="mb-1.5 block text-sm font-semibold text-slate-800">
                    Background
                  </span>
                  <div
                    className="grid grid-cols-3 gap-1 rounded-lg border border-slate-200 bg-white p-1"
                    role="radiogroup"
                    aria-label="Logo background"
                  >
                    {BACKGROUNDS.map((bg) => {
                      const active = form.background === bg;
                      return (
                        <button
                          key={bg}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              background: bg as LogoBackground,
                            }))
                          }
                          className={`rounded-md px-2 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-violet-600 whitespace-nowrap ${
                            active
                              ? 'bg-slate-900 text-white shadow-xs'
                              : 'text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {bg}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 8. Generate & Shuffle Buttons */}
              <div className="space-y-2.5 pt-1">
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:from-violet-700 hover:to-blue-700 hover:shadow disabled:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      Generating Logo Concepts...
                    </>
                  ) : (
                    <>
                      <Wand2 className="h-4 w-4" />
                      Generate Logo Concepts
                    </>
                  )}
                </button>

                {concepts.length > 0 && (
                  <button
                    type="button"
                    onClick={handleShuffle}
                    disabled={isGenerating}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-violet-600"
                  >
                    <Shuffle className="h-4 w-4 text-violet-600" />
                    Shuffle Variations
                  </button>
                )}
              </div>
            </div>
          </form>

          {/* RIGHT COLUMN: Results & Preview */}
          <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-7">
            <div className="space-y-5">
              {/* Honest API notice when unconfigured */}
              {apiNotice && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/90 px-4 py-3 text-sm text-amber-900"
                >
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <p>{apiNotice}</p>
                </div>
              )}

              {/* Featured AI Logo result (only shown when server API returns configured:true) */}
              {aiImageUrl && (
                <div className="overflow-hidden rounded-xl border border-violet-200 bg-white shadow-sm">
                  <div className="flex items-center justify-between border-b border-violet-100 bg-violet-50/60 px-4 py-3">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">
                        AI Logo Result
                      </h3>
                      <p className="text-xs text-slate-500">
                        Generated for &ldquo;{aiLogoName}&rdquo;
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => downloadDataUrlPng(aiImageUrl, aiLogoName)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:from-violet-700 hover:to-blue-700"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download PNG
                    </button>
                  </div>
                  <div className="flex items-center justify-center bg-white p-6">
                    <img
                      src={aiImageUrl}
                      alt={`${aiLogoName} AI generated logo`}
                      className="max-h-60 w-auto rounded-lg object-contain"
                    />
                  </div>
                  <div className="border-t border-slate-100 px-4 py-2 text-right font-mono text-[11px] text-slate-400">
                    {slugifyBusinessName(aiLogoName)}-ai-logo.png
                  </div>
                </div>
              )}

              {/* Empty State OR Generated Concepts Grid + Large Selected Preview */}
              {concepts.length === 0 ? (
                <div className="flex h-full flex-col justify-between gap-6">
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <h2 className="text-base font-bold text-slate-900">
                        Live Sample Preview
                      </h2>
                      <span className="text-xs text-slate-500">
                        Updates as you adjust style &amp; colours
                      </span>
                    </div>

                    <div
                      className={`flex min-h-[240px] items-center justify-center rounded-xl border border-slate-200 p-8 ${
                        form.background === 'Dark'
                          ? 'bg-slate-900'
                          : form.background === 'White'
                          ? 'bg-white'
                          : 'checkerboard-bg'
                      }`}
                    >
                      <div
                        className="flex max-h-48 w-full max-w-md items-center justify-center [&>svg]:max-h-44 [&>svg]:w-auto [&>svg]:max-w-full"
                        dangerouslySetInnerHTML={{ __html: samplePreview.svgMarkup }}
                      />
                    </div>
                  </div>

                  {/* 3-Step Empty State Guide */}
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                    <h3 className="mb-3 text-sm font-semibold text-slate-900">
                      How to generate your 6 vector logo concepts
                    </h3>
                    <ol className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <li className="rounded-lg border border-slate-200/80 bg-white p-3.5">
                        <span className="block font-mono text-xs font-semibold text-violet-600">
                          01
                        </span>
                        <p className="mt-1 text-xs font-semibold text-slate-900">
                          Enter business name
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          Add your exact brand name and an optional tagline or symbol idea.
                        </p>
                      </li>
                      <li className="rounded-lg border border-slate-200/80 bg-white p-3.5">
                        <span className="block font-mono text-xs font-semibold text-violet-600">
                          02
                        </span>
                        <p className="mt-1 text-xs font-semibold text-slate-900">
                          Pick style &amp; colours
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          Choose from 8 curated aesthetics, preset palettes, or custom hex colours.
                        </p>
                      </li>
                      <li className="rounded-lg border border-slate-200/80 bg-white p-3.5">
                        <span className="block font-mono text-xs font-semibold text-violet-600">
                          03
                        </span>
                        <p className="mt-1 text-xs font-semibold text-slate-900">
                          Select &amp; export
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          Click any of the 6 concepts to download crisp SVG or 1024px PNG files.
                        </p>
                      </li>
                    </ol>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-base font-bold text-slate-900">
                        6 Logo Concepts for &ldquo;{form.businessName.trim()}&rdquo;
                      </h2>
                      <p className="text-xs text-slate-500">
                        Click any concept below to inspect and download PNG or SVG.
                      </p>
                    </div>
                  </div>

                  {/* 6-Concept Grid */}
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
                    {concepts.map((concept, idx) => (
                      <ConceptGridCard
                        key={concept.id}
                        concept={concept}
                        index={idx}
                        isSelected={selectedIndex === idx}
                        onSelect={() => setSelectedIndex(idx)}
                      />
                    ))}
                  </div>

                  {/* Large Selected Concept Preview + Download Actions */}
                  {selectedConcept && (
                    <SelectedLogoStage
                      concept={selectedConcept}
                      businessName={form.businessName.trim()}
                    />
                  )}
                </div>
              )}
            </div>

            {/* Honest API Status Footer Line */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5 text-xs text-slate-500">
              <span>{getApiStatusText()}</span>
              <span className="text-slate-400">Logos only · No watermarks</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
