/**
 * Geo-language auto-localisation — Vercel Routing Middleware (Edge runtime).
 *
 * Behaviour (user decision, 12 Dec 2026):
 *  - Homepage "/" only. Deep pages are NEVER force-redirected.
 *  - Bots/crawlers are NEVER redirected (SEO-safe: Googlebot etc. always
 *    see the canonical English homepage at "/").
 *  - A visitor who already has a `lw-locale` cookie (their own choice, or
 *    set by a previous auto-redirect) is NEVER redirected again.
 *  - Country comes from Vercel's `x-vercel-ip-country` geo header.
 *    `Accept-Language` is only a fallback when there is no geo country.
 *  - English-speaking countries and unknown countries: no redirect.
 *  - Redirect is a 302 (temporary — never a 301, so search engines do not
 *    treat a locale homepage as the canonical replacement for "/"),
 *    carries `Vary: Accept-Language, Cookie`, is `private, no-store` so a
 *    shared cache can never replay one visitor's redirect to another, and
 *    sets the `lw-locale` cookie so it happens at most once.
 *
 * Only locales that exist as generated homepages are targets:
 *  - Tier 1 (indexable):     en es fr ar de pt hi ur zh ja nl ko fi
 *  - Tier 2 (published UI, currently noindex): it ru tr pl id vi bn pa ms th tl
 * Redirecting a human visitor to a noindex tier-2 homepage (e.g. /tr) is a
 * deliberate UX choice; crawlers are unaffected because they are never
 * redirected and the sitemap/hreflang set is unchanged.
 *
 * NOTE for the language switcher: when a visitor manually picks a language,
 * the UI should set `lw-locale=<code>` (Path=/, SameSite=Lax, ~1 year) so
 * their choice is respected here. Until then, the cookie set by the
 * auto-redirect itself still prevents repeat redirects / loops: after the
 * one redirect, returning to "/" serves the English homepage.
 *
 * Edge-runtime compatible: web-standard Request/Response only, no Node APIs,
 * no imports.
 */

export const LOCALE_COOKIE = 'lw-locale';

/** Locales with a generated homepage that middleware may redirect to. */
export const REDIRECTABLE_LOCALES = [
  // Tier 1 — indexable
  'es', 'fr', 'ar', 'de', 'pt', 'hi', 'ur', 'zh', 'ja', 'nl', 'ko', 'fi',
  // Tier 2 — published UI, noindex for now (tr required by user decision)
  'it', 'ru', 'tr', 'pl', 'id', 'vi', 'bn', 'pa', 'ms', 'th', 'tl',
] as const;

export type RedirectableLocale = (typeof REDIRECTABLE_LOCALES)[number];

const REDIRECTABLE = new Set<string>(REDIRECTABLE_LOCALES);

/**
 * Country (ISO 3166-1 alpha-2, as sent by x-vercel-ip-country) -> locale.
 * Multilingual countries follow the user's explicit map (BE->fr, CH->de,
 * IN->hi); geo is country-level only, so regional minorities there rely on
 * the cookie / language switcher after the first visit.
 */
export const COUNTRY_TO_LOCALE: Record<string, RedirectableLocale> = {
  // German
  DE: 'de', AT: 'de', CH: 'de', LI: 'de',
  // French
  FR: 'fr', BE: 'fr', LU: 'fr', MC: 'fr',
  SN: 'fr', CI: 'fr', CM: 'fr', ML: 'fr', BF: 'fr', NE: 'fr',
  TD: 'fr', TG: 'fr', BJ: 'fr', GN: 'fr', CD: 'fr', CG: 'fr',
  // Spanish
  ES: 'es', MX: 'es', AR: 'es', CO: 'es', CL: 'es', PE: 'es',
  VE: 'es', EC: 'es', GT: 'es', CU: 'es', BO: 'es', DO: 'es',
  HN: 'es', PY: 'es', SV: 'es', NI: 'es', CR: 'es', PA: 'es', UY: 'es',
  // Portuguese
  BR: 'pt', PT: 'pt', AO: 'pt', MZ: 'pt',
  // Arabic (Gulf + wider Arab world)
  SA: 'ar', AE: 'ar', QA: 'ar', KW: 'ar', EG: 'ar', MA: 'ar',
  DZ: 'ar', IQ: 'ar', OM: 'ar', BH: 'ar', JO: 'ar', LB: 'ar',
  TN: 'ar', LY: 'ar', YE: 'ar', SY: 'ar', PS: 'ar', SD: 'ar',
  // South Asia
  IN: 'hi', PK: 'ur', BD: 'bn',
  // East / Southeast Asia
  CN: 'zh', TW: 'zh', HK: 'zh', JP: 'ja', KR: 'ko',
  ID: 'id', VN: 'vi', MY: 'ms', BN: 'ms', TH: 'th', PH: 'tl',
  // Europe (single-locale countries with a generated homepage)
  NL: 'nl', FI: 'fi', IT: 'it', TR: 'tr', PL: 'pl', RU: 'ru',
  BY: 'ru', KZ: 'ru', KG: 'ru',
};

/** English-speaking countries: serve the root English homepage, no redirect. */
export const ENGLISH_COUNTRIES = new Set([
  'US', 'GB', 'CA', 'AU', 'NZ', 'IE', 'SG', 'ZA', 'NG', 'KE', 'GH',
  'JM', 'TT', 'BB', 'BS', 'BZ', 'GY', 'MT',
]);

/**
 * Crawler / bot user-agents that must never be redirected. Deliberately
 * broad (generic bot/crawler/spider tokens plus named search, social,
 * SEO and AI crawlers): a false positive only means that client sees the
 * English homepage, which is the safe failure mode.
 */
