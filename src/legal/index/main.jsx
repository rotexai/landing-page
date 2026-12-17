import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { LEGAL_COMPLAINTS, LEGAL_PRICING_PAYMENT, LEGAL_PRIVACY, LEGAL_TERMS } from '../../config.js'
import { LegalShell } from '../LegalPage.jsx'
import { langQuery } from '../lang.js'
import { ownerLines } from '../owner.js'
import complaintsEn from '../complaints/copy.en.js'
import complaintsVi from '../complaints/copy.vi.js'
import pricingEn from '../pricing-payment/copy.en.js'
import pricingVi from '../pricing-payment/copy.vi.js'
import privacyEn from '../privacy/copy.en.js'
import privacyVi from '../privacy/copy.vi.js'
import serviceEn from '../service/copy.en.js'
import serviceVi from '../service/copy.vi.js'

// rotexai.com/legal/: the gallery of every policy, in this order.
const list = (docs) => [
  { href: LEGAL_TERMS, doc: docs.service },
  { href: LEGAL_PRIVACY, doc: docs.privacy },
  { href: LEGAL_COMPLAINTS, doc: docs.complaints },
  { href: LEGAL_PRICING_PAYMENT, doc: docs.pricing },
]
const copy = {
  vi: {
    lang: 'vi',
    title: 'Điều khoản và chính sách — RotexAI',
    description: 'Điều khoản dịch vụ và chính sách quyền riêng tư của RotexAI.',
    eyebrow: 'Pháp lý',
    heading: 'Điều khoản và chính sách',
    lead: 'Những gì bạn và RotexAI đồng ý với nhau khi bạn dùng dịch vụ, và cách chúng tôi xử lý dữ liệu của bạn.',
    ownerHeading: 'Thông tin chủ sở hữu',
    docs: list({ service: serviceVi, privacy: privacyVi, complaints: complaintsVi, pricing: pricingVi }),
  },
  en: {
    lang: 'en',
    title: 'Terms and policies — RotexAI',
    description: 'RotexAI’s terms of service and privacy policy.',
    eyebrow: 'Legal',
    heading: 'Terms and policies',
    lead: 'What you and RotexAI agree to when you use the service, and how we handle your data.',
    ownerHeading: 'About the owner',
    docs: list({ service: serviceEn, privacy: privacyEn, complaints: complaintsEn, pricing: pricingEn }),
  },
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LegalShell copy={copy}>
      {(c) => (
        <>
          <section className="pv-owner-block" aria-labelledby="pv-owner-h">
            <h2 className="title" id="pv-owner-h">{c.ownerHeading}</h2>
            <dl className="pv-owner">
              {ownerLines(c.lang).map(([label, value]) => (
                <div key={label}>
                  <dt className="small">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
          <ul className="pv-docs">
            {c.docs.map(({ href, doc }) => (
              <li key={href}>
                <a href={`${href}${langQuery}`}>
                  <span className="title">{doc.heading}</span>
                  <span className="pv-doc-lead">{doc.lead}</span>
                  <span className="small">{doc.updated}</span>
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </LegalShell>
  </StrictMode>,
)
