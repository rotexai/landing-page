// rotexai.com/legal/pricing-payment/ in English: the translation of copy.vi.js, which governs. Same shape and ids.
// Decree 248/2026 Arts. 8 and 10. Plan names and prices are read from ../../plans.js so they cannot drift from the
// pricing page; renewal, ending and refunds repeat the terms of service (../service/copy.en.js): change them together.
import { PLANS, vnd } from '../../plans.js'
import { ownerEn } from '../owner.js'

export default {
  lang: 'en',
  title: 'Pricing and payment — RotexAI',
  description: 'The price of each RotexAI plan, tax, how to pay, invoices, renewal, cancelling and refunds.',
  eyebrow: 'Pricing and payment',
  heading: 'Pricing and payment',
  lead: 'The price of each RotexAI plan, tax, how to pay, invoices, renewal, cancelling and refunds.',
  updated: 'Last updated: 29 December 2026',
  toc: 'On this page',
  sections: [
    {
      id: 'prices',
      title: 'Plan prices',
      blocks: [
        { p: `The seller is ${ownerEn}. Prices are in Vietnamese dong, per month.` },
        {
          table: {
            head: ['Plan', 'Price per month'],
            rows: PLANS.map((plan) => [plan.name, plan.price === 0 ? 'Free' : vnd(plan.price)]),
          },
        },
        { p: 'What each plan includes, and its limits, are at rotexai.com/pricing.' },
      ],
    },
    {
      id: 'tax',
      title: 'Tax',
      blocks: [
        // OWNER: confirm tax wording with the accountant/lawyer (an HKD under VND 1 billion of revenue a year pays no VAT or PIT)
        { p: 'The listed price is the final price you pay. We do not add value added tax (VAT).' },
      ],
    },
    {
      id: 'changes',
      title: 'Price changes',
      blocks: [
        { p: 'If we raise a price, we tell you by email and on the website at least 30 days before. The new price applies from the first period that starts after that. A period you have already paid for is not affected.' },
      ],
    },
    {
      id: 'payment',
      title: 'How to pay',
      blocks: [
        {
          ul: [
            'You pay by bank transfer with a VietQR code. SePay confirms the transfer to us.',
            'The money goes into a bank account in the household business’s name: HO KINH DOANH CONG NGHE ROTEXAI LABS.',
            'No card details pass through us. We never take money from your account by ourselves.',
            'Your plan starts when the payment is confirmed, normally within minutes.',
          ],
        },
        { p: 'If your transfer is not confirmed, write to contact@rotexai.com with the transfer reference. If needed, follow how to send a complaint at rotexai.com/legal/complaints.' },
      ],
    },
    {
      id: 'credit',
      title: 'Prepaid credit',
      blocks: [
        {
          ul: [
            'You can top up credit by bank transfer, from 50,000 ₫ each time. 1 credit = 1 ₫. The credit you have paid for cannot go above 20,000,000 ₫.',
            'Credit only pays for plans and extra quota in RotexAI. You cannot move it to another account.',
            'We use credit only when you press pay. Free credit is used first.',
            'Any bonus is shown before you pay. Free credit cannot be turned into money, and expires after 90 days unless we tell you another date.',
            'Credit you paid for expires after 24 months. We remind you 30 days and 7 days before.',
            'You can ask for a refund of credit you paid for that is unused and has not expired. We deduct any bonus from that top-up that you have already used, and cancel the rest of the bonus.',
            'Extra quota lasts until the end of the current quota month. The end date is shown before you buy.',
          ],
        },
      ],
    },
    {
      id: 'invoices',
      title: 'Invoices',
      blocks: [
        { p: 'We send a receipt by email when you ask for one, and an electronic invoice where the law requires one.' },
      ],
    },
    {
      id: 'renewal',
      title: 'Renewal, cancelling and refunds',
      blocks: [
        { p: 'This section repeats the terms of service (rotexai.com/legal/terms). If anything differs, the terms of service apply.' },
        {
          ul: [
            'Paid plans are billed by the month. Each period has an invoice, and you pay each invoice by bank transfer or with credit. A plan does not renew by taking money from you.',
            'If an invoice is overdue, we remind you. If it is still unpaid after that, we may move your account to the Free plan.',
            'You can cancel at any time on the Plans page of the portal. You keep the plan until the end of the period you paid for, then your account moves to Free. Your projects stay.',
            'You can move to a lower paid plan at any time. You keep your current plan until the end of the period you paid for, then the lower plan applies.',
            'We do not refund the rest of a period you have started, because you keep the plan until it ends.',
            'We refund in full any money you should not have paid: a payment made twice, more than the invoice, or for an invoice that was already paid.',
            'If we end the service, or close your account when you did nothing wrong, we refund the part of the period you have not used.',
            'Refunds go by bank transfer to an account in your name, which you give us in the portal.',
          ],
        },
        { p: 'Nothing here takes away a refund that the law gives you.' },
      ],
    },
    {
      id: 'contact',
      title: 'Contact and language',
      blocks: [
        { p: 'Questions about prices or payment: contact@rotexai.com. Complaints: rotexai.com/legal/complaints.' },
        { p: 'This page is in Vietnamese and English. If the two differ, the Vietnamese version prevails.' },
      ],
    },
  ],
}
