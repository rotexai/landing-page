// rotexai.com/legal/terms/ in English; copy.vi.js is the version that governs (section "law") and keeps the same
// shape and ids. The plans section describes what catalog's billing does (billingService.js, killbillService.js, aos
// docs/specs/261017-billing-refunds.md), checked 2026-12-12: change the text when billing changes. When a change
// matters to customers, ask everyone to agree again (aos docs/specs/261212-terms-acceptance.md).
import { ownerEn } from '../owner.js'

export default {
  lang: 'en',
  title: 'Terms of service — RotexAI',
  description: 'What you and RotexAI agree to when you use the service: your account, payment, your data and what each side is responsible for.',
  eyebrow: 'Terms',
  heading: 'Terms of service',
  lead: 'What you and RotexAI agree to when you use the service: your account, payment, your data and what each side is responsible for.',
  updated: 'Effective from: 29 December 2026',
  toc: 'On this page',
  sections: [
    {
      id: 'who',
      title: 'Who these terms are between',
      blocks: [
        { p: `These terms are a contract between you and ${ownerEn}, which runs RotexAI (“RotexAI”, “we”, “us”). They cover the portal (portal.rotexai.com), the apps you build and publish with RotexAI, and our MCP connector for AI assistants and coding agents.` },
        { p: 'You agree to them when you create an account. If you use RotexAI for a business or another organization, you agree on its behalf and confirm that you are allowed to; “you” then means that organization too.' },
        { p: 'How we handle personal data is in the privacy policy: rotexai.com/legal/privacy.' },
      ],
    },
    {
      id: 'account',
      title: 'Your account',
      blocks: [
        {
          ul: [
            'You must be at least 18 years old.',
            'Give us correct details, above all an email address you can read: invoices and security notices go there.',
            'Keep your password to yourself. You are responsible for what is done with your account, unless it happened through our fault.',
            'If you think someone else has used your account, change your password and write to contact@rotexai.com at once.',
            'The people you invite to a project can see and change it according to the role you give them. Choosing those people and roles is up to you.',
          ],
        },
      ],
    },
    {
      id: 'use',
      title: 'What you may not do',
      blocks: [
        { p: 'You may not use RotexAI, or an app you build with it, to:' },
        {
          ul: [
            'break the law, or help someone else break it;',
            'deceive people, collect passwords or payment details under a false name, or pretend to be another person or organization;',
            'send spam, spread malware, or attack or overload any system;',
            'get into other people’s accounts, projects or data, or work around the limits of your plan;',
            'publish content that infringes someone’s rights, or that sexually exploits children;',
            'resell RotexAI itself as your own service without our written agreement. Building apps for your own customers is fine.',
          ],
        },
        { p: 'If you find a security problem, tell us at contact@rotexai.com before you tell anyone else, and do not look at other people’s data.' },
      ],
    },
    {
      id: 'plans',
      title: 'Plans and payment',
      blocks: [
        {
          ul: [
            'The plans, their prices and their limits are at rotexai.com/pricing. Prices, tax, how to pay and invoices are in rotexai.com/legal/pricing-payment. A plan covers every project in your account.',
            'Paid plans are billed by the month, in Vietnamese dong. You pay each invoice by bank transfer (VietQR) or with prepaid credit. The rules for credit are in rotexai.com/legal/pricing-payment. We never take money from your account by ourselves.',
            'A paid plan, or a move to a higher one, starts when its invoice is paid in full. Until then you keep the plan you have.',
            'You can move to a lower paid plan at any time. You keep your current plan until the end of the period you paid for, then the lower plan applies.',
            'If an invoice is overdue, we remind you. If it is still unpaid after that, we may move your account to the Free plan.',
            'When you are over a limit of your plan, nothing is deleted. You cannot add more until you are back under the limit or move to a higher plan.',
            'If we raise a price, we tell you by email at least 30 days before. The new price applies from the first period that starts after that.',
          ],
        },
      ],
    },
    {
      id: 'refunds',
      title: 'Cancelling and refunds',
      blocks: [
        {
          ul: [
            'You can cancel at any time on the Plans page of the portal. You keep the plan until the end of the period you paid for, then your account moves to Free. Your projects stay.',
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
      id: 'content',
      title: 'Your data and your apps',
      blocks: [
        { p: 'What you put into RotexAI stays yours: your descriptions, your files and the data you and your team enter. So do the apps our AI builder makes for you, as far as the law allows ownership of them. You may use them for your business without paying us anything beyond your plan.' },
        { p: 'You let us store, process and display this content only as needed to run the service for you. We do not sell it, and we do not let anyone else use it for their own purposes.' },
        { p: 'RotexAI itself, including its software, its ready-made parts and templates, its name and its logo, stays ours. You may use the parts and templates inside the apps you build here.' },
        { p: 'If your apps hold personal data about other people, such as your customers or staff, you decide why and how it is used. You are responsible for telling those people and for getting their consent where the law asks for it. We process that data only to run your apps for you. Sensitive data and children’s data are restricted: see the next section. Public apps have their own rules in the section after it.' },
      ],
    },
    {
      id: 'sensitive',
      title: 'Sensitive personal data and children’s data',
      blocks: [
        { p: 'RotexAI is a tool for ordinary business work. You must not put into the apps you build, or send to the AI:' },
        {
          ul: [
            'sensitive personal data as defined by Law 91/2025 on personal data protection, such as health information, biometric data, racial or ethnic origin, political or religious views, sex life, criminal records, financial or bank account data and a person’s precise location;',
            'personal data of children under 16.',
          ],
        },
        { p: 'We also ask you to put other people’s personal data into a project only when your business needs it and the person has agreed, such as a visitor who sends a form under “Public projects and their visitors”. To try an app out, use sample data.' },
        { p: 'If you put such data in anyway, you are responsible for doing so and for what follows. We may remove it, and we may suspend an app that holds it, as set out in “Suspending and closing an account”. How we handle personal data in general is in the privacy policy: rotexai.com/legal/privacy.' },
      ],
    },
    {
      id: 'public',
      title: 'Public projects and their visitors',
      blocks: [
        { p: 'When you publish a public app that collects visitors’ personal data, you are the controller of that data. You must:' },
        {
          ul: [
            'tell visitors what you collect and why;',
            'get their consent where the law requires it;',
            'answer their requests, such as to see, correct or delete their data.',
          ],
        },
        { p: 'RotexAI only processes that data on your behalf, to run your app. The rules in “Sensitive personal data and children’s data” apply to public apps too.' },
      ],
    },
    {
      id: 'ai',
      title: 'What the AI makes',
      blocks: [
        { p: 'Our AI builder can make mistakes. An app may calculate, store or show something wrongly, and an answer may be untrue. Check an app before you rely on it, above all for money, tax, health or legal matters, and check it again after each change.' },
        { p: 'The AI does not give professional advice. Other customers may receive similar results from similar descriptions.' },
      ],
    },
    {
      id: 'availability',
      title: 'Keeping the service running',
      blocks: [
        { p: 'We work to keep RotexAI available and your data safe, but we do not promise that it never stops or never fails. Some parts depend on other providers, such as AI models, banks and network providers. We may stop the service for maintenance, and we tell you in advance when the stop is planned and long enough to disturb your work.' },
        { p: 'We may change or remove a feature. If that takes away something important in the plan you paid for, we tell you by email at least 30 days before.' },
        { p: 'Keep your own copy of anything you cannot afford to lose.' },
      ],
    },
    {
      id: 'ending',
      title: 'Suspending and closing an account',
      blocks: [
        { p: 'You can close your account at any time by writing to contact@rotexai.com from its email address. Take a copy of what you need first: we delete the account and its projects within 30 days, and we cannot bring them back.' },
        { p: 'We may suspend an account or an app that breaks these terms, harms other people or puts the service at risk. We tell you why, and give you time to fix it first, unless waiting would cause harm or the law does not allow it. If the problem is serious, or is not fixed, we may close the account.' },
        { p: 'If you think we got it wrong, write to us and a person will look at it again. How to send a complaint and how long we take are in rotexai.com/legal/complaints.' },
      ],
    },
    {
      id: 'liability',
      title: 'Responsibility for damage',
      blocks: [
        { p: 'We are responsible for damage we cause by breaking these terms, up to the total you paid us in the 12 months before the damage happened. We are not responsible for profit or business you did not earn, for decisions you made from what an app or the AI showed, or for events neither of us could foresee or prevent.' },
        { p: 'These limits do not apply to damage we cause on purpose or through gross negligence, or to anything the law does not let us limit, including the rights of consumers.' },
        { p: 'You are responsible for damage you cause us or others by breaking these terms, including claims about the content and the apps you publish.' },
      ],
    },
    {
      id: 'changes',
      title: 'Changes to these terms',
      blocks: [
        { p: 'When we change these terms, we update the date at the top. If a change affects your rights or what you pay, we tell you by email at least 30 days before and may ask you to agree again when you sign in. If you do not agree, you can cancel before the change applies.' },
      ],
    },
    {
      id: 'law',
      title: 'Law and disputes',
      blocks: [
        { p: 'Vietnamese law applies to these terms. If we disagree about something, write to contact@rotexai.com first, so that we can try to settle it together. You can also send a complaint as described in rotexai.com/legal/complaints. If we have not settled it within 30 days, either of us can take it to the competent court in Vietnam.' },
        { p: 'These terms are in Vietnamese and English. If the two differ, the Vietnamese version applies. If a court finds one part invalid, the rest still applies.' },
      ],
    },
    {
      id: 'contact',
      title: 'Contact',
      blocks: [{ p: `${ownerEn}. Email: contact@rotexai.com.` }],
    },
  ],
}
