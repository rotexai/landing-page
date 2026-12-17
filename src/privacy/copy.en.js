// rotexai.com/privacy/ in English, the source text; copy.vi.js is its translation and keeps the same shape and ids.
// Each fact here was checked against the platform on 2026-12-01 (aos docs/specs/261201-social-sign-in.md) and, for the
// connections section, on 2026-12-13 (aos docs/specs/261213-workflow-connections.md): change the
// text when the platform changes. A block is { p }, { ul: [...] } or { table: { head, rows } }; contact@rotexai.com in
// any text becomes a mail link.
export default {
  lang: 'en',
  title: 'Privacy policy — RotexAI',
  description: 'What personal data RotexAI collects, why, who else handles it, how long we keep it and how you control it.',
  eyebrow: 'Privacy',
  heading: 'Privacy policy',
  lead: 'What personal data RotexAI collects, why, who else handles it, how long we keep it and how you control it.',
  updated: 'Last updated: 17 December 2026',
  toc: 'On this page',
  sections: [
    {
      id: 'who',
      title: 'Who we are',
      blocks: [
        { p: 'RotexAI builds business software from a description: you describe what your business needs, and our AI builder builds the app. This policy covers rotexai.com, the portal (portal.rotexai.com), our sign-in pages (auth.rotexai.com), the apps you build and publish with RotexAI, and our MCP connector for AI assistants and coding agents.' },
        { p: 'In this policy, “RotexAI”, “we” and “us” mean the team that runs these services. For anything about your data, write to contact@rotexai.com.' },
      ],
    },
    {
      id: 'collect',
      title: 'What we collect and why',
      blocks: [
        {
          table: {
            head: ['What', 'When', 'Why'],
            rows: [
              ['Your name, email and username; your password, stored only as a one-way hash', 'When you create an account', 'To run your account and sign you in'],
              ['Your name, email address and account id from Google or GitHub', 'When you sign in with Google or GitHub', 'To create your account, or link it to the one you have (see the next section)'],
              ['What you tell our AI builder, the apps it builds, the data you and your team enter in them, and the people you invite', 'When you use the portal, your apps or our MCP connector', 'To build and run your apps and share them with the people you choose'],
              ['The keys or access tokens of the apps you connect to your workflows, the name of each connection, and a log of its calls', 'When you connect an app to a project', 'To run the workflows you allow, and to show you what they did'],
              ['Your plan, your invoices, and the bank transfer details SePay sends us (amount, transfer note, bank reference)', 'When you pay for a plan', 'To bill you and confirm your payment'],
              ['Your name, email, message, and your phone and company if you give them; your IP address, browser, device, time zone and the page you came from', 'When you send the contact form', 'To reply to you and to block spam'],
              ['Your IP address, your browser and the requests it makes', 'Whenever you use our services', 'To keep them working and secure'],
              ['Page views, counted without cookies', 'When you visit rotexai.com', 'To see which pages help people'],
            ],
          },
        },
        { p: 'We do not sell your data, use it for advertising, or let anyone else use it for theirs.' },
      ],
    },
    {
      id: 'sign-in',
      title: 'Signing in with Google or GitHub',
      blocks: [
        { p: 'When you choose “Continue with Google” or “Continue with GitHub”, we ask only for your basic profile: your name, your email address and your account id. From GitHub we also read the email addresses on your account, to find your primary verified one. We never see your Google or GitHub password. Signing in never lets us post, read your files or act in your Google or GitHub account; the connections in the next section can, and only once you set them up.' },
        { p: 'We use this data only to create your RotexAI account and sign you in. If the email already belongs to a RotexAI account, you confirm once, with that account’s password or a link we email you, before the two are linked.' },
        { p: 'We do not keep the access token Google or GitHub gives us at sign-in. You can remove RotexAI’s access at any time in your Google account (Security, Third-party apps and services) or on GitHub (Settings, Applications); that does not delete your RotexAI account (see Your rights).' },
        { p: 'Our use of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements.' },
      ],
    },
    {
      id: 'connectors',
      title: 'Connecting other apps to your workflows',
      blocks: [
        { p: 'You can connect the accounts your business uses in other apps, such as Google Sheets, Google Drive, Google Calendar, Gmail (sending only), Zalo, MISA, KiotViet and Sapo, so that the workflows in your project can use them. This is separate from signing in, and you choose each connection. You connect your own account in that app.' },
        { p: 'What we keep: the key or access token for that account (for Zalo, also the id and secret of the Zalo app you created), encrypted, so your workflows can run when you are not there; the account’s name; and a log of each call (time, workflow, address called and result), for 7 days on Free, 30 days on Plus and Gold, or 90 days on Diamond.' },
        { p: 'What we do with it: we use the connection only to run the workflows you allow. A workflow sends data to the app and reads data from it, and the app receives what the workflow sends, under its own terms. Data a workflow reads is processed to run that workflow, and kept only where the workflow puts it, such as your project’s tables and run history.' },
        { p: 'What we do not do: we do not sell this data, use it for advertising, or use it to train AI models. Our staff do not read it unless you ask us for help, or we must for security or by law.' },
        { p: 'Google data: with Google Sheets and Google Drive, we reach only the files your workflows create or you choose, and nothing else in your Google account. With Google Calendar, we read, create and change events. With Gmail, we only send emails that your workflows are set up to send; we do not read, list or delete your mail. Our use of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements.' },
        { p: 'Stopping: remove the connection in your project and we delete its key or token. You can also revoke access in the app itself; for Google, under Security, Third-party apps and services.' },
      ],
    },
    {
      id: 'ai',
      title: 'AI models',
      blocks: [
        { p: 'Our AI builder uses models from OpenAI and Anthropic to plan and build your apps. When you work with it, what you write and the parts of your project it needs are sent to them to be processed. Under their business terms, they do not use this data to train their models.' },
        { p: 'If you connect RotexAI to an AI assistant you use yourself, such as Claude, ChatGPT, Claude Code or Codex, that assistant reads what you ask it to read, under your own account with that company.' },
      ],
    },
    {
      id: 'others',
      title: 'Who else handles your data',
      blocks: [
        { p: 'We run our own servers and databases. These companies handle some data for us, only for the purpose listed:' },
        {
          table: {
            head: ['Company', 'What they do for us'],
            rows: [
              ['OpenAI, Anthropic', 'AI models that plan and build your apps'],
              ['Cloudflare', 'Stores the files you upload, such as logos and cover images; runs the computers that build your apps and run their code steps; keeps your workflows’ run history older than 30 days; runs the contact form and its spam check (Turnstile); counts page views on rotexai.com without cookies'],
              ['GitHub', 'Hosts the rotexai.com website; signs you in if you choose GitHub'],
              ['Google', 'Signs you in if you choose Google; serves the fonts on rotexai.com'],
              ['Lark', 'Sends our emails, such as email verification and password reset, and holds our contact@rotexai.com mailbox'],
              ['SePay', 'Tells us when your bank transfer for a plan arrives'],
            ],
          },
        },
        { p: 'Some of them process data outside Vietnam, including in the United States. Each gets only what it needs to do its job.' },
        { p: 'We also disclose data when the law requires it, for example to answer a lawful request from a Vietnamese authority.' },
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies',
      blocks: [
        { p: 'Our sign-in pages and the portal use cookies that keep you signed in and protect sign-in from forgery. The service cannot work without them, so there is no switch for them. We use no advertising or tracking cookies, and page views on rotexai.com are counted without cookies.' },
      ],
    },
    {
      id: 'retention',
      title: 'How long we keep it',
      blocks: [
        {
          ul: [
            'Your account and your projects: for as long as you keep your account. When you ask us to delete your account, we delete it and your projects’ data within 30 days.',
            'Invoices and payment records: for as long as Vietnamese accounting and tax law requires.',
            'Server logs: 14 days.',
            'Connections to other apps: the key or token is kept until you remove the connection; call logs are kept for 7 days on Free, 30 on Plus and Gold, and 90 on Diamond.',
            'Your workflows’ run history (what each run received, what it returned and each of its steps): 7 days on Free and Lite, 30 on Plus, 90 on Gold and 365 on Diamond. Runs older than 30 days are kept in Cloudflare R2 storage. When you move to a plan that keeps fewer days, runs past its days are deleted 30 days later.',
            'Contact form messages: as emails in our mailbox, for as long as we need them to help you.',
            'Backups: deleted data can remain in database backups until those backups are replaced.',
          ],
        },
      ],
    },
    {
      id: 'security',
      title: 'How we protect it',
      blocks: [
        { p: 'Everything travels over HTTPS. Passwords are stored only as one-way hashes, never in readable form. You can turn on two-step verification with an authenticator app in the portal, under Settings, Security. Access to our servers and databases is limited to the people who run RotexAI, over a private network, and they look at your data only to support you or to keep the service running.' },
      ],
    },
    {
      id: 'rights',
      title: 'Your rights',
      blocks: [
        { p: 'You can ask us to:' },
        {
          ul: [
            'tell you what personal data we hold about you and give you a copy;',
            'correct it;',
            'delete it, together with your account;',
            'stop using it for a purpose, or withdraw a consent you gave.',
          ],
        },
        { p: 'Write to contact@rotexai.com from the email address on your account. We reply within one business day and tell you when it is done. Some requests limit what we can do for you: without your email address, for example, we cannot run your account. You can also complain to Vietnam’s personal data protection authority.' },
      ],
    },
    {
      id: 'children',
      title: 'Children',
      blocks: [
        { p: 'RotexAI is made for businesses and is not meant for anyone under 16. If you think a child has given us personal data, write to us and we will delete it.' },
      ],
    },
    {
      id: 'changes',
      title: 'Changes to this policy',
      blocks: [
        { p: 'When we change this policy, we update the date at the top. If a change affects how we use your data, we also tell you by email or in the portal.' },
      ],
    },
    {
      id: 'contact',
      title: 'Contact',
      blocks: [{ p: 'Questions about this policy or your data: contact@rotexai.com.' }],
    },
  ],
}
