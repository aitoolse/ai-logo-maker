import { useState } from 'react';

const FOOTER_LOGO_URL =
  'https://aitoolse.com/wp-content/uploads/2025/12/Ai-ToolsE-Official-Website-Header-Logo-Light-Theme.png';

export function Footer() {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-md space-y-2">
            <a
              href="https://aitoolse.com/"
              className="inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-violet-600 rounded"
              aria-label="AiToolsE"
            >
              {!logoFailed ? (
                <img
                  src={FOOTER_LOGO_URL}
                  alt="AiToolsE"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                  className="h-8 w-auto object-contain"
                />
              ) : (
                <span className="inline-flex items-center gap-2 text-base font-bold text-slate-900">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-blue-600 text-xs font-extrabold text-white">
                    Ai
                  </span>
                  AiToolsE
                </span>
              )}
            </a>
            <p className="text-sm text-slate-600">
              Clean, fast browser-first tools built for creators, founders, and everyday work.
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-slate-600"
          >
            <a
              href="https://aitoolse.com/"
              className="hover:text-violet-700 transition-colors whitespace-nowrap"
            >
              Home
            </a>
            <a href="#tool" className="hover:text-violet-700 transition-colors whitespace-nowrap">
              Logo Maker
            </a>
            <a href="#faq" className="hover:text-violet-700 transition-colors whitespace-nowrap">
              FAQ
            </a>
            <a
              href="https://aitoolse.com/privacy-policy/"
              className="hover:text-violet-700 transition-colors whitespace-nowrap"
            >
              Privacy Policy
            </a>
            <a
              href="https://aitoolse.com/contact-us/"
              className="hover:text-violet-700 transition-colors whitespace-nowrap"
            >
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6 text-xs text-slate-500">
          © 2026 AiToolsE. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
