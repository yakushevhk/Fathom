// i18n build-time generator
// After `astro build`, takes each EN page in dist/, and emits localized
// copies under dist/ru/<path>:
//   - substitutes text for every data-i18n / data-i18n-html / -aria / -placeholder key
//   - sets <html lang>, canonical + hreflang
//   - rewrites internal href="/..." to "/<lang>/..." and <a href> / link URLs
// Uses parse5 (available transitively) for robust HTML handling.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, statSync } from 'fs';
import { join, dirname, relative } from 'path';
import * as parse5 from 'parse5';

const DIST = 'dist';
const SRC = 'src';
const LANGUAGES = ['ru'];
const DEFAULT_LANG = 'en';
const SITE = 'https://fathom.uz';

// Resolve real base directory for dist (Vercel builds client files into dist/client)
const CLIENT_DIST = existsSync(join(DIST, 'client')) ? join(DIST, 'client') : DIST;

// ---------- load dictionary ----------
import { translations as baseT } from '../src/i18n/translations.js';
import { readdirSync as _r } from 'fs';
const groupFiles = readdirSync(join(SRC, 'i18n/groups')).filter((f) => f.endsWith('.js'));
let groupT = {};
for (const f of groupFiles) {
  const m = await import('../src/i18n/groups/' + f);
  groupT = deepMerge(groupT, m.default || {});
}
function deepMerge(a, b) {
  const out = { ...a };
  for (const k in b) {
    if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object' && !Array.isArray(a[k])) {
      out[k] = deepMerge(a[k], b[k]);
    } else out[k] = b[k];
  }
  return out;
}
const dict = deepMerge(baseT, groupT);
const flat = {};
(function walk(node, prefix) {
  for (const k in node) {
    const v = node[k];
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      if (typeof v.en === 'string') {
        flat[prefix ? prefix + '.' + k : k] = v;
      } else {
        walk(v, prefix ? prefix + '.' + k : k);
      }
    }
  }
})(dict, '');

function resolveKey(key, lang) {
  const n = flat[key];
  if (!n) return null;
  const v = n[lang];
  return v != null ? v : (n[DEFAULT_LANG] ?? null);
}

// Dictionary values carry editorial markup (<em class="it">, <br />) meant for
// page body injection. <title>/<meta> must be plain text: strip tags, unescape
// entities, collapse whitespace so `<br />` becomes a single space.
function plainText(value) {
  if (value == null) return null;
  const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', mdash: '—', ndash: '–', hellip: '…', laquo: '«', raquo: '»' };
  return String(value)
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]*>/g, '')
    .replace(/&#(\d+);/g, (_, d) => String.fromCharCode(Number(d)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => (n in named ? named[n] : m))
    .replace(/\s+/g, ' ')
    .trim();
}


// ---------- file walking ----------
function collectHtmls(dir, base) {
  const out = [];
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    const b = join(base, e);
    if (statSync(p).isDirectory()) {
      if (e === 'ru') continue;
      out.push(...collectHtmls(p, b));
    } else if (e.endsWith('.html')) {
      out.push(b);
    }
  }
  return out;
}

// relative url path without leading index.html
function urlPath(absPath) {
  let rel = relative(CLIENT_DIST, absPath).replace(/\\/g, '/');
  if (rel.endsWith('index.html')) rel = rel.slice(0, -'index.html'.length);
  rel = rel.replace(/\/+$/, '');
  return rel ? '/' + rel : '/';
}

// ---------- parse5 walk ----------
function walkNodes(node, fn) {
  fn(node);
  if (node.childNodes) for (const c of node.childNodes) walkNodes(c, fn);
  if (node.content) walkNodes(node.content, fn); // template
}

function getAttr(node, name) {
  return node.attrs ? node.attrs.find((a) => a.name === name) : undefined;
}
function setAttrVal(node, name, value) {
  const a = getAttr(node, name);
  if (a) a.value = value;
  else node.attrs.push({ name, value });
}
function rmAttr(node, name) {
  if (!node.attrs) return;
  node.attrs = node.attrs.filter((a) => a.name !== name);
}

