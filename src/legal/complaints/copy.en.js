// rotexai.com/legal/complaints/ in English: the translation of copy.vi.js, which governs. Same shape and ids. Decree
// 248/2026 Art. 7 (receiving and settling complaints); change both files together.
import { ownerEn } from '../owner.js'

export default {
  lang: 'en',
  title: 'Complaints and how we handle them — RotexAI',
  description: 'How to send feedback, requests or complaints to RotexAI and how long we take to reply.',
  eyebrow: 'Complaints',
  heading: 'Complaints and how we handle them',
  lead: 'How to send feedback, requests or complaints to RotexAI and how long we take to reply.',
  updated: 'Last updated: 16 December 2026',
  toc: 'On this page',
  sections: [
    {
      id: 'who',
      title: 'Who can complain',
      blocks: [
        { p: `This page covers complaints sent to ${ownerEn} (“we”), which runs RotexAI. You can complain if you are:` },
        {
          ul: [
            'a customer of RotexAI, including on the Free plan;',
            'a visitor to a public app built with RotexAI;',
            'anyone whose personal data we hold.',
          ],
        },
        { p: 'A complaint about content or data that the owner of a public app collects from you should go to that owner first, because they control that data. If they do not answer, send it to us.' },
      ],
    },
    {
      id: 'channels',
      title: 'Where to send a complaint',
      blocks: [
        {
          ul: [
            'Email: contact@rotexai.com.',
            'Contact form: rotexai.com/contact.',
          ],
        },
        { p: 'If you have an account, send it from the account’s email address, and describe the problem: what happened, when, and what you want us to do. If it is about a payment, add the transfer reference.' },
      ],
    },
    {
      id: 'steps',
      title: 'How we handle it',
      blocks: [
        {
          ul: [
            'Within 1 working day of receiving it, we confirm that we have it.',
            'We resolve it within 15 days of receiving it.',
            'If we need longer, we tell you before the 15 days are up, say why and give the date we will be done. The total is never more than 30 days from receipt.',
            'We reply to you in writing, by email.',
          ],
        },
        { p: 'Requests about personal data (to see, correct or delete it, or to withdraw consent) also follow the privacy policy: rotexai.com/legal/privacy.' },
      ],
    },
    {
      id: 'escalation',
      title: 'If you are not satisfied',
      blocks: [
        { p: 'If you are not satisfied with our answer, you can:' },
        {
          ul: [
            'negotiate with us first, by replying to our email;',
            'complain to the Lam Dong Department of Industry and Trade (Sở Công Thương tỉnh Lâm Đồng) or the national consumer protection authority;',
            'then ask for mediation, go to arbitration, or sue in the competent court in Vietnam.',
          ],
        },
        { p: 'None of this takes away a right the law gives you. The governing law and how disputes are settled are in the terms of service: rotexai.com/legal/terms.' },
      ],
    },
    {
      id: 'language',
      title: 'Language',
      blocks: [{ p: 'This page is in Vietnamese and English. If the two differ, the Vietnamese version prevails.' }],
    },
  ],
}