const BOT_UA_PATTERN =
  /(bot|crawler|spider|slurp|mediapartners|facebookexternalhit|facebot|twitterbot|linkedinbot|slackbot|discordbot|telegrambot|whatsapp|applebot|bingpreview|google-inspectiontool|googleother|storebot|chrome-lighthouse|lighthouse|pagespeed|headlesschrome|phantomjs|puppeteer|playwright|semrush|ahrefs|mj12|dotbot|petalbot|bytespider|gptbot|chatgpt-user|oai-searchbot|claudebot|claude-web|anthropic-ai|perplexitybot|ccbot|amazonbot|meta-externalagent|meta-externalfetcher|duckduckgo|baiduspider|yandex|sogou|exabot|ia_archiver|archive\.org|wget|curl\/|python-requests|go-http-client|axios\/|node-fetch)/i;

/** Legacy / alternate Accept-Language tags mapped to a generated locale. */
const LANGUAGE_ALIASES: Record<string, string> = {
  fil: 'tl', // Filipino -> Tagalog homepage
  in: 'id', // legacy ISO code for Indonesian
};

export interface LocaleDecisionInput {
  pathname: string;
  method?: string;
  country?: string | null;
  acceptLanguage?: string | null;
  userAgent?: string | null;
  cookieHeader?: string | null;
}

export type LocaleDecision =
  | { action: 'redirect'; locale: RedirectableLocale; reason: 'geo' | 'accept-language' }
  | { action: 'pass'; reason: string };

function hasLocaleCookie(cookieHeader: string | null | undefined): boolean {
  if (!cookieHeader) return false;
  for (const part of cookieHeader.split(';')) {
    const eq = part.indexOf('=');
    if (eq === -1) continue;
    if (part.slice(0, eq).trim() === LOCALE_COOKIE && part.slice(eq + 1).trim().length > 0) {
      return true;
    }
  }
  return false;
}

/**
 * First supported language in an Accept-Language header, honouring q-values
 * (q=0 means "not acceptable" and is skipped). Returns the base language
 * ('de' for 'de-DE'), 'en' if English is the first supported language, or
 * null when nothing supported is listed.
 */
export function firstSupportedLanguage(
  acceptLanguage: string | null | undefined,
): string | null {
  if (!acceptLanguage) return null;
  const entries = acceptLanguage
    .split(',')
    .map((part, index) => {
      const [tag, ...params] = part.trim().split(';');
      let q = 1;
      for (const param of params) {
        const m = param.trim().match(/^q=([0-9.]+)$/);
        if (m) q = Number.parseFloat(m[1]);
      }
      return { tag: tag.trim().toLowerCase(), q, index };
    })
    .filter((e) => e.tag && e.tag !== '*' && e.q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index);

  for (const { tag } of entries) {
    const base = LANGUAGE_ALIASES[tag] ?? LANGUAGE_ALIASES[tag.split('-')[0]] ?? tag.split('-')[0];
    if (base === 'en' || REDIRECTABLE.has(base)) return base;
  }
  return null;
}

/**
 * Pure decision function (unit-tested in test/i18n/geo-locale-middleware.test.ts).
 * The middleware wrapper below only translates this into a Response.
 */
export function decideLocaleRedirect(input: LocaleDecisionInput): LocaleDecision {
  // Homepage only — defence in depth on top of the matcher config.
  if (input.pathname !== '/') return { action: 'pass', reason: 'not-homepage' };

  const method = (input.method ?? 'GET').toUpperCase();
  if (method !== 'GET' && method !== 'HEAD') return { action: 'pass', reason: 'method' };

  // Never redirect crawlers. A missing UA is treated as unknown/automated:
  // serving the English homepage is the SEO-safe default.
  const ua = input.userAgent?.trim();
  if (!ua) return { action: 'pass', reason: 'no-user-agent' };
  if (BOT_UA_PATTERN.test(ua)) return { action: 'pass', reason: 'bot' };

  // Respect the visitor's own / previously-set locale choice.
  if (hasLocaleCookie(input.cookieHeader)) return { action: 'pass', reason: 'locale-cookie' };

  const country = input.country?.trim().toUpperCase();
  if (country) {
    if (ENGLISH_COUNTRIES.has(country)) return { action: 'pass', reason: 'english-country' };
    const locale = COUNTRY_TO_LOCALE[country];
    if (locale) return { action: 'redirect', locale, reason: 'geo' };
    // Known country with no generated homepage in its language: no redirect.
    return { action: 'pass', reason: 'unmapped-country' };
  }

  // No geo country (e.g. header absent): fall back to Accept-Language.
  const language = firstSupportedLanguage(input.acceptLanguage);
  if (language && language !== 'en' && REDIRECTABLE.has(language)) {
    return { action: 'redirect', locale: language as RedirectableLocale, reason: 'accept-language' };
  }
  return { action: 'pass', reason: 'no-signal' };
}

export default function middleware(request: Request): Response | undefined {
  const url = new URL(request.url);
  const decision = decideLocaleRedirect({
    pathname: url.pathname,
    method: request.method,
    country: request.headers.get('x-vercel-ip-country'),
    acceptLanguage: request.headers.get('accept-language'),
    userAgent: request.headers.get('user-agent'),
    cookieHeader: request.headers.get('cookie'),
  });

  if (decision.action === 'pass') return undefined; // continue to the homepage

  const location = `/${decision.locale}${url.search}`;
  return new Response(null, {
    status: 302,
    headers: {
      Location: location,
      Vary: 'Accept-Language, Cookie',
      'Cache-Control': 'private, no-store',
      'Set-Cookie':
        `${LOCALE_COOKIE}=${decision.locale}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`,
    },
  });
}

/** Run on the homepage only — deep pages never even invoke the middleware. */
export const config = {
  matcher: '/',
};