// ---------- translate a page ----------
function translateHtml(html, lang, langRoot, pageUrl) {
  const doc = parse5.parse(html);
  // Determine translated-text nodes. Collect elements that are direct text containers.
  // We mutate node.attrs + replace text nodes.
  walkNodes(doc, (node) => {
    if (node.tagName === 'html') {
      setAttrVal(node, 'lang', lang);
      return;
    }
  });

  // Localize document title and description if available in dictionary
  const titleNode = findTag(doc, 'title');
  if (titleNode && lang === 'ru') {
    let cleanPage = pageUrl.replace(/^\/+/g, '').replace(/\/+$/g, '');
    let titleKey = cleanPage === '' ? 'site.home_title' : `meta.${cleanPage}.title`;
    let descKey = cleanPage === '' ? 'site.home_desc' : `meta.${cleanPage}.desc`;
    let localizedTitle = plainText(resolveKey(titleKey, lang));
    let localizedDesc = plainText(resolveKey(descKey, lang));

    // Fallback: if page-specific meta title missing, use the translated <h1>.
    if (!localizedTitle && cleanPage !== '') {
      let foundH1 = null;
      walkNodes(doc, (n) => {
        if (!foundH1 && n.tagName === 'h1') {
          const key = getAttr(n, 'data-i18n')?.value;
          if (key) foundH1 = plainText(resolveKey(key, lang));
        }
      });
      if (foundH1) {
        localizedTitle = `${foundH1} — Fathom`;
      }
    }

    if (localizedTitle && !localizedTitle.startsWith('[ARCHIVE]')) {
      localizedTitle = `[ARCHIVE] ${localizedTitle}`;
    }
    if (localizedDesc && !localizedDesc.startsWith('ARCHIVE:')) {
      localizedDesc = `ARCHIVE: проект заморожен, больше не актуален и переименован в O [Oxygen] Agent. ${localizedDesc}`;
    }
    if (localizedTitle) {
      titleNode.childNodes = [{ nodeName: '#text', value: localizedTitle }];
    }
    const headNode = findTag(doc, 'head');
    if (headNode) {
      walkNodes(headNode, (meta) => {
        if (meta.tagName === 'meta') {
          const name = getAttr(meta, 'name')?.value;
          const prop = getAttr(meta, 'property')?.value;
          if (name === 'description' && localizedDesc) {
            setAttrVal(meta, 'content', localizedDesc);
          }
          if (prop === 'og:title' && localizedTitle) {
            setAttrVal(meta, 'content', localizedTitle);
          }
          if (prop === 'og:description' && localizedDesc) {
            setAttrVal(meta, 'content', localizedDesc);
          }
          if (prop === 'og:locale') {
            setAttrVal(meta, 'content', 'ru_RU');
          }
          if (prop === 'og:locale:alternate') {
            setAttrVal(meta, 'content', 'en_US');
          }
          if (prop === 'og:url') {
            setAttrVal(meta, 'content', SITE + langRoot + (pageUrl === '/' ? '' : pageUrl));
          }
        }
      });
    }
  }

  // validate data-i18n elements & replace text
  function processElement(node) {
    if (!node.tagName) return;
    const i18n = getAttr(node, 'data-i18n');
    const htmlKey = getAttr(node, 'data-i18n-html');
    if (htmlKey) {
      // A bare data-i18n-html is a mode marker; use the paired data-i18n key.
      const key = htmlKey.value || i18n?.value;
      const val = key ? resolveKey(key, lang) : null;
      if (val != null) {
        node.childNodes = parse5.parseFragment(val).childNodes;
      }
      rmAttr(node, 'data-i18n-html');
      rmAttr(node, 'data-i18n');
    } else if (i18n) {
      const val = resolveKey(i18n.value, lang);
      if (val != null && val !== false) {
        const str = String(val);
        if (str.includes('<') && str.includes('>')) {
          node.childNodes = parse5.parseFragment(str).childNodes;
        } else {
          replaceText(node, str);
        }
      }
      rmAttr(node, 'data-i18n');
    }
    const ph = getAttr(node, 'data-i18n-placeholder');
    if (ph) {
      const val = resolveKey(ph.value, lang);
      if (val != null) setAttrVal(node, 'placeholder', val);
      rmAttr(node, 'data-i18n-placeholder');
    }
    const aria = getAttr(node, 'data-i18n-aria');
    if (aria) {
      const val = resolveKey(aria.value, lang);
      if (val != null) setAttrVal(node, 'aria-label', val);
      rmAttr(node, 'data-i18n-aria');
    }
    // rewrite href + src (iframes, images, scripts) — relative URLs are
    // resolved against the page's directory first, so assets keep pointing at
    // the canonical (unlocalized) files instead of /ru/... 404s.
    const href = getAttr(node, 'href');
    if (href) href.value = rewriteInternal(href.value, langRoot, pageUrl);
    const src = getAttr(node, 'src');
    if (src) src.value = rewriteInternal(src.value, langRoot, pageUrl);
  }

  function replaceText(node, text) {
    // Plain data-i18n values are text, not markup; parse5 serializes this node safely.
    node.childNodes = [{ nodeName: '#text', value: String(text) }];
  }

  walkNodes(doc, (node) => {
    if (node.tagName) processElement(node);
  });

  // insert canonical + hreflang into head
  const head = findTag(doc, 'head');
  if (head) {
    insertCanonicalAndHreflang(head, pageUrl, langRoot);
  }

  return parse5.serialize(doc);
}

