import { StrictMode, type ReactNode } from 'react';
import { renderToString, renderToStaticMarkup } from 'react-dom/server';
import App from './App';
import TopBar from './components/TopBar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { LangProvider } from './context/LangContext';
import { faq } from './data/content';
import type { Lang } from './types/lang';
import { renderRoute, type RouteId } from './routes';
export { featurePages } from './pages/manifest';

export function render(lang: Lang = 'es'): string {
  return renderToString(
    <StrictMode>
      <App initialLang={lang} />
    </StrictMode>,
  );
}

// Render any registered route (landing or a feature page) to a string, for the
// per-route prerender step in scripts/prerender.mjs.
export function renderById(id: RouteId, lang: Lang): string {
  return renderToString(<StrictMode>{renderRoute(id, lang)}</StrictMode>);
}

// Build the FAQPage JSON-LD for a locale straight from content.ts so the
// structured data can never drift from the rendered FAQ. Injected by the
// prerender step (scripts/prerender.mjs) into each locale's <head>.
export function faqJsonLd(lang: Lang = 'es'): string {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.items.map((item) => ({
      '@type': 'Question',
      name: item.q[lang],
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a[lang],
      },
    })),
  };
  // Escape `<` so an answer can never break out of the <script> element.
  const json = JSON.stringify(data, null, 2).replaceAll('<', '\\u003c');
  return `<script type="application/ld+json">\n${json}\n    </script>`;
}

// The site header, footer and WhatsApp launcher as static HTML, so pages built
// outside React (the blog, via scripts/build-blog.mjs) share the exact same
// chrome. Pages that use it must load the main CSS bundle. No hydration: the
// mobile menu is a native <details> and the dropdown is CSS-only.
export function renderChrome(
  lang: Lang,
  langHrefs?: { es: string; en: string },
): { header: string; footer: string; whatsapp: string } {
  const wrap = (node: ReactNode) =>
    renderToStaticMarkup(<LangProvider initialLang={lang}>{node}</LangProvider>);
  return {
    header: wrap(<TopBar langHrefs={langHrefs} />),
    footer: wrap(<Footer />),
    whatsapp: wrap(<FloatingWhatsApp />),
  };
}
