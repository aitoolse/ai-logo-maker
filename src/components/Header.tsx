import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const HEADER_LOGO_URL =
  'https://aitoolse.com/wp-content/uploads/2025/12/Ai-ToolsE-Official-Website-Header-Logo-Light-Theme.png';

const NAV_LINKS = [
  { label: 'Home', href: 'https://aitoolse.com/' },
  { label: 'Logo Maker', href: '#tool' },
  { label: 'Styles', href: '#styles' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: 'https://aitoolse.com/contact-us/' },
];

export function Header() {
  const [logoFailed, setLogoFailed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Left: AiToolsE Official Logo */}
        <a
          href="https://aitoolse.com/"
          className="flex shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600 rounded-md"
          aria-label="AiToolsE Home"
        >
          {!logoFailed ? (
            <img
              src={HEADER_LOGO_URL}
              alt="AiToolsE"
              referrerPolicy="no-referrer"
              onError={() => setLogoFailed(true)}
              className="h-9 w-auto object-contain"
            />
          ) : (
            <span className="inline-flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-blue-600 text-sm font-extrabold text-white">
                Ai
              </span>
              AiToolsE
            </span>
          )}
        </a>

        {/* Center: Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 text-slate-600 transition-colors hover:text-violet-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600 rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Gradient CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="https://aitoolse.com/"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:from-violet-700 hover:to-blue-700 hover:shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 whitespace-nowrap shrink-0"
          >
            Explorer Tools
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden focus-visible:outline-2 focus-visible:outline-violet-600"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-violet-700"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
