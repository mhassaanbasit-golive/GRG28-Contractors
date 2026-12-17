import { COMPANY } from '@/data/company';
import { breadcrumbSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Privacy and Terms | GRG 28 Contractors',
  description:
    'Plain-English privacy policy and website terms for GRG 28 Contractors L.L.C. in Colorado Springs, CO.',
  path: '/privacy/',
});

const PRIVACY_SECTIONS = [
  {
    id: 'who-runs',
    heading: 'Who runs this website',
    body: `${COMPANY.legalName}, based in ${COMPANY.location}, operates this website. Contact owner ${COMPANY.owner} at ${COMPANY.phones.primary.display} or ${COMPANY.emails.primary.display}.`,
  },
  {
    id: 'what-collect',
    heading: 'What we collect when you contact us',
    body: 'When you fill out a quote form, quick quote form, or chat request, we collect the name, phone number, email address, project type, city and state, and message you choose to send. Chat messages may also be stored briefly in your browser session so your conversation stays visible while you browse pages.',
  },
  {
    id: 'how-use',
    heading: 'How we use your information',
    body: 'We use the details you send solely to read your request, follow up with you by phone or email, and discuss pricing, scheduling, or plans for your building or remodeling project.',
  },
  {
    id: 'cookies-storage',
    heading: 'Cookies and local storage',
    body: 'This website uses browser local storage and session storage to remember your cookie choice, keep the assistant chat open across pages, and remember if you dismissed the project popup during a session. You can update your cookie preference at any time using the Cookie settings link in the footer.',
  },
  {
    id: 'sharing',
    heading: 'Who we share your information with',
    body: 'We do not sell, rent, or trade your phone number, email address, or project details to third parties or lead brokers.',
  },
  {
    id: 'choices',
    heading: 'Your choices',
    body: `If you want us to delete a message or contact record you sent through this website, email ${COMPANY.emails.primary.display} or call ${COMPANY.phones.primary.display}.`,
  },
  {
    id: 'terms',
    heading: 'Terms of using this site',
    body: 'Information on this website describes the work of GRG 28 Contractors L.L.C. Submitting a form or message does not create a construction contract. Written estimates, schedules, and commercial terms are agreed separately for each job.',
  },
  {
    id: 'changes',
    heading: 'Changes',
    body: 'We may update this page when website features change. The date at the bottom of this page shows when it was last updated.',
  },
];

export default function PrivacyPage() {
  const bcSchema = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Privacy', path: '/privacy/' },
  ]);

  return (
    <div className="page-main-solid bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bcSchema) }}
      />

      <div className="breadcrumbs">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span>Privacy</span>
          </nav>
        </div>
      </div>

      <article className="section bg-white" style={{ paddingTop: 'clamp(40px, 6vw, 72px)' }}>
        <div className="container">
          <div style={{ maxWidth: '62ch', display: 'grid', gap: '36px' }}>
            <header style={{ display: 'grid', gap: '12px' }}>
              <h1>Privacy and terms.</h1>
              <p className="lead-copy" style={{ color: 'var(--slate)' }}>
                Plain-English notice for visitors to the {COMPANY.legalName} website.
              </p>
            </header>

            {PRIVACY_SECTIONS.map((sec) => (
              <section
                key={sec.id}
                aria-labelledby={`priv-${sec.id}`}
                style={{
                  display: 'grid',
                  gap: '10px',
                  borderTop: '1px solid var(--line)',
                  paddingTop: '24px',
                }}
              >
                <h2 id={`priv-${sec.id}`} style={{ fontSize: '1.5rem' }}>
                  {sec.heading}
                </h2>
                <p style={{ color: 'var(--slate)', lineHeight: 1.65 }}>{sec.body}</p>
              </section>
            ))}

            <p className="text-small" style={{ color: 'var(--slate)', borderTop: '1px solid var(--line)', paddingTop: '20px' }}>
              Last updated: December 2026
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}
