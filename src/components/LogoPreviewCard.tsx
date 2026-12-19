import { useState } from 'react';
import { Check, Copy, Download, FileCode2 } from 'lucide-react';
import type { LogoBackground, LogoConcept } from '../types/logo';
import {
  downloadPngLogo,
  downloadSvgLogo,
  slugifyBusinessName,
} from '../utils/logoGenerator';

function getStageSurfaceClass(background: LogoBackground): string {
  if (background === 'Dark') return 'bg-slate-900';
  if (background === 'White') return 'bg-white';
  return 'checkerboard-bg';
}

interface ConceptGridCardProps {
  concept: LogoConcept;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
}

export function ConceptGridCard({
  concept,
  index,
  isSelected,
  onSelect,
}: ConceptGridCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isSelected}
      className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 ${
        isSelected
          ? 'border-violet-600 bg-white ring-2 ring-violet-600/25 shadow-md'
          : 'border-slate-200 bg-white hover:border-violet-300 hover:shadow-sm'
      }`}
    >
      <div
        className={`flex h-36 w-full items-center justify-center p-4 ${getStageSurfaceClass(
          concept.background
        )}`}
      >
        <div
          className="flex h-full w-full items-center justify-center [&>svg]:max-h-full [&>svg]:max-w-full [&>svg]:h-auto [&>svg]:w-auto"
          dangerouslySetInnerHTML={{ __html: concept.svgMarkup }}
        />
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-slate-100 px-3.5 py-2.5 bg-white">
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-slate-900">
            {index + 1}. {concept.title}
          </p>
          <p className="truncate text-[11px] text-slate-500">{concept.shapeLabel}</p>
        </div>
        <span
          className={`shrink-0 text-[11px] font-medium ${
            isSelected ? 'text-violet-700' : 'text-slate-400 group-hover:text-violet-600'
          }`}
        >
          {isSelected ? 'Selected' : 'Preview'}
        </span>
      </div>
    </button>
  );
}

interface SelectedLogoStageProps {
  concept: LogoConcept;
  businessName: string;
}

export function SelectedLogoStage({ concept, businessName }: SelectedLogoStageProps) {
  const [copiedPalette, setCopiedPalette] = useState(false);
  const [downloadingPng, setDownloadingPng] = useState(false);
  const [pngError, setPngError] = useState<string | null>(null);

  const slug = slugifyBusinessName(businessName);

  const handleCopyPalette = async () => {
    const text = `${concept.primaryColor.toUpperCase()}, ${concept.accentColor.toUpperCase()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPalette(true);
      setTimeout(() => setCopiedPalette(false), 2000);
    } catch {
      setCopiedPalette(false);
    }
  };

  const handleDownloadPng = async () => {
    setDownloadingPng(true);
    setPngError(null);
    try {
      await downloadPngLogo(concept, businessName);
    } catch {
      setPngError('PNG export failed in this browser. Try downloading the SVG file.');
    } finally {
      setDownloadingPng(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-3.5">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            {concept.title} · {concept.styleName}
          </h3>
          <p className="text-xs text-slate-500">
            {concept.shapeLabel} · {concept.layout} · {concept.background} background
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-slate-600">
          <span
            className="inline-block h-3.5 w-3.5 rounded-sm border border-slate-200"
            style={{ backgroundColor: concept.primaryColor }}
            aria-hidden="true"
          />
          <span>{concept.primaryColor.toUpperCase()}</span>
          <span className="text-slate-300">/</span>
          <span
            className="inline-block h-3.5 w-3.5 rounded-sm border border-slate-200"
            style={{ backgroundColor: concept.accentColor }}
            aria-hidden="true"
          />
          <span>{concept.accentColor.toUpperCase()}</span>
        </div>
      </div>

      {/* Large Preview Canvas */}
      <div
        className={`flex min-h-[230px] items-center justify-center p-8 ${getStageSurfaceClass(
          concept.background
        )}`}
      >
        <div
          className="flex max-h-56 w-full max-w-lg items-center justify-center [&>svg]:max-h-52 [&>svg]:w-auto [&>svg]:max-w-full"
          dangerouslySetInnerHTML={{ __html: concept.svgMarkup }}
        />
      </div>

      {/* Export Actions */}
      <div className="flex flex-col gap-3 border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={downloadingPng}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-violet-700 hover:to-blue-700 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 whitespace-nowrap"
          >
            <Download className="h-4 w-4" />
            {downloadingPng ? 'Exporting PNG...' : 'Download PNG (1024px)'}
          </button>

          <button
            type="button"
            onClick={() => downloadSvgLogo(concept, businessName)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 hover:border-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 whitespace-nowrap"
          >
            <FileCode2 className="h-4 w-4 text-violet-600" />
            Download SVG
          </button>

          <button
            type="button"
            onClick={handleCopyPalette}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 whitespace-nowrap"
          >
            {copiedPalette ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" />
                <span className="text-emerald-700">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-slate-500" />
                <span>Copy Palette</span>
              </>
            )}
          </button>
        </div>

        <p className="font-mono text-[11px] text-slate-500">
          {slug}-logo.png / .svg
        </p>
      </div>

      {pngError && (
        <p role="alert" className="border-t border-rose-100 bg-rose-50 px-5 py-2 text-xs text-rose-700">
          {pngError}
        </p>
      )}
    </div>
  );
}