function insertCanonicalAndHreflang(head, pageUrl, langRoot) {
  const oldLinks = head.childNodes.filter((n) => n.tagName === 'link' && ['canonical', 'alternate'].includes(getAttr(n, 'rel')?.value));
  head.childNodes = head.childNodes.filter((n) => !oldLinks.includes(n));
  const mk = (rel, href, ext) => {
    const l = { nodeName: 'link', tagName: 'link', attrs: [], childNodes: [] };
    l.attrs.push({ name: 'rel', value: rel });
    if (ext) { for (const k in ext) l.attrs.push({ name: k, value: ext[k] }); }
    l.attrs.push({ name: 'href', value: href });
    return l;
  };
  const alts = [
    mk('alternate', SITE + pageUrl, { hreflang: 'en' }),
    mk('alternate', SITE + '/ru' + pageUrl, { hreflang: 'ru' }),
    mk('alternate', SITE + pageUrl, { hreflang: 'x-default' }),
  ];
  head.childNodes.push(mk('canonical', SITE + langRoot + pageUrl));
  for (const a of alts) head.childNodes.push(a);
}

function findTag(node, name) {
  let res = null;
  walkNodes(node, (n) => { if (!res && n.tagName === name) res = n; });
  return res;
}

// Resolve a possibly-relative URL against the page's URL path and return the
// absolute site path (e.g. `styles.css` on /deck/page_01.html -> /deck/styles.css).
function resolveToAbsolute(url, pageUrl) {
  if (url.startsWith('/')) return url;
  const dir = pageUrl.endsWith('/')
    ? pageUrl
    : /\.[a-z0-9]+$/i.test(pageUrl.slice(pageUrl.lastIndexOf('/') + 1))
      ? pageUrl.slice(0, pageUrl.lastIndexOf('/') + 1)
      : pageUrl + '/';
  try {
    return new URL(url, 'https://site.local' + dir).pathname;
  } catch {
    return url;
  }
}

function rewriteInternal(href, langRoot, pageUrl) {
  if (!href) return href;
  if (href.startsWith('http') || href.startsWith('//') || href.startsWith('mailto:') ||
      href.startsWith('tel:') || href.startsWith('#') || href.startsWith('data:') ||
      href.includes('google') || href.includes('fonts') || href.includes('github')) return href;
  const resolved = resolveToAbsolute(href, pageUrl || '/');
  if (resolved.startsWith('/assets/') || resolved.startsWith('/favicon') || resolved.startsWith('/_astro/')) return resolved;
  // static assets and downloads must never be prefixed with /ru/
  if (/\.(css|m?js|map|pdf|webmanifest|png|jpe?g|svg|webp|gif|mp4|webm|vtt|xml|txt|ico|json|woff2?|ttf|otf|eot)$/i.test(resolved)) return resolved;
  // avoid double prefix, including the locale root without a trailing slash
  if (resolved === '/ru' || resolved.startsWith('/ru/')) return resolved;
  return langRoot + resolved;
}

