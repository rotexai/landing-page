// Site-wide links. The marketplace is a page of this site (aos docs/specs/261117-landing-airtable-style.md, A11):
// the portal's marketplace holds mock data only (owner, 2026-11-17).
export const PORTAL = 'https://portal.rotexai.com'
export const MARKET = '/marketplace/'
export const PRICING = '/pricing/'
export const GUIDE = '/docs/'
export const DOCS_AGENTS = '/docs/coding-agents/'
export const CONTACT = '/contact/'
export const CONTACT_EMAIL = 'contact@rotexai.com'
// The legal pages (aos docs/specs/261212-terms-acceptance.md): /legal/ lists the documents, and the sign-up page links to
// the terms and the privacy policy. The old /privacy/ address stays: the Google sign-in consent screen links there
// (docs/specs/261201-social-sign-in.md).
export const LEGAL = '/legal/'
export const LEGAL_TERMS = '/legal/terms/'
export const LEGAL_PRIVACY = '/legal/privacy/'
export const LEGAL_COMPLAINTS = '/legal/complaints/'
export const LEGAL_PRICING_PAYMENT = '/legal/pricing-payment/'

// The contact form (aos docs/specs/261126-contact-page.md) posts to a Cloudflare Worker after a Turnstile check. Both
// come from GitHub repo variables at build time; with either unset the form asks visitors to write to CONTACT_EMAIL.
export const CONTACT_URL = import.meta.env.VITE_CONTACT_URL || null
export const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || null

// GET filters the marketplace page reads from its URL: ?area=<type id> and ?q=<search>.
export const marketHref = ({ area, q } = {}) => {
  const params = new URLSearchParams()
  if (area) params.set('area', area)
  if (q) params.set('q', q)
  const query = params.toString()
  return query ? `${MARKET}?${query}` : MARKET
}
