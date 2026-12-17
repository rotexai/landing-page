// The legal pages' language: Vietnamese, or English at ?lang=en.
export const LANG = new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'vi'
export const LANGS = [
  { id: 'vi', label: 'Tiếng Việt', query: '' },
  { id: 'en', label: 'English', query: '?lang=en' },
]
export const langQuery = LANGS.find((l) => l.id === LANG).query