// ---------- main ----------
const searchDir = existsSync(join(DIST, 'client')) ? join(DIST, 'client') : DIST;
const enHtmls = collectHtmls(searchDir, searchDir);
console.log('EN pages found:', enHtmls.length);

// Docs that have a Russian MDX twin in src/content/docs-ru/ are rendered by
// Astro directly at /ru/docs/<slug>; skip stub generation for those paths.
const ruDocsDir = join(SRC, 'content', 'docs-ru');
const ruDocSlugs = new Set(
  existsSync(ruDocsDir)
    ? readdirSync(ruDocsDir)
        .filter((f) => f.endsWith('.mdx'))
        .map((f) => f.replace(/\.mdx$/, ''))
    : []
);

for (const file of enHtmls) {
  const html = readFileSync(file, 'utf-8');
  const path = urlPath(file); // e.g. "/docs/outreach/"
  const docSlugMatch = path.match(/^\/docs\/([^/]+)\/?$/);
  if (docSlugMatch && ruDocSlugs.has(docSlugMatch[1])) {
    console.log('  skip (astro-rendered ru twin):', path);
    continue;
  }
  for (const lang of LANGUAGES) {
    const langRoot = '/' + lang;
    // target file: dist/ru/<rel> (and if client/ exists, also dist/client/ru/<rel>)
    const rel = relative(CLIENT_DIST, file).replace(/\\/g, '/');
    const outAbs = join(CLIENT_DIST, lang, rel);
    const translated = translateHtml(html, lang, langRoot, path);
    mkdirSync(dirname(outAbs), { recursive: true });
    writeFileSync(outAbs, translated);

    // Also mirror to dist/ru/<rel> if CLIENT_DIST is dist/client
    if (CLIENT_DIST !== DIST) {
      const mirrorAbs = join(DIST, lang, rel);
      mkdirSync(dirname(mirrorAbs), { recursive: true });
      writeFileSync(mirrorAbs, translated);
    }

    // Also mirror to .vercel/output/static/<lang>/<rel> if .vercel/output/static exists
    const vercelStatic = join('.vercel', 'output', 'static');
    if (existsSync(vercelStatic)) {
      const vercelOut = join(vercelStatic, lang, rel);
      mkdirSync(dirname(vercelOut), { recursive: true });
      writeFileSync(vercelOut, translated);
    }
    console.log('  ->', lang, path);
  }
}

// Post-process Astro-rendered Russian doc pages (src/pages/ru/docs/* built
// from src/content/docs-ru): run the same translation pass in place so layout
// chrome (data-i18n attrs in nav/sidebar/footer/pager) resolves, then mirror
// to dist/<lang>/ for the nginx image.
for (const lang of LANGUAGES) {
  const langRoot = '/' + lang;
  for (const slug of ruDocSlugs) {
    const abs = join(CLIENT_DIST, lang, 'docs', slug, 'index.html');
    if (!existsSync(abs)) continue;
    const enPath = '/docs/' + slug;
    const html = readFileSync(abs, 'utf-8');
    const translated = translateHtml(html, lang, langRoot, enPath);
    writeFileSync(abs, translated);
    const rel = join('docs', slug, 'index.html');
    if (CLIENT_DIST !== DIST) {
      const mirrorAbs = join(DIST, lang, rel);
      mkdirSync(dirname(mirrorAbs), { recursive: true });
      writeFileSync(mirrorAbs, translated);
    }
    const vercelStatic = join('.vercel', 'output', 'static');
    if (existsSync(vercelStatic)) {
      const vercelOut = join(vercelStatic, lang, rel);
      mkdirSync(dirname(vercelOut), { recursive: true });
      writeFileSync(vercelOut, translated);
    }
    console.log('  localized', lang, enPath);
  }
}
console.log('done');
