// Compares the pricing page's plans (src/plans.js) with the sources of truth: killbill/limits/limits.yaml (limits) and
// killbill/catalogs/vnd.xml (VND prices). Exits 1 and lists every difference. No dependencies: both files are read with
// small parsers that accept only the shapes those files use and fail on anything else.
// Paths: $KILLBILL_DIR/limits/limits.yaml and $KILLBILL_DIR/catalogs/vnd.xml (default ../../killbill from this repo).
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { LIMIT_ROWS, PLANS } from '../src/plans.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const kb = resolve(process.env.KILLBILL_DIR ?? resolve(root, '../../killbill'))
const errors = []

function parseLimits(text) {
  const plans = {}
  let cur = null
  text.split('\n').forEach((raw, i) => {
    const line = raw.replace(/\s+#.*$/, '').replace(/^#.*$/, '')
    if (!line.trim()) return
    let m
    if ((m = /^([a-z][a-z0-9_]*):$/.exec(line))) { cur = plans[m[1]] = {}; return }
    if ((m = /^  ([a-z][a-z0-9_]*): (.+)$/.exec(line)) && cur) {
      const v = m[2].trim()
      if (v === 'null') cur[m[1]] = null
      else if (v === 'true' || v === 'false') cur[m[1]] = v === 'true'
      else if (/^-?\d+(\.\d+)?$/.test(v)) cur[m[1]] = Number(v)
      else throw new Error(`limits.yaml line ${i + 1}: unsupported value "${v}"`)
      return
    }
    throw new Error(`limits.yaml line ${i + 1}: unsupported line "${raw}"`)
  })
  return plans
}

// Price of "<name>-monthly" plans: the first <value> of the plan's recurring price block.
function parsePrices(text) {
  const prices = {}
  const re = /<plan name="([a-z]+)-monthly">([\s\S]*?)<\/plan>/g
  for (let m; (m = re.exec(text));) {
    const rec = /<recurring>[\s\S]*?<\/recurring>/.exec(m[2])
    const v = rec && /<currency>VND<\/currency>\s*<value>(\d+)<\/value>/.exec(rec[0])
    if (!v) throw new Error(`vnd.xml: no VND price for plan ${m[1]}`)
    prices[m[1]] = Number(v[1])
  }
  return prices
}

let limits, prices
try {
  limits = parseLimits(readFileSync(resolve(kb, 'limits/limits.yaml'), 'utf8'))
  prices = parsePrices(readFileSync(resolve(kb, 'catalogs/vnd.xml'), 'utf8'))
} catch (e) {
  console.error(`check:plans: cannot read the sources in ${kb}: ${e.message}`)
  process.exit(1)
}

const pageIds = PLANS.map((p) => p.id)
for (const id of Object.keys(limits)) if (!pageIds.includes(id)) errors.push(`${id}: in limits.yaml but not on the page`)
for (const id of Object.keys(prices)) if (!pageIds.includes(id)) errors.push(`${id}: in vnd.xml but not on the page`)

for (const p of PLANS) {
  if (!(p.id in prices)) errors.push(`${p.id}: no price in vnd.xml`)
  else if (prices[p.id] !== p.price) errors.push(`${p.id}: price ${p.price} on the page, ${prices[p.id]} in vnd.xml`)
  const src = limits[p.id]
  if (!src) { errors.push(`${p.id}: not in limits.yaml`); continue }
  for (const [k, v] of Object.entries(p.limits)) {
    if (!(k in src)) errors.push(`${p.id}.${k}: on the page, not in limits.yaml`)
    else if (src[k] !== v) errors.push(`${p.id}.${k}: ${JSON.stringify(v)} on the page, ${JSON.stringify(src[k])} in limits.yaml`)
  }
  // Every row of the comparison table must have its value, and show something.
  for (const r of LIMIT_ROWS) {
    if (!(r.key in p.limits)) errors.push(`${p.id}.${r.key}: row on the page has no value`)
    else if (!String(r.show(p.limits)).trim()) errors.push(`${p.id}.${r.key}: row shows nothing`)
  }
}

if (errors.length) {
  console.error(`check:plans: ${errors.length} difference(s) between the pricing page and ${kb}`)
  for (const e of errors) console.error(`  - ${e}`)
  process.exit(1)
}
console.log(`check:plans: ${PLANS.length} plans, ${LIMIT_ROWS.length} rows match limits.yaml and vnd.xml`)
