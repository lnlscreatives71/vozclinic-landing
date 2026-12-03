// Markdown blog generator.
//
// Reads Markdown posts from content/blog/{es,en}/*.md and writes static HTML
// into dist/ after the main build:
//   content/blog/es/<slug>.md  ->  dist/blog/<slug>/index.html        (/blog/<slug>/)
//   content/blog/en/<slug>.md  ->  dist/en/blog/<slug>/index.html     (/en/blog/<slug>/)
// Plus a listing page per locale (/blog/, /en/blog/) when that locale has posts.
//
// Pages share the site header, footer and CSS bundle (see renderChrome below).
// Each post carries Article/BlogPosting JSON-LD, a self-referencing canonical,
// and hreflang alternates (when the same slug exists in the other locale).
// scripts/build-sitemap.mjs runs after this step and lists the pages.

import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { marked } from 'marked';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentRoot = path.join(root, 'content', 'blog');
const dist = path.join(root, 'dist');
const publicDir = path.join(root, 'public');
const SITE = 'https://www.vozclinic.com';
const OG_IMAGE = `${SITE}/og-image.png`;
const DEFAULT_AUTHOR = 'Lainie Mayfield';

// Resolve a frontmatter `image` to a site-absolute path. Bare filenames live
// under /blog-assets/. Returns null when the file isn't in public/ yet, so the
// post still publishes (text + default OG image) instead of shipping a broken
// <img>. A warning is logged so the missing asset is obvious.
function resolveHero(image) {
  if (!image) return null;
  if (/^https?:\/\//.test(image)) return image; // external URL, trust it
  const rel = image.startsWith('/') ? image : `/blog-assets/${image}`;
  if (!existsSync(path.join(publicDir, rel.replace(/^\//, '')))) {
    console.warn(`  ! hero image not found in public${rel} — publishing without it`);
    return null;
  }
  return rel;
}

const LOCALES = {
  es: { urlBase: '/blog', dir: dist, lang: 'es' },
  en: { urlBase: '/en/blog', dir: path.join(dist, 'en'), lang: 'en' },
};

const UI = {
  es: {
    eyebrow: 'Blog',
    blogTitle: 'Blog',
    blogSubhead: 'Ideas para clínicas que quieren dejar de perder pacientes.',
    back: '← Volver al blog',
    by: 'Por',
    metaListDesc: 'Artículos de VozClinic para clínicas dentales y médicas en Baja California.',
    monthsShort: ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'],
  },
  en: {
    eyebrow: 'Blog',
    blogTitle: 'Blog',
    blogSubhead: 'Ideas for clinics that want to stop losing patients.',
    back: '← Back to the blog',
    by: 'By',
    metaListDesc: 'VozClinic articles for dental and medical clinics in Baja California.',
    monthsShort: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
  },
};

// Site chrome: the header, footer and WhatsApp launcher come from the React
// components (src/components/TopBar.tsx, Footer.tsx, FloatingWhatsApp.tsx),
// rendered to static HTML by the SSR bundle, so the blog can't drift from the
// rest of the site. They are styled by the main CSS bundle, which this step
// finds in the built dist/index.html. Both exist because `npm run build` runs
// build:server and prerender before build:blog.
const { renderChrome } = await import(pathToFileURL(path.join(root, 'dist-server', 'entry-server.js')).href);
const MAIN_CSS = /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"/.exec(
  await fs.readFile(path.join(dist, 'index.html'), 'utf-8'),
)?.[1];
if (!MAIN_CSS) throw new Error('build-blog: no main CSS bundle link found in dist/index.html');

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function slugify(s) {
  return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function parseFrontmatter(raw) {
  if (!raw.startsWith('---')) return { data: {}, body: raw };
  const end = raw.indexOf('\n---', 3);
  if (end === -1) return { data: {}, body: raw };
  const fm = raw.slice(3, end).trim();
  const body = raw.slice(end + 4).replace(/^\r?\n/, '');
  const data = {};
  for (const line of fm.split('\n')) {
    const m = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!m) continue;
    let v = m[2].trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    data[m[1]] = v;
  }
  return { data, body };
}

function fmtDate(iso, lang) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || '');
  if (!m) return iso || '';
  const [, y, mo, d] = m;
  const month = UI[lang].monthsShort[Number(mo) - 1] || mo;
  return lang === 'es' ? `${Number(d)} ${month} ${y}` : `${month} ${Number(d)}, ${y}`;
}

// selfPath is this page's own URL path; toggleHref is its translation (or the
// other blog index), so the ES/EN toggle lands on the same article.
function chrome(lang, selfPath, toggleHref) {
  const langHrefs = lang === 'es' ? { es: selfPath, en: toggleHref } : { es: toggleHref, en: selfPath };
  const c = renderChrome(lang, langHrefs);
  // The top bar is absolutely positioned (it overlays the React hero); this
  // wrapper reserves its height so the blog content starts below it.
  return {
    header: `  <div class="relative h-20 sm:h-32">${c.header}</div>`,
    footer: `  ${c.footer}\n  ${c.whatsapp}`,
  };
}

// Blog body styles, on the brand tokens (brand/tokens.css, loaded through the
// main CSS bundle). Scoped to main.vc-blog so they never touch the shared
// header and footer. The bundle's Tailwind reset zeroes margins and list
// markers, so everything the articles need is set here.
const BLOG_STYLES = `    main.vc-blog { max-width: 46rem; margin: 0 auto; padding: 0 1.25rem 4rem; color: var(--vc-light-fg); font-family: var(--vc-font-body); }
    .vc-blog .hero-grid { padding-top: 2.5rem; padding-bottom: 1.5rem; }
    .vc-blog .eyebrow { display: inline-block; font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--vc-accent-hover); background: var(--vc-accent-tint); padding: 0.3rem 0.75rem; border-radius: 999px; margin-bottom: 1rem; }
    .vc-blog h1 { font-family: var(--vc-font-display); font-weight: 700; font-size: clamp(1.9rem, 5vw, 2.75rem); line-height: 1.15; letter-spacing: -0.02em; margin: 0 0 0.75rem; }
    .vc-blog .hero-subhead { font-size: 1.1rem; line-height: 1.55; color: var(--vc-light-muted); }
    .vc-blog .post-meta { color: var(--vc-light-muted); font-size: 0.85rem; margin: 0 0 1.75rem; }
    .vc-blog .post h2 { color: var(--vc-accent-hover); font-size: 1.35rem; font-weight: 700; line-height: 1.25; margin: 2.25rem 0 0.75rem; }
    .vc-blog .post h3 { font-size: 1.1rem; font-weight: 700; line-height: 1.3; margin: 1.5rem 0 0.5rem; }
    .vc-blog .post p, .vc-blog .post li { line-height: 1.7; }
    .vc-blog .post p { margin: 0 0 1.1rem; }
    .vc-blog .post ul { list-style: disc; padding-left: 1.4rem; margin: 0.5rem 0 1.25rem; }
    .vc-blog .post ol { list-style: decimal; padding-left: 1.4rem; margin: 0.5rem 0 1.25rem; }
    .vc-blog .post li { margin-bottom: 0.4rem; }
    .vc-blog .post a { color: var(--vc-accent-hover); text-decoration: underline; text-underline-offset: 2px; }
    .vc-blog .post strong { font-weight: 700; }
    .vc-blog .post blockquote { border-left: 3px solid var(--vc-accent); margin: 1.25rem 0; padding: 0.25rem 0 0.25rem 1rem; color: var(--vc-light-muted); }
    .vc-blog .post img { max-width: 100%; height: auto; border-radius: var(--vc-radius); margin: 1.25rem 0; }
    .vc-blog .post hr { border: 0; border-top: 1px solid var(--vc-light-border); margin: 2rem 0; }
    .vc-blog .post table { width: 100%; border-collapse: collapse; margin: 1.25rem 0; font-size: 0.9rem; }
    .vc-blog .post th, .vc-blog .post td { border: 1px solid var(--vc-light-border); padding: 0.5rem 0.75rem; text-align: left; vertical-align: top; }
    .vc-blog .post th { background: var(--vc-light-surface); font-weight: 700; }
    .vc-blog .post code { font-size: 0.9em; background: var(--vc-accent-tint); padding: 0.1em 0.35em; border-radius: 4px; }
    .vc-blog .post .back-link { display: inline-block; margin-top: 2.5rem; font-weight: 700; text-decoration: none; }
    .vc-blog .blog-list li { border-top: 1px solid var(--vc-light-border); padding: 1.5rem 0; display: flex; gap: 1.25rem; align-items: flex-start; }
    .vc-blog .blog-list .post-thumb { flex: 0 0 auto; display: block; line-height: 0; }
    .vc-blog .blog-list .post-thumb img { width: 140px; height: 140px; object-fit: cover; border-radius: var(--vc-radius); display: block; }
    .vc-blog .blog-list .post-card-body { flex: 1 1 auto; min-width: 0; }
    .vc-blog .blog-list h2 { font-size: 1.2rem; font-weight: 700; line-height: 1.3; margin: 0 0 0.35rem; }
    .vc-blog .blog-list h2 a { color: var(--vc-light-fg); text-decoration: none; }
    .vc-blog .blog-list h2 a:hover { color: var(--vc-accent-hover); }
    .vc-blog .blog-list .post-meta { margin: 0 0 0.5rem; }
    .vc-blog .blog-list p { line-height: 1.6; }
    @media (max-width: 480px) {
      .vc-blog .blog-list .post-thumb img { width: 96px; height: 96px; }
    }`;

function pageShell({ lang, title, metaTitle, description, canonical, alternates, jsonLd, hero, main, toggleHref, ogImage, ogImageAlt }) {
  const { header, footer } = chrome(lang, canonical.replace(SITE, ''), toggleHref);
  const headTitle = metaTitle || `${title} · VozClinic`;
  const hreflang = alternates.map(a => `  <link rel="alternate" hreflang="${a.lang}" href="${a.href}" />`).join('\n');
  const social = ogImage || OG_IMAGE;
  const altMeta = ogImageAlt
    ? `\n  <meta property="og:image:alt" content="${esc(ogImageAlt)}" />\n  <meta name="twitter:image:alt" content="${esc(ogImageAlt)}" />`
    : '';
  const og = `  <meta property="og:type" content="article" />
  <meta property="og:title" content="${esc(metaTitle || title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:image" content="${social}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(metaTitle || title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${social}" />${altMeta}`;
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <!-- Whop Pixel -->
  <script>!function(w,d,s,u,n,a,b){if(w[n])return;a=w[n]={q:[],t:+new Date,s:[],o:u,track:function(){a.q.push([+new Date].concat([].slice.call(arguments)))},setScope:function(){a.s=[].slice.call(arguments).filter(function(x){return typeof x==="string"});a.q.push([+new Date,"setScope"].concat(a.s))},scope:function(){var c=[].slice.call(arguments);return{track:function(){a.q.push([+new Date].concat([].slice.call(arguments)).concat([{__scope:c}]))}}}};b=d.createElement(s);b.async=1;b.src=u+"/s.js";d.getElementsByTagName(s)[0].parentNode.insertBefore(b,d.getElementsByTagName(s)[0])}(window,document,"script","https://t.whop.tw","whop");whop.setScope("biz_QdWxxzCvfGLVuF");whop.track("page");</script>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>${esc(headTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${canonical}">
${hreflang}
${og}
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
  <link rel="preload" href="/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${MAIN_CSS}">
  <style>
${BLOG_STYLES}
  </style>
${jsonLd ? `  <script type="application/ld+json">\n${jsonLd}\n  </script>\n` : ''}</head>
<body>
${header}
  <main class="vc-blog">
${hero}
${main}
  </main>
${footer}
</body>
</html>
`;
}

async function listMarkdown(dir) {
  let entries = [];
  try { entries = await fs.readdir(dir); } catch { return []; }
  return entries.filter(f => f.endsWith('.md')).map(f => path.join(dir, f));
}

async function loadPosts(locale) {
  const dir = path.join(contentRoot, locale);
  const files = await listMarkdown(dir);
  const posts = [];
  for (const file of files) {
    const raw = await fs.readFile(file, 'utf-8');
    const { data, body } = parseFrontmatter(raw);
    const base = path.basename(file, '.md');
    const slug = data.slug ? slugify(data.slug) : slugify(data.title || base);
    const title = data.title || base;
    const metaTitle = data.meta_title || '';
    const description = data.description || data.meta_description || '';
    const author = data.author || DEFAULT_AUTHOR;
    const date = data.date || '';
    const pair = data.pair ? slugify(data.pair) : '';
    const hero = resolveHero(data.image);
    const heroAlt = data.image_alt || '';
    // Social-card image (og:image / twitter:image). Falls back to the hero,
    // then the site default, when not set.
    const ogImage = resolveHero(data.og_image);
    const ogImageAlt = data.og_image_alt || '';
    // The page <h1> comes from `title`; drop a leading "# H1" so it isn't doubled.
    const cleanBody = body.replace(/^\s*#\s+.+\r?\n+/, '');
    posts.push({ slug, title, metaTitle, description, author, date, updated: data.updated || '', body: cleanBody, locale, pair, hero, heroAlt, ogImage, ogImageAlt });
  }
  // newest first; undated posts sink to the bottom
  posts.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  return posts;
}

function postUrl(locale, slug) { return `${LOCALES[locale].urlBase}/${slug}/`; }

// Resolve a post's ES/EN sibling URLs. Posts are linked across locales by a
// shared `pair` key (slugs differ per language); falls back to identical slug.
function localeUrls(post, pairIndex, bySlug) {
  let esSlug = null, enSlug = null;
  if (post.pair && pairIndex[post.pair]) {
    esSlug = pairIndex[post.pair].es || null;
    enSlug = pairIndex[post.pair].en || null;
  } else {
    if (bySlug.es?.has(post.slug)) esSlug = post.slug;
    if (bySlug.en?.has(post.slug)) enSlug = post.slug;
  }
  if (post.locale === 'es') esSlug = post.slug;
  if (post.locale === 'en') enSlug = post.slug;
  return {
    es: esSlug ? `${SITE}${postUrl('es', esSlug)}` : null,
    en: enSlug ? `${SITE}${postUrl('en', enSlug)}` : null,
  };
}

function alternatesFrom(urls) {
  const a = [];
  if (urls.es) a.push({ lang: 'es', href: urls.es });
  if (urls.en) a.push({ lang: 'en', href: urls.en });
  a.push({ lang: 'x-default', href: urls.es || urls.en });
  return a;
}

function articleJsonLd(post) {
  const url = `${SITE}${postUrl(post.locale, post.slug)}`;
  const obj = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    inLanguage: post.locale,
    mainEntityOfPage: url,
    url,
    image: post.hero ? `${SITE}${post.hero}` : OG_IMAGE,
    author: { '@type': 'Person', name: post.author },
    publisher: { '@type': 'Organization', name: 'VozClinic' },
  };
  if (/^\d{4}-\d{2}-\d{2}/.test(post.date)) { obj.datePublished = post.date; obj.dateModified = /^\d{4}-\d{2}-\d{2}/.test(post.updated || '') ? post.updated : post.date; }
  return JSON.stringify(obj, null, 2);
}

function renderPost(post, pairIndex, bySlug) {
  const u = UI[post.locale];
  const canonical = `${SITE}${postUrl(post.locale, post.slug)}`;
  const other = post.locale === 'es' ? 'en' : 'es';
  const urls = localeUrls(post, pairIndex, bySlug);
  const toggleHref = urls[other] ? urls[other].replace(SITE, '') : LOCALES[other].urlBase + '/';
  const alternates = alternatesFrom(urls);
  const metaBits = [fmtDate(post.date, post.locale), `${u.by} ${esc(post.author)}`].filter(Boolean).join(' · ');
  const heroImg = post.hero ? `        <img class="post-hero" src="${post.hero}" alt="${esc(post.heroAlt)}" />\n` : '';
  const hero = `    <section class="hero-grid" id="hero">
      <div class="hero-text">
        <span class="eyebrow">${u.eyebrow}</span>
        <h1>${esc(post.title)}</h1>
      </div>
    </section>`;
  const main = `    <section>
      <article class="post">
        <p class="post-meta">${metaBits}</p>
${heroImg}${marked.parse(post.body)}
        <a class="back-link" href="${LOCALES[post.locale].urlBase}/">${u.back}</a>
      </article>
    </section>`;
  // Social card priority: explicit og_image > inline hero > site default.
  const social = post.ogImage ? `${SITE}${post.ogImage}` : (post.hero ? `${SITE}${post.hero}` : OG_IMAGE);
  const socialAlt = post.ogImageAlt || post.heroAlt || '';
  return pageShell({ lang: post.locale, title: post.title, metaTitle: post.metaTitle, description: post.description, canonical, alternates, jsonLd: articleJsonLd(post), hero, main, toggleHref, ogImage: social, ogImageAlt: socialAlt });
}

function renderListing(locale, posts, bySlug) {
  const u = UI[locale];
  const canonical = `${SITE}${LOCALES[locale].urlBase}/`;
  const other = locale === 'es' ? 'en' : 'es';
  const toggleHref = (bySlug[other]?.size) ? LOCALES[other].urlBase + '/' : '/';
  const alternates = [
    { lang: 'es', href: `${SITE}/blog/` },
    { lang: 'en', href: `${SITE}/en/blog/` },
    { lang: 'x-default', href: `${SITE}/blog/` },
  ];
  const items = posts.map(p => {
    // Thumbnail: the post's social-card orb (falls back to its inline hero).
    // Decorative + duplicate of the title link, so alt="" and kept out of the
    // tab order.
    const thumb = p.ogImage || p.hero;
    const thumbHtml = thumb
      ? `          <a class="post-thumb" href="${postUrl(locale, p.slug)}" tabindex="-1" aria-hidden="true"><img src="${thumb}" alt="" loading="lazy" width="140" height="140" /></a>\n`
      : '';
    return `        <li>
${thumbHtml}          <div class="post-card-body">
            <h2><a href="${postUrl(locale, p.slug)}">${esc(p.title)}</a></h2>
            <p class="post-meta">${fmtDate(p.date, locale)}</p>
            <p>${esc(p.description)}</p>
          </div>
        </li>`;
  }).join('\n');
  const hero = `    <section class="hero-grid" id="hero">
      <div class="hero-text">
        <span class="eyebrow">${u.eyebrow}</span>
        <h1>${u.blogTitle}</h1>
        <p class="hero-subhead">${u.blogSubhead}</p>
      </div>
    </section>`;
  const main = `    <section>
      <ul class="blog-list">
${items}
      </ul>
    </section>`;
  return pageShell({ lang: locale, title: u.blogTitle, description: u.metaListDesc, canonical, alternates, jsonLd: '', hero, main, toggleHref });
}

async function writeFile(p, html) {
  await fs.mkdir(path.dirname(p), { recursive: true });
  await fs.writeFile(p, html, 'utf-8');
}

// Fail the build on any Markdown link to a blog post that doesn't exist.
// Valid forms: /blog/<es-slug>/ and /en/blog/<en-slug>/ (optionally with
// https://www.vozclinic.com in front), always with the trailing slash, which is
// the canonical URL. Anything else (an /es/ prefix, an English slug under
// /blog/, a typo, a missing slash) 404s or duplicates a page, so stop here.
function checkInternalBlogLinks(postsByLocale, bySlug) {
  const linkRe = /\]\((?:https:\/\/(?:www\.)?vozclinic\.com)?((?:\/[a-z]{2})?\/blog\/[^)#?\s]*)[^)]*\)/g;
  const problems = [];
  for (const loc of ['es', 'en']) {
    for (const p of postsByLocale[loc]) {
      for (const [, href] of p.body.matchAll(linkRe)) {
        if (href === '/blog/' || href === '/en/blog/') continue;
        const m = href.match(/^(\/en)?\/blog\/([a-z0-9-]+)\/$/);
        if (!m) { problems.push(`${loc}/${p.slug}: ${href} (not a /blog/<slug>/ or /en/blog/<slug>/ URL)`); continue; }
        const target = m[1] ? 'en' : 'es';
        if (!bySlug[target].has(m[2])) problems.push(`${loc}/${p.slug}: ${href} (no ${target} post with that slug)`);
      }
    }
  }
  if (problems.length) {
    throw new Error(`Broken internal blog links:\n  ${problems.join('\n  ')}`);
  }
}

async function main() {
  // ensure folders exist so the first run never fails
  await fs.mkdir(path.join(contentRoot, 'es'), { recursive: true });
  await fs.mkdir(path.join(contentRoot, 'en'), { recursive: true });

  const postsByLocale = { es: await loadPosts('es'), en: await loadPosts('en') };
  const bySlug = {
    es: new Set(postsByLocale.es.map(p => p.slug)),
    en: new Set(postsByLocale.en.map(p => p.slug)),
  };
  checkInternalBlogLinks(postsByLocale, bySlug);

  // pair key -> { es: slug, en: slug } so ES/EN posts with different slugs link
  const pairIndex = {};
  for (const loc of ['es', 'en']) {
    for (const p of postsByLocale[loc]) {
      if (p.pair) (pairIndex[p.pair] ??= {})[loc] = p.slug;
    }
  }

  const total = postsByLocale.es.length + postsByLocale.en.length;
  if (total === 0) {
    console.log('✓ Blog: no posts yet (add Markdown to content/blog/{es,en}/) — nothing generated.');
    return;
  }

  for (const locale of ['es', 'en']) {
    const posts = postsByLocale[locale];
    if (!posts.length) continue;

    for (const post of posts) {
      const out = path.join(LOCALES[locale].dir, 'blog', post.slug, 'index.html');
      await writeFile(out, renderPost(post, pairIndex, bySlug));
      console.log(`✓ Blog post: ${postUrl(locale, post.slug)}`);
    }

    const listingOut = path.join(LOCALES[locale].dir, 'blog', 'index.html');
    await writeFile(listingOut, renderListing(locale, posts, bySlug));
    console.log(`✓ Blog index: ${LOCALES[locale].urlBase}/`);
  }

  console.log(`✓ Blog: ${total} post(s) generated.`);
}

await main();
