import { COMPANY } from '@/data/company';
import { FAQ_ITEMS } from '@/data/faq';
import { CATEGORY_LABELS, PROJECTS } from '@/data/projects';
import { REVIEWS } from '@/data/reviews';
import { GENERAL_SERVICES, STEEL_CREW_CHECKLIST, STEEL_SERVICES } from '@/data/services';
import { SERVED_STATE_NAMES, STATE_REGIONS } from '@/data/states';
import { canonicalUrl } from '@/lib/site';

export const dynamic = 'force-static';

export async function GET() {
  const lines = [
    `# ${COMPANY.legalName} | Complete Reference`,
    '',
    `> Based in ${COMPANY.location}. ${COMPANY.familyDescription}`,
    '',
    '## Company Details',
    `- Display Name: ${COMPANY.displayName}`,
    `- Legal Name: ${COMPANY.legalName}`,
    `- Alternate Name: ${COMPANY.alternateName}`,
    `- Owner: ${COMPANY.owner}`,
    `- Location: ${COMPANY.location}`,
    `- Formed: ${COMPANY.formedDisplay}`,
    `- Team Size: ${COMPANY.employees} employees`,
    `- Family Trade Experience: ${COMPANY.experienceYears} years`,
    `- Phones: ${COMPANY.phones.primary.display}, ${COMPANY.phones.secondary.map((p) => p.display).join(', ')}`,
    `- Emails: ${COMPANY.emails.primary.display}, ${COMPANY.emails.secondary.display}`,
    `- Industry Association: ${COMPANY.mbceaSummary} (${COMPANY.links.mbceaMember})`,
    `- Thumbtack Record: ${COMPANY.thumbtackStats.ratingOutOf} rating across ${COMPANY.thumbtackStats.reviewsCount} reviews, ${COMPANY.thumbtackStats.hiresCount} hires, ${COMPANY.thumbtackStats.badgeText} (${COMPANY.links.thumbtack})`,
    `- Payment Methods: ${COMPANY.paymentMethods}`,
    '',
    '## How a Job Goes',
    ...COMPANY.processSteps.map((s) => `- ${s.title}: ${s.body}`),
    '',
    '## Customer Values',
    ...COMPANY.customerValues.map((v) => `- ${v.title}: ${v.body}`),
    '',
    '## Commercial and Industrial Steel Erection Services',
    ...STEEL_SERVICES.map(
      (s) => `- ${s.title} (${canonicalUrl(s.page)}#${s.id}): ${s.body}`
    ),
    '',
    '### Steel Crew Scope Checklist',
    ...STEEL_CREW_CHECKLIST.map((item) => `- ${item}`),
    '',
    '## General Contracting and Remodeling Services',
    ...GENERAL_SERVICES.map(
      (s) => `- ${s.title} (${canonicalUrl(s.page)}#${s.id}): ${s.body}`
    ),
    '',
    '## Completed Projects (14)',
    ...PROJECTS.flatMap((p) => [
      `### ${p.title}`,
      `- URL: ${canonicalUrl(`/projects/${p.slug}/`)}`,
      `- Category: ${CATEGORY_LABELS[p.category] || p.category}`,
      ...(p.location ? [`- Location: ${p.location}`] : []),
      `- Scope: ${p.specs.join(', ')}`,
      `- Details: ${p.description}`,
      '',
    ]),
    '## Service Areas (31 States)',
    `- All served states: ${SERVED_STATE_NAMES.join(', ')}`,
    ...STATE_REGIONS.map((r) => `- ${r.name}: ${r.states.join(', ')}`),
    '',
    '## Verified Customer Reviews (Thumbtack)',
    ...REVIEWS.map((r) => `- ${r.name} (${r.stars} stars on ${r.source}): "${r.text}"`),
    '',
    '## Frequently Asked Questions (12)',
    ...FAQ_ITEMS.flatMap((f) => [`Q: ${f.question}`, `A: ${f.answer}`, '']),
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
