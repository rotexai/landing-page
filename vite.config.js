import { resolve } from 'node:path'
import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { OWNER_GAPS } from './src/legal/owner.js'

// https://vite.dev/config/
// One Vite page per path: the landing page, /marketplace/, /pricing/, /docs/, /contact/, /legal/ and its documents
// (/legal/, /legal/terms/, /legal/privacy/, /legal/complaints/, /legal/pricing-payment/), and /privacy/ (GitHub Pages
// serves dist/<path>/index.html there).
export default defineConfig({
  plugins: [
    react(),
    {
      // The terms name the household business customers contract with: never publish them with that missing.
      name: 'legal-owner-details',
      apply: 'build',
      buildStart() {
        if (OWNER_GAPS.length && !process.env.LEGAL_DRAFT) {
          this.error(`src/legal/owner.js is missing ${OWNER_GAPS.join(', ')} (LEGAL_DRAFT=1 builds a draft)`)
        }
      },
    },
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        marketplace: resolve(import.meta.dirname, 'marketplace/index.html'),
        pricing: resolve(import.meta.dirname, 'pricing/index.html'),
        docs: resolve(import.meta.dirname, 'docs/index.html'),
        contact: resolve(import.meta.dirname, 'contact/index.html'),
        privacy: resolve(import.meta.dirname, 'privacy/index.html'),
        legal: resolve(import.meta.dirname, 'legal/index.html'),
        legalTerms: resolve(import.meta.dirname, 'legal/terms/index.html'),
        legalPrivacy: resolve(import.meta.dirname, 'legal/privacy/index.html'),
        legalComplaints: resolve(import.meta.dirname, 'legal/complaints/index.html'),
        legalPricingPayment: resolve(import.meta.dirname, 'legal/pricing-payment/index.html'),
      },
    },
  },
})
