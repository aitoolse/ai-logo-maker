import { useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LogoTool } from './components/LogoTool';
import { SeoSections } from './components/SeoSections';
import type { ApiConfigState, LogoFormState, PaletteId, StylePresetId } from './types/logo';

const INITIAL_FORM: LogoFormState = {
  businessName: '',
  tagline: '',
  industry: 'Technology',
  symbolIdea: '',
  style: 'modern-tech',
  paletteId: 'royal-purple',
  primaryColor: '#7C3AED',
  accentColor: '#2563EB',
  layout: 'Icon + Name',
  background: 'White',
};

export default function App() {
  const [form, setForm] = useState<LogoFormState>(INITIAL_FORM);
  const [apiState, setApiState] = useState<ApiConfigState>('initial');

  const scrollToTool = () => {
    const el = document.getElementById('tool');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleApplyStyle = (styleId: StylePresetId) => {
    setForm((prev) => ({ ...prev, style: styleId }));
    scrollToTool();
  };

  const handleApplyPalette = (
    paletteId: Exclude<PaletteId, 'custom'>,
    primaryColor: string,
    accentColor: string
  ) => {
    setForm((prev) => ({
      ...prev,
      paletteId,
      primaryColor,
      accentColor,
    }));
    scrollToTool();
  };

  const statusPillText =
    apiState === 'configured'
      ? 'Instant vector concepts ready · AI image API active'
      : 'Instant vector concepts ready · AI image API not configured yet';

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Header />

      <main className="flex-1">
        {/* Compact Tool-First Hero */}
        <section className="mx-auto max-w-7xl px-4 pb-5 pt-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-violet-700">
                AiToolsE Portal · Tool #9
              </p>
              <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                AI Logo Maker
              </h1>
              <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                Create a clean business logo from your brand name, style preset, and colour palette.
              </p>
            </div>

            <div className="shrink-0">
              <div
                className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                  apiState === 'configured'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                {statusPillText}
              </div>
            </div>
          </div>
        </section>

        {/* The Interactive Logo Maker Tool */}
        <LogoTool
          form={form}
          setForm={setForm}
          apiState={apiState}
          setApiState={setApiState}
        />

        {/* Educational & SEO Content Sections */}
        <SeoSections
          onApplyStyle={handleApplyStyle}
          onApplyPalette={handleApplyPalette}
        />
      </main>

      <Footer />
    </div>
  );
}
