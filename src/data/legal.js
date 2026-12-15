/*
 * Legal document content (original, Australian English).
 * Kept in a plain data module so server components (Footer, LegalPage)
 * can import it without crossing a client boundary.
 */

export const LEGAL_DOCS = {
  privacy: {
    title: 'Privacy Policy',
    intro:
      'This policy explains how AI Pro App collects, uses and protects your personal information, in line with the Australian Privacy Principles under the Privacy Act 1988 (Cth).',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'When you register, we collect only the basic details you provide: your first name, last name, email address and phone number. We do not ask for passwords, credit card details, bank account numbers, wallet keys or other sensitive financial information as part of registration. When you open the registration form, a third party IP geolocation service (ipapi.co or ipinfo.io) receives your IP address to suggest your country and dial code. We do not store the IP address for this purpose, and you can change the suggested country manually.',
      },
      {
        heading: 'How We Use It',
        body: 'We use your details to set up your account, keep you informed about platform updates and respond to support enquiries. We do not sell your personal information to third parties.',
      },
      {
        heading: 'Analytics',
        body: 'We use Google Analytics and Microsoft Clarity to understand how visitors use the site. Microsoft Clarity records session replays and heatmaps of interactions, along with device and browser information, and may receive your IP address. Google Analytics records pages viewed, referring pages and general device information. These services process the data under their own policies. We do not run advertising pixels.',
      },
      {
        heading: 'Storage And Security',
        body: 'We apply reasonable administrative, technical and physical safeguards to protect personal information, and we retain it only for as long as needed for the purposes described in this policy or as required by law.',
      },
      {
        heading: 'Your Rights',
        body: 'You may request access to, correction of, or deletion of your personal information at any time by contacting us. If you have a concern about how we handle your information, you may also contact the Office of the Australian Information Commissioner (OAIC).',
      },
    ],
  },
  cookie: {
    title: 'Cookie Policy',
    intro:
      'This policy explains what cookies are, how AI Pro App uses them and the choices available to you. It should be read together with our Privacy Policy.',
    sections: [
      {
        heading: 'What Are Cookies?',
        body: 'Cookies are small text files placed on your device when you visit a website. They help the site remember information about your visit, such as preferences you have chosen, so it can work more smoothly.',
      },
      {
        heading: 'Cookies And Similar Technologies We Use',
        body: 'We keep the cookies used on this website to a minimum. Some cookies or similar local storage are strictly necessary for the site to function (for example, remembering selections you have made on a page). We also use Google Analytics and Microsoft Clarity, which may set cookies or use similar technology to help us understand how the site is used. We do not run advertising cookies, and we do not sell information collected through cookies.',
      },
      {
        heading: 'Third Party Services',
        body: 'Like most websites, we rely on a small number of external services to deliver the site (for example, our registration provider that securely processes the sign up form, analytics providers Google Analytics and Microsoft Clarity, and IP geolocation providers ipapi.co and ipinfo.io that suggest the phone country code). These providers may use cookies or similar technology under their own policies, which we encourage you to review.',
      },
      {
        heading: 'Your Choices',
        body: 'Most browsers let you block or delete cookies and clear site data through their settings. Because a small number of cookies help the site function, blocking them may affect parts of the experience, such as the registration form or remembered preferences.',
      },
      {
        heading: 'Changes And Contact',
        body: 'We may update this policy as the website and the services we rely on change. Any changes will be posted on this page. If you have questions about cookies or this policy, email us at support@ai-proapp.com.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    intro:
      'These terms govern your use of the AI Pro App website and platform. By registering, you agree to be bound by them.',
    sections: [
      {
        heading: 'Who Can Use The Platform',
        body: 'The platform is intended for Australian residents aged 18 years and over. By registering you confirm that you meet these requirements and that the details you provide are accurate.',
      },
      {
        heading: 'What The Platform Provides',
        body: 'AI Pro App provides market information, analytics tools, data visualisation and educational resources. Content is provided for general information and education only and should not be treated as a recommendation, offer or solicitation to buy or sell any financial product.',
      },
      {
        heading: 'Your Responsibilities',
        body: 'You are responsible for how you use the information on the platform and for any decisions you make based on it. You agree not to misuse the platform, attempt to access other users’ accounts, or use automated means to scrape content.',
      },
      {
        heading: 'Availability And Changes',
        body: 'We aim to keep the platform available and information current, but we do not guarantee uninterrupted access or that all data will be free from error or delay. We may update these terms or the platform from time to time.',
      },
      {
        heading: 'Governing Law',
        body: 'These terms are governed by the laws of New South Wales, Australia. Nothing in these terms limits any rights you may have under Australian consumer law.',
      },
    ],
  },
  risk: {
    title: 'Risk Disclosure',
    intro:
      'Please read this disclosure carefully before using AI Pro App.',
    sections: [
      {
        heading: 'Financial Markets Involve Risk',
        body: 'The value of investments and any income from them can go down as well as up. You may not get back the amount you invested. Past performance is not a reliable indicator of future performance.',
      },
      {
        heading: 'General Information Only',
        body: 'Information provided on this website is general in nature and does not constitute personal financial advice. It does not take into account your personal objectives, financial situation or needs. Consider your circumstances and seek professional advice where appropriate.',
      },
      {
        heading: 'No Financial Product Advice',
        body: 'AI Pro App is not a financial adviser and does not hold an Australian financial services licence. We do not provide personal financial product advice, recommendations or portfolio management services. Any tools, charts or data are provided to support your own research.',
      },
      {
        heading: 'Examples Are Illustrative',
        body: 'Example dashboards, figures and market scenarios shown on this website are illustrative only. They are not promises, forecasts or guarantees of future returns or platform performance.',
      },
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    intro:
      'The information on this website is provided in good faith for general information and education only. Please read this disclaimer before relying on anything you see here.',
    sections: [
      {
        heading: 'General Information Only',
        body: 'Content on AI Pro App (including articles, charts, data and AI-assisted summaries) is general in nature and is not personal financial advice. It does not take into account your personal objectives, financial situation or needs.',
      },
      {
        heading: 'No Adviser Relationship',
        body: 'AI Pro App is a research platform, not a financial adviser, and does not hold an Australian financial services licence. Nothing on this website is a recommendation, offer or solicitation to buy or sell any financial product, and we do not provide portfolio management services.',
      },
      {
        heading: 'Accuracy And Availability',
        body: 'We take reasonable care to keep information accurate and current, but we do not warrant that all content is error-free, complete or up to date at the moment you read it. Market data can be delayed or revised. To the maximum extent permitted by law, we are not liable for any loss arising from reliance on this website.',
      },
      {
        heading: 'Examples Are Illustrative',
        body: 'Sample dashboards, figures, scenarios and examples shown on the website are illustrative only. They are not promises, forecasts or guarantees of future returns or of platform performance.',
      },
      {
        heading: 'External Links',
        body: 'The website may link to third-party websites for convenience. We do not control those websites and are not responsible for their content, privacy practices or availability.',
      },
      {
        heading: 'Your Responsibility',
        body: 'You are responsible for your own research and decisions. Consider seeking independent professional advice before acting on anything you read here. Nothing in this disclaimer limits or excludes any rights you may have under Australian consumer law.',
      },
    ],
  },
};

/**
 * The one place that defines the order, URL and display label of every legal
 * document. The footer's Legal column and each legal page's prev/next
 * navigation both read from here, so the pages can never drift out of order.
 */
export const LEGAL_LINKS = [
  { key: 'privacy', href: '/privacy-policy', label: 'Privacy Policy' },
  { key: 'cookie', href: '/cookie-policy', label: 'Cookie Policy' },
  { key: 'terms', href: '/terms-and-conditions', label: 'Terms & Conditions' },
  { key: 'risk', href: '/risk-disclosure', label: 'Risk Disclosure' },
  { key: 'disclaimer', href: '/disclaimer', label: 'Disclaimer' },
];
